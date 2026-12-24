import {
  Component,
  Element,
  forceUpdate,
  h,
  Host,
  Prop,
  State,
} from '@stencil/core'
import { eventBus } from '../../services/actions'
import {
  commonState,
  DEFAULT_MERMAID_VERSION,
  getJsonataSrc,
  getMermaidSrc,
  getRemarkableSrc,
  onCommonStateChange,
} from '../../services/common'
import { debugIf, error } from '../../services/common/logging'
import { replaceHtmlInElement } from '../../services/content/elements'
import {
  resolveRemoteContent,
  resolveSrc,
} from '../../services/content/remote'
import { resolveChildElementXAttributes } from '../../services/data/elements'
import { evaluatePredicate } from '../../services/data/expressions'
import { DATA_EVENTS } from '../../services/data/interfaces'
import { filterData } from '../../services/data/jsonata.worker'
import { dataState } from '../../services/data/state'
import { resolveTokens } from '../../services/data/tokens'
import { onAppChange } from '../n-app/services/state'
import { dedent } from '../n-content/services/utils'
import { routingState } from '../n-views/services/state'
import { prepareLiveExamples } from './services/live-examples'
import {
  prepareMermaidBlocks,
  renderMermaidDiagrams,
} from './services/mermaid'
import { renderMarkdown } from './services/remarkable.worker'

/**
 * This element converts markdown text to HTML. It can render
 * from an inline-template or from a remote source.
 *
 * @system content
 * @extension data
 * @extension elements
 */
@Component({
  tag: 'n-content-markdown',
  styles:
    ':where(n-content-markdown:not([hidden])) { display: contents; }',
  shadow: false,
})
export class ContentMarkdown {
  private readonly contentClass = 'rendered-content'
  private dataSubscription?: () => void
  private stateSubscription?: () => void
  private themeSubscription?: () => void
  private renderCache: Record<string, HTMLElement> = {}
  @Element() el!: HTMLNContentMarkdownElement
  @State() location = routingState.location
  private contentElement: HTMLElement | null = null

  /**
   * Remote Template URL
   */
  @Prop() src?: string

  /**
   * Cross Origin Mode
   */
  @Prop() mode: 'cors' | 'navigate' | 'no-cors' | 'same-origin' =
    'cors'

  /**
   * Before rendering HTML, replace any data-tokens with their
   * resolved values. This also commands this element to
   * re-render its HTML for data-changes. This can affect
   * performance.
   */
  @Prop() resolveTokens: boolean = false

  /**
   * If set, disables auto-rendering of this instance.
   * To fetch the contents change to false or remove
   * attribute.
   */
  @Prop({ mutable: true }) deferLoad: boolean = false

  /**
   * A data-token predicate to advise this element when
   * to render (useful if used in a dynamic route or if
   * tokens are used in the 'src' attribute)
   */
  @Prop() when?: string

  /**
   * Force render with data & route changes.
   */
  @Prop() noCache: boolean = false

  /**
   * The JSONata expression to select the markdown from a json response.
   * see <https://try.jsonata.org> for more info.
   */
  @Prop() json?: string

  /**
   * The version of `remarkable` to load at runtime from jsDelivr CDN
   * for rendering markdown. Overridden by `remarkable-src`.
   */
  @Prop() remarkableVersion: string = '2.0.1'

  /**
   * Custom script URL for `remarkable` (overrides `remarkable-version`).
   * Useful for self-hosting or custom CDN/bundle paths.
   */
  @Prop() remarkableSrc?: string

  /**
   * The version of `jsonata` to load at runtime from jsDelivr CDN
   * when using the `json` filter. Falls back to `<n-data jsonata-version>`
   * or `'2.3.3'`. Overridden by `jsonata-src`.
   */
  @Prop() jsonataVersion?: string

  /**
   * Custom script URL for `jsonata` when using the `json` filter.
   * Overrides `jsonata-version` and `<n-data jsonata-src>`.
   * Useful for self-hosting or custom CDN/bundle paths.
   */
  @Prop() jsonataSrc?: string

  /**
   * The version of `mermaid` to load at runtime from jsDelivr CDN
   * when markdown contains fenced `mermaid` diagram blocks.
   * Overridden by `mermaid-src`.
   */
  @Prop() mermaidVersion: string = DEFAULT_MERMAID_VERSION

  /**
   * Custom script URL for `mermaid` when markdown contains fenced `mermaid`
   * diagram blocks (overrides `mermaid-version`). Useful for self-hosting.
   */
  @Prop() mermaidSrc?: string

