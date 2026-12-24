import {
  Component,
  Element,
  h,
  Host,
  Method,
  Prop,
  State,
} from '@stencil/core'

import {
  CommonStateSubscriber,
  debugIf,
  slugify,
} from '../../services/common'
import { warn } from '../../services/common/logging'
import { replaceHtmlInElement } from '../../services/content/elements'
import {
  hasUnresolvedTokens,
  resolveRemoteContentElement,
} from '../../services/content/remote'
import { DATA_EVENTS } from '../../services/data/interfaces'
import { MatchResults } from '../n-views/services/interfaces'
import { routingState } from '../n-views/services/state'
import { IView } from './services/interfaces'
import { resolveNext } from './services/next'
import { Route } from './services/route'
import { markVisit } from './services/visits'

/**
 * The View element holds a segment of content visible only when
 * a URL path matches. It defines a route and its content,
 * providing a declarative mechanism for in-page content and
 * component routing by URL.
 *
 * @slot - Rendered when this route is active, including when child routes match.
 * @slot content - Rendered only when this route matches exactly. Content in this slot is removed when navigating away.
 *
 * @system routing
 * @extension data
 * @extension elements
 */
@Component({
  tag: 'n-view',
  styleUrl: 'view.css',
  shadow: true,
})
export class View implements IView {
  private dataSubscription?: CommonStateSubscriber
  private loadedMatch?: MatchResults | null

  @Element() el!: HTMLNViewElement
  @State() match: MatchResults | null = null
  @State() exactMatch = false
  private srcElement: HTMLElement | null = null
  private contentElement: HTMLElement | null = null
  private contentKey!: string
  private srcKey!: string

  /** Route information */
  @Prop({ mutable: true }) route!: Route

  /**
   * The title for this view. Prefixed before the app title
   * configured on `<n-app>` (or the document title).
   */
  @Prop() pageTitle = ''

  /**
   * The page description for this view.
   *
   */
  @Prop() pageDescription = ''

  /**
   * The keywords to add to the keywords meta-tag for this view.
   *
   */
  @Prop() pageKeywords = ''

  /**
   * The robots instruction for search indexing
   *
   */
  @Prop() pageRobots: 'all' | 'noindex' | 'nofollow' | 'none' = 'all'

  /**
   * Header height or offset for scroll-top on this
   * view.
   */
  @Prop() scrollTopOffset = 0

  /**
   * Navigation transition between routes.
   * This is a CSS animation class.
   */
  @Prop() transition?: string

  /**
   * The path for this route, including the parent's
   * routes, excluding the router's root.
   */
  @Prop({ mutable: true, reflect: true }) path!: string

  /**
   * The path for this route should only be matched
   * when it is exact or when one of its child routes
   * is active.
   */
  @Prop() exact: boolean = false

  /**
   * Remote URL for this route's HTML. HTML from this
   * URL will not be assigned to any named slot.
   *
   * You can add `slot="content"` to containers within
   * this HTML when mixing exact-route content and child routes.
   */
  @Prop() src?: string

  /**
   * Remote URL for this route's exact-match HTML content,
   * injected into the `content` slot.
   */
  @Prop() contentSrc?: string

  /**
   * Cross-origin fetch mode when loading remote HTML content.
   */
  @Prop() mode: 'cors' | 'navigate' | 'no-cors' | 'same-origin' =
    'cors'

  /**
   * Before rendering remote HTML, replace any data tokens with their
   * resolved values and re-render when data changes. This can affect
   * performance.
   *
   * IMPORTANT: ONLY WORKS ON REMOTE HTML
   */
  @Prop() resolveTokens: boolean = false

  /**
   * Turn on debug statements for load, update and render events.
   */
  @Prop() debug = false

  /**
   * Force render with data & route changes.
   */
  @Prop() noCache: boolean = false

  /**
   * Return all child elements used for processing. This function is
   * primarily meant for testing.
   *
   */
  @Method({
    name: 'getChildren',
  })
  public async getChildren(): Promise<{
    activators: HTMLNActionActivatorElement[]
    views: HTMLNViewElement[]
    dos: HTMLNViewPromptElement[]
  }> {
    return {
      activators: this.route.actionActivators,
      views: this.childViews,
      dos: this.childPrompts,
    }
  }

  /** Only the content is updated, the route was already entered */
  private get isRefresh() {
    return this.match != null && this.match === this.loadedMatch
  }

  private get parent() {
    return this.el.parentElement?.closest('n-view') || null
  }

