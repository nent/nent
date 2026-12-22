import { Component, h, Host, Prop, State } from '@stencil/core'
import { eventBus } from '../../services/actions'
import { getDataProvider } from '../../services/data/factory'
import { IServiceProvider } from '../../services/data/interfaces'
import {
  onVideoChange,
  videoState,
  VIDEO_EVENTS,
} from '../n-video/services/index'

/**
 * This element renders a checkbox to control the video autoplay setting,
 * used for video playback as well as automatic navigation to the next page
 * when a video ends. Enabled by default.
 *
 * @system video
 */
@Component({
  tag: 'n-video-switch',
  shadow: false,
})
export class VideoSwitch {
  private enabledKey = 'autoplay'
  private checkbox?: HTMLInputElement
  private videoSubscription!: () => void
  private storage: IServiceProvider | null = null
  @State() autoPlay = true

  /**
   * CSS class name(s) to apply directly to the rendered checkbox `<input>` element.
   */
  @Prop() inputClass?: string

  /**
   * The `id` attribute to apply directly to the rendered checkbox `<input>` element.
   */
  @Prop() inputId?: string

  /**
   * The name of the data provider used to persist the video autoplay state.
   */
  @Prop() dataProvider: string = 'storage'

  async componentWillLoad() {
    this.autoPlay = videoState.autoplay

    this.storage = (await getDataProvider(
      this.dataProvider,
    )) as IServiceProvider

    if (this.storage) {
      const autoplay = await this.storage.get(this.enabledKey)
      videoState.autoplay = autoplay !== 'false'
    }

    this.videoSubscription = onVideoChange('autoplay', async a => {
      this.autoPlay = a
      await this.storage?.set(this.enabledKey, a.toString())
      eventBus?.emit(VIDEO_EVENTS.AutoPlayChanged, a)
    })
  }

  private toggleAutoPlay() {
    videoState.autoplay = this.checkbox?.checked || false
  }

  disconnectedCallback() {
    this.videoSubscription?.call(this)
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
          onChange={() => this.toggleAutoPlay()}
          checked={this.autoPlay}
        ></input>
      </Host>
    )
  }
}
