import {
  Component,
  Element,
  h,
  Host,
  Prop,
  State,
} from '@stencil/core'
import { CommonStateSubscriber, slugify } from '../../services/common'
import { debugIf, warn } from '../../services/common/logging'
import { replaceHtmlInElement } from '../../services/content/elements'
import {
  hasUnresolvedTokens,
  resolveRemoteContentElement,
} from '../../services/content/remote'
import { DATA_EVENTS } from '../../services/data/interfaces'
import { IView, VisitStrategy } from '../n-view/services/interfaces'
import { Route } from '../n-view/services/route'
import { recordVisit } from '../n-view/services/visits'
import { MatchResults } from '../n-views/services/interfaces'
import { routingState } from '../n-views/services/state'

/**
 * Represents a specialized child route for a parent `<n-view>` element
 * that adds required-step and conditional workflow behaviors.
 *
 * Use `<n-view-prompt>` to build wizards, onboarding flows, input prompts,
 * or step-by-step instructions with guided or automatic navigation.
 *
 * @slot - Default content rendered when this prompt route matches exactly.
 * @slot content - Exact-match content slot, also populated when remote HTML is loaded via `content-src`.
 *
 * @system routing
 * @extension data
 * @extension elements
 */
@Component({
  tag: 'n-view-prompt',
  styleUrl: 'view-prompt.css',
  shadow: true,
})
export class ViewPrompt implements IView {
  private dataSubscription?: CommonStateSubscriber
  private loadedMatch?: MatchResults | null

  @Element() el!: HTMLNViewPromptElement
  @State() match: MatchResults | null = null
  @State() exactMatch = false
  @State() contentElement: HTMLElement | null = null
  private contentKey!: string

  /** Route information */
  @Prop({ mutable: true }) route!: Route

  /**
   * The title for this prompt view. Prefixed before the app title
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
  @Prop() pageRobots: 'all' | 'noindex' | 'nofollow' | 'none' = 'none'

  /**
   * Header height or offset for scroll-top on this
   * view.
   */
  @Prop() scrollTopOffset?: number

  /**
   * Navigation transition between routes.
   * This is a CSS animation class.
   */
  @Prop() transition?: string

  /**
   * The path for this prompt route, including the parent's
   * routes, excluding the router's root.
   */
  @Prop({ mutable: true, reflect: true }) path!: string

  /**
   * The url for this route should only be matched
   * when it is exact.
   */
  @Prop() exact: boolean = true

  /**
   * The visit strategy for this prompt:
   * - `once`: persist the visit and do not force it again.
   * - `always`: do not persist, and do not show again within the current session.
   * - `optional`: never redirect automatically; remains accessible directly by URL.
   */
  @Prop() visit: 'once' | 'always' | 'optional' = 'once'

  /**
   * Optional data expression predicate that overrides `visit`.
   * When it evaluates to true, the parent view sequences this prompt automatically.
   */
  @Prop() when?: string

  /**
   * Remote URL for HTML content. Content fetched from this
   * URL is injected into the `content` slot.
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
   * Force remote content to be re-fetched on subsequent route changes.
   */
  @Prop() noCache: boolean = false

  /**
   * Turn on debug logging for load, update, and render events.
   */
  @Prop() debug = false

  /** Only the content is updated, the route was already entered */
  private get isRefresh() {
    return this.match != null && this.match === this.loadedMatch
  }

  private get parentView() {
    return this.el.closest('n-view')
  }

  componentWillLoad() {
    debugIf(this.debug, `n-view-prompt: ${this.path} loading`)
    this.contentKey = `rem-content-${slugify(
      this.contentSrc || 'none',
    )}`

    if (!routingState.router) {
      warn(
        `n-view-prompt: ${this.path} cannot load outside of an n-views element`,
      )
      return
    }

    if (!this.parentView) {
      warn(
        `n-view-prompt: ${this.path} cannot load outside of an n-views element`,
      )
      return
    }

    this.route = routingState.router.createRoute(
      this.el,
      this.parentView,
      (match: MatchResults | null) => {
        this.match = match ? ({ ...match } as MatchResults) : null
        this.exactMatch = match?.isExact || false
      },
    )

    if (this.resolveTokens) {
      this.dataSubscription = new CommonStateSubscriber(
        this,
        'dataEnabled',
        DATA_EVENTS.DataChanged,
      )
    }
  }

  async componentWillRender() {
    debugIf(this.debug, `n-view-prompt: ${this.path} will render`)

    // Content from before data was enabled can have unresolved tokens
    if (this.dataSubscription?.renderStarted()) {
      if (
        hasUnresolvedTokens(
          this.contentSrc,
          this.contentElement,
          this.resolveTokens,
        )
      )
        this.contentElement = null
    }

    if (this.match?.isExact) {
      debugIf(this.debug, `n-view-prompt: ${this.path} matched exact`)
      if (this.contentSrc && this.contentElement == null)
        this.contentElement = await resolveRemoteContentElement(
          window,
          this.contentSrc!,
          this.mode,
          this.contentKey,
          this.resolveTokens,
          'content',
        )
      if (!this.isRefresh)
        // Recording can wait for a data provider, the content shouldn't
        void recordVisit(this.visit as VisitStrategy, this.path)
    }
  }

  render() {
    debugIf(this.debug, `n-view-prompt: ${this.path} render`)
    replaceHtmlInElement(
      this.el,
      `#${this.contentKey}`,
      this.contentElement,
    )

    return (
      <Host hidden={!this.match?.isExact}>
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
  }

  disconnectedCallback() {
    this.dataSubscription?.destroy()
    this.route?.destroy()
  }
}