  private get childPrompts(): HTMLNViewPromptElement[] {
    return Array.from(
      this.el.querySelectorAll('n-view-prompt') || [],
    ).filter(e => this.route.isChild(e))
  }

  private get childViews(): HTMLNViewElement[] {
    return Array.from(
      this.el.querySelectorAll('n-view') || [],
    ).filter(e => this.route.isChild(e))
  }

  async componentWillLoad() {
    debugIf(this.debug, `n-view: ${this.path} loading`)
    this.contentKey = `rem-content-${slugify(
      this.contentSrc || 'none',
    )}`

    this.srcKey = `rem-source-${slugify(this.src || 'none')}`

    if (!routingState.router) {
      warn(
        `n-view: ${this.path} cannot load outside of an n-views element`,
      )
      return
    }

    this.route = routingState.router.createRoute(
      this.el,
      this.parent,
      (match: MatchResults | null) => {
        this.match = match ? ({ ...match } as MatchResults) : null
        this.exactMatch = match?.isExact || false
      },
    )

    // Prompts can have conditions, so every view needs to know about data
    this.dataSubscription = new CommonStateSubscriber(
      this,
      'dataEnabled',
      this.resolveTokens ? DATA_EVENTS.DataChanged : undefined,
    )
  }

  async componentWillRender() {
    debugIf(this.debug, `n-view: ${this.path} will render`)

    // Content from before data was enabled can have unresolved tokens
    if (this.dataSubscription?.renderStarted()) {
      if (
        hasUnresolvedTokens(
          this.src,
          this.srcElement,
          this.resolveTokens,
        )
      )
        this.srcElement = null
      if (
        hasUnresolvedTokens(
          this.contentSrc,
          this.contentElement,
          this.resolveTokens,
        )
      )
        this.contentElement = null
    }

    if (this.match) {
      debugIf(this.debug, `n-view: ${this.path} route is matched `)
      if (this.src && this.srcElement == null) {
        this.srcElement = await resolveRemoteContentElement(
          window,
          this.src,
          this.mode,
          this.srcKey,
          this.resolveTokens,
        )
        replaceHtmlInElement(
          this.el,
          `#${this.srcKey}`,
          this.srcElement,
        )
      }
      debugIf(
        this.debug,
        `n-view: ${this.path} found ${this.childViews.length} child views and` +
          ` ${this.childPrompts.length} child view-prompts`,
      )

      // exact-match
      if (this.match.isExact) {
        debugIf(
          this.debug,
          `n-view: ${this.path} route exactly matched `,
        )
        const viewDos = this.childPrompts.map(el => {
          const { path, when, visit } = el
          return {
            path: this.route.normalizeChildUrl(path),
            when,
            visit,
          }
        })
        const nextDo = await resolveNext(viewDos)
        if (nextDo) {
          this.route.replaceWithRoute(nextDo.path)
          return
        } else {
          if (this.contentSrc && this.contentElement == null)
            this.contentElement = await resolveRemoteContentElement(
              window,
              this.contentSrc!,
              this.mode,
              this.contentKey,
              this.resolveTokens,
              'content',
            )
          markVisit(this.match?.url)
        }
      }
    }
  }

  /**
   * The styles for the content slot only reach direct children, but
   * the remote HTML is in a container.
   */
  private toggleRemoteContentSlots() {
    if (!this.srcElement) return
    const display = this.match?.isExact ? '' : 'none'
    Array.from(this.srcElement.children)
      .filter(e => e.getAttribute('slot') === 'content')
      .forEach(e => {
        ;(e as HTMLElement).style.display = display
      })
  }

  render() {
    debugIf(this.debug, `n-view: ${this.path} render`)
    this.toggleRemoteContentSlots()
    replaceHtmlInElement(
      this.el,
      `#${this.contentKey}`,
      this.contentElement,
    )

    return (
      <Host>
        <slot />
        <slot name="content" />
      </Host>
    )
  }

  async componentDidRender() {
    if (!this.route?.match?.isExact) {
      this.contentElement?.remove()
      if (this.noCache) this.contentElement = null
    }

    const isRefresh = this.isRefresh
    this.loadedMatch = this.match
    this.dataSubscription?.renderFinished()

    if (isRefresh) {
      this.route?.refreshContent()
      return
    }
    await this.route?.loadCompleted()
    if (this.srcElement) this.route?.sourceLoaded()
  }

  disconnectedCallback() {
    this.dataSubscription?.destroy()
    this.route?.destroy()
  }
}
