import { Component, h, Host, Prop } from '@stencil/core'
import { appState } from '../n-app/services/state'

/**
 * This element renders a checkbox input that toggles the
 * application's dark-theme state managed by `<n-app-theme>`.
 *
 * Default: follows the user's system preference.
 *
 * @system app
 */
@Component({
  tag: 'n-app-theme-switch',
  shadow: false,
})
export class AppThemeSwitch {
  private checkbox!: HTMLInputElement

  /**
   * CSS class name(s) applied to the inner checkbox input element.
   */
  @Prop() inputClass?: string

  /**
   * The `id` attribute applied to the inner checkbox input element.
   */
  @Prop() inputId?: string = 'dark-mode'

  private handleHostClick = () => {
    appState.darkMode = !appState.darkMode
  }

  private handleInputChange = () => {
    appState.darkMode = this.checkbox.checked
  }

  render() {
    return (
      <Host onClick={this.handleHostClick}>
        <input
          type="checkbox"
          ref={el => {
            this.checkbox = el!
          }}
          class={this.inputClass}
          id={this.inputId}
          onChange={this.handleInputChange}
          checked={appState.darkMode || false}
        />
      </Host>
    )
  }
}
