/* istanbul ignore file */
// Untestable at the moment
import {
  Component,
  Element,
  h,
  Host,
  Method,
  Prop,
} from '@stencil/core'

/**
 * This element leverages the browser's Web Share API
 * to share a title, text, and URL using native share targets.
 *
 * @slot - Trigger content (such as a button, icon, or label) that invokes sharing when clicked.
 * @system app
 */
@Component({
  tag: 'n-app-share',
  styleUrl: 'app-share.css',
  shadow: true,
})
export class ContentShare {
  @Element() el!: HTMLNAppShareElement
  /**
   * Title or headline for the shared content. Falls back to `document.title` when omitted.
   */
  @Prop() headline?: string

  /**
   * Descriptive text body for the shared content.
   */
  @Prop() text?: string

  /**
   * The URL to share. Defaults to the page's canonical link or current location when omitted.
   */
  @Prop({ mutable: true }) url?: string

  componentWillLoad() {
    if (!this.url) {
      let url = document.location.href
      const canonicalElement = document.querySelector(
        'link[rel=canonical]',
      ) as HTMLLinkElement
      if (canonicalElement) {
        url = canonicalElement.href
      }
      this.url = url
    }
  }

  /**
   * Programmatically invoke the Web Share API with optional overrides.
   * @param data - Optional share payload overriding the element's headline, text, and url properties.
   */
  @Method()
  public async share(
    data?: {
      title?: string
      text?: string
      url?: string
    } | null,
  ) {
    if (navigator?.share) {
      await navigator.share({
        title: data?.title || this.headline || document.title,
        text: data?.text || this.text,
        url: data?.url || this.url,
      })
    }
  }

  private handleHostClick = async () => {
    await this.share()
  }

  render() {
    return (
      <Host onClick={this.handleHostClick}>
        <slot></slot>
      </Host>
    )
  }
}
