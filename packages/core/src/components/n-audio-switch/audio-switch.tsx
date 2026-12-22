import { Component, h, Host, Prop } from '@stencil/core'
import {
  commonState,
  onCommonStateChange,
} from '../../services/common'
import { getDataProvider } from '../../services/data/factory'
import { IServiceProvider } from '../../services/data/interfaces'
import {
  audioState,
  onAudioStateChange,
} from '../n-audio/services/state'

/**
 * This element renders a checkbox to enable/disable or mute/unmute global audio
 * for background sounds and video, persisting the preference via a data provider.
 *
 * @system audio
 */
@Component({
  tag: 'n-audio-switch',
  shadow: false,
})
export class AudioSwitch {
  private checkbox?: HTMLInputElement
  private subscription!: () => void
  private storage: IServiceProvider | null = null

  private get stateKey() {
    return `audio-${this.setting}`
  }

  private setValue(value: boolean) {
    switch (this.setting) {
      case 'enabled': {
        commonState.audioEnabled = value
        break
      }
      case 'muted': {
        audioState.muted = value
        break
      }
    }
  }

  private getValue(): boolean {
    switch (this.setting) {
      case 'enabled': {
        return commonState.audioEnabled
      }
      case 'muted': {
        return audioState.muted
      }
    }
  }

  /**
   * Which audio state property this switch controls (`enabled` or `muted`).
   */
  @Prop() setting: 'muted' | 'enabled' = 'enabled'

  /**
   * CSS class name(s) to apply directly to the rendered checkbox `<input>` element.
   */
  @Prop() inputClass?: string

  /**
   * The `id` attribute to apply directly to the rendered checkbox `<input>` element.
   */
  @Prop() inputId?: string

  /**
   * The name of the data provider used to persist the audio setting.
   */
  @Prop() dataProvider: string = 'storage'

  async componentWillLoad() {
    this.storage = (await getDataProvider(
      this.dataProvider,
    )) as IServiceProvider

    if (this.storage) {
      const value = await this.storage?.get(this.stateKey)
      if (value != null) {
        this.setValue(value == 'true')
      }
    }

    this.subscription =
      this.setting == 'muted'
        ? onAudioStateChange('muted', async m => {
            await this.storage?.set(this.stateKey, m.toString())
          })
        : onCommonStateChange('audioEnabled', async m => {
            await this.storage?.set(this.stateKey, m.toString())
          })
  }

  private toggle() {
    this.setValue(this.checkbox?.checked || false)
  }

  disconnectedCallback() {
    this.subscription?.call(this)
  }

  render() {
    return (
      <Host>
        <input
          type="checkbox"
          class={this.inputClass}
          id={this.inputId}
          ref={e => {
            this.checkbox = e
          }}
          onChange={() => this.toggle()}
          checked={this.getValue()}
        ></input>
      </Host>
    )
  }
}
