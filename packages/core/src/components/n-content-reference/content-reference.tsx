import {
  Component,
  Element,
  Event,
  EventEmitter,
  Method,
  Prop,
} from '@stencil/core'
import { warn } from '../../services/common/logging'
import {
  checkAndMarkReference,
  ReferenceCompleteResults,
  ReferenceType,
} from '../../services/content'

/**
 * This element adds a single, deduplicated reference to external script and CSS
 * resources. It can be placed inside HTML fragments or views to ensure a dependency
 * is loaded once without creating duplicate `<script>` or `<link>` elements.
 *
 * @system content
 */
@Component({
  tag: 'n-content-reference',
  shadow: false,
})
export class ContentReference {
  @Element() el!: HTMLNContentReferenceElement
  private linkElement?: HTMLLinkElement
  private scriptElement?: HTMLScriptElement

  /**
   * The CSS stylesheet URL to reference.
   */
  @Prop() styleSrc?: string

  /**
   * The script URL to reference.
   */
  @Prop() scriptSrc?: string

  /**
   * Import the script file as an ES module (`type="module"`).
   */
  @Prop() module: boolean = false

  /**
   * Mark the script with `nomodule` so it only runs when ES modules
   * are not supported.
   */
  @Prop() noModule: boolean = false

  /**
   * When true, the `<link>` and `<script>` tags are appended inside
   * this element rather than `document.head`.
   */
  @Prop() inline: boolean = false

  /**
   * If set, disables auto-loading of this instance.
   * Set to `false` or remove the attribute to load the references.
   */
  @Prop({ mutable: true }) deferLoad = false

  /**
   * Timeout (in milliseconds) to wait for each reference
   * to load before resolving as not loaded.
   */
  @Prop() timeout = 1000

  /**
   * Fired when each configured stylesheet or script reference finishes
   * loading or times out. The detail includes `{ type, loaded }` where
   * `loaded` is `true` if loaded and `false` on timeout or when omitted.
   * A script that loads after its timeout fires this again with `true`.
   */
  @Event({
    eventName: 'referenced',
    bubbles: true,
    cancelable: false,
  })
  reference!: EventEmitter<ReferenceCompleteResults>

  /**
   * Force the `load` event on the created script and/or link elements.
   * Primarily intended for testing.
   */
  @Method()
  async forceLoad() {
    this.scriptElement?.dispatchEvent(new CustomEvent('load'))
    this.linkElement?.dispatchEvent(new CustomEvent('load'))
  }

  private registered(type: ReferenceType, loaded: boolean) {
    this.reference.emit({ type, loaded })
  }

  private async getStylePromise(element: HTMLHeadElement) {
    const url = this.styleSrc
    return new Promise<boolean>(async resolve => {
      if (url == undefined) {
        return resolve(false)
      }
      const alreadyReffed = await checkAndMarkReference(url)
      if (alreadyReffed) {
        return resolve(true)
      }

      this.linkElement = this.el.ownerDocument.createElement('link')
      this.linkElement.href = url
      this.linkElement.rel = 'stylesheet'
      let loaded = false
      this.linkElement.addEventListener('load', async () => {
        loaded = true
        return resolve(loaded)
      })
      element.append(this.linkElement)
      setTimeout(() => {
        if (!loaded) {
          warn(
            `Stylesheet '${url}' did not load before the ${this.timeout} timeout.`,
          )
          resolve(false)
        }
      }, this.timeout)
    })
  }

  private getScriptPromise(element: HTMLHeadElement) {
    const url = this.scriptSrc
    return new Promise<boolean>(async resolve => {
      if (url == undefined) {
        return resolve(false)
      }
      const alreadyReffed = await checkAndMarkReference(url)
      if (alreadyReffed) {
        return resolve(true)
      }
      this.scriptElement =
        this.el.ownerDocument.createElement('script')
      this.scriptElement.src = url
      let loaded = false

      if (this.module) {
        this.scriptElement.type = 'module'
      } else if (this.noModule) {
        this.scriptElement.setAttribute('nomodule', '')
      }

      let timedOut = false
      this.scriptElement.addEventListener('load', async () => {
        loaded = true
        // Already reported as not loaded, so report that it is now
        if (timedOut) this.registered(ReferenceType.script, true)
        return resolve(loaded)
      })

      element.append(this.scriptElement)
      setTimeout(() => {
        if (!loaded) {
          warn(
            `Script '${url}' did not load before the ${this.timeout} timeout.`,
          )
          timedOut = true
          resolve(false)
        }
      }, this.timeout)
    })
  }

  async componentWillRender() {
    if (this.deferLoad) {
      return
    }

    const element = this.inline ? this.el : this.el.ownerDocument.head

    await this.getStylePromise(element).then(loaded =>
      this.registered(ReferenceType.styles, loaded),
    )

    await this.getScriptPromise(element).then(loaded =>
      this.registered(ReferenceType.script, loaded),
    )
  }

  disconnectedCallback() {}
}
