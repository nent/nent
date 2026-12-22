import { Component, Host, h } from '@stencil/core'

/**
 * Surrounds the primary inner content of a remote HTML document so it can be
 * prioritized and extracted during SPA navigation with `<n-view>`, `<n-view-prompt>`,
 * or `<n-content-include>`.
 *
 * @system content
 * @slot - Primary page content to render and prioritize during remote HTML navigation.
 */
@Component({
  tag: 'n-content',
  shadow: false,
  styles: 'n-content: { display: contents; }',
})
export class Content {
  render() {
    return (
      <Host>
        <slot />
      </Host>
    )
  }
}