  /**
   * When enabled, fenced `html live` code blocks render a live HTML preview
   * container (`.live-example`) directly above their syntax-highlighted source code.
   */
  @Prop() liveExamples: boolean = false

  private async getContentKey() {
    return this.src
      ? await resolveSrc(this.src)
      : this.childScript
        ? 'script'
        : null
  }

  private get canCache() {
    return this.noCache === false && this.resolveTokens === false
  }

  private get childScript(): HTMLScriptElement | null {
    return this.el.querySelector('script')
  }

  async componentWillLoad() {
    if (this.resolveTokens || this.when != undefined) {
      if (commonState.dataEnabled) {
        this.subscribeToDataEvents()
      } else {
        this.stateSubscription = onCommonStateChange(
          'dataEnabled',
          enabled => {
            if (enabled) {
              this.subscribeToDataEvents()
              this.stateSubscription?.()
              this.stateSubscription = undefined
            }
          },
        )
      }
    }
  }

  private subscribeToDataEvents() {
    this.dataSubscription = eventBus.on(
      DATA_EVENTS.DataChanged,
      () => {
        forceUpdate(this.el)
      },
    )
  }

  async componentWillRender() {
    let shouldRender = !this.deferLoad
    if (shouldRender && this.when)
      shouldRender = await evaluatePredicate(this.when)

    if (shouldRender) {
      if (this.contentElement && this.canCache) return
      this.contentElement = await this.resolveContentElement()
    } else {
      this.contentElement = null
    }
  }

  private async resolveContentElement() {
    const key = await this.getContentKey()
    if (key && this.renderCache[key]) return this.renderCache[key]

    const content = this.src
      ? await this.getContentFromSrc()
      : await this.getContentFromScript()
    if (content == null) return null

    const div = document.createElement('div')
    const remarkableSrc = getRemarkableSrc(
      this.remarkableSrc,
      this.remarkableVersion,
    )
    div.innerHTML =
      (await (this.liveExamples
        ? renderMarkdown(content, remarkableSrc, true)
        : renderMarkdown(content, remarkableSrc))) || ''
    div.className = this.contentClass
    if (this.liveExamples) prepareLiveExamples(div)
    if (commonState.elementsEnabled)
      resolveChildElementXAttributes(div)
    routingState.router?.captureInnerLinks(div)
    prepareMermaidBlocks(div)
    this.highlight(div)
    if (key && this.canCache) this.renderCache[key] = div
    return div
  }

  private async getContentFromSrc() {
    try {
      let content = await resolveRemoteContent(
        window,
        this.src!,
        this.mode,
        this.resolveTokens,
      )
      if (content && this.json) {
        debugIf(
          commonState.debug,
          `n-content-markdown: filtering: ${this.json}`,
        )
        const data = JSON.parse(content)
        content = await filterData(
          this.json,
          data,
          getJsonataSrc(
            this.jsonataSrc || dataState.jsonataSrc,
            this.jsonataVersion || dataState.jsonataVersion,
          ),
        )
      }

      return content
    } catch (err) {
      error(
        `n-content-markdown: unable to retrieve content from ${this.src}. ${err}`,
      )
      return null
    }
  }

  private async getContentFromScript() {
    const element = this.childScript
    if (!element?.textContent) return null

    let content = dedent(element.textContent)
    if (this.resolveTokens)
      content = await resolveTokens(content, false, undefined, true)

    return content
  }

  private highlight(container: HTMLElement) {
    const win = window as any
    const prism = win.Prism
    if (prism?.highlightAllUnder) {
      prism.highlightAllUnder(container)
    }
  }

  private async renderMermaid(force: boolean = false) {
    if (!this.contentElement) return
    const hasMermaid =
      this.contentElement.querySelector(
        '.mermaid[data-mermaid-source]',
      ) != null
    if (!hasMermaid) return

    if (!this.themeSubscription) {
      this.themeSubscription = onAppChange('darkMode', () => {
        void this.renderMermaid(true)
      })
    }

    await renderMermaidDiagrams(
      this.contentElement,
      getMermaidSrc(this.mermaidSrc, this.mermaidVersion),
      force,
    )
  }

  componentDidRender() {
    void this.renderMermaid()
  }

  render() {
    replaceHtmlInElement(
      this.el,
      `.${this.contentClass}`,
      this.contentElement,
    )
    return <Host hidden={this.contentElement == null}></Host>
  }

  disconnectedCallback() {
    this.stateSubscription?.()
    this.stateSubscription = undefined
    this.dataSubscription?.()
    this.dataSubscription = undefined
    this.themeSubscription?.()
    this.themeSubscription = undefined
  }
}
