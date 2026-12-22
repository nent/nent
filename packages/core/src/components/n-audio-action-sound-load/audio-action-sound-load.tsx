import {
  Component,
  Element,
  h,
  Host,
  Method,
  Prop,
  State,
} from '@stencil/core'
import { actionBus, EventAction } from '../../services/actions'
import { debugIf } from '../../services/common/logging'
import {
  AudioInfo,
  AudioRequest,
  AudioType,
  AUDIO_TOPIC,
  DiscardStrategy,
  LoadStrategy,
} from '../n-audio/services/interfaces'
import {
  audioState,
  onAudioStateChange,
} from '../n-audio/services/state'
import { playedTrack } from '../n-audio/services/tracks'

/**
 * This element declares sound effect or voice-over audio to load for a page or `<n-view>` / `<n-view-prompt>` route.
 * `<n-audio-action-sound-load>` instructs the `<n-audio>` player to load or play sound files
 * while defining playback and discard behaviors.
 *
 * The audio player preloads or plays the track when rendered or activated,
 * managing its lifecycle according to the configured settings.
 *
 * @system audio
 * @system actions
 */
@Component({
  tag: 'n-audio-action-sound-load',
  shadow: true,
})
export class AudioSoundLoad {
  @Element() el!: HTMLNAudioActionSoundLoadElement
  @State() sent: boolean = false
  private dispose?: () => void

  /**
   * The URL or path to the sound audio file.
   */
  @Prop() src!: string

  /**
   * The unique identifier for this sound track.
   */
  @Prop() trackId!: string

  /**
   * The loading strategy that determines what the audio player
   * should do after retrieving the file (`load`, `play`, or `queue`).
   */
  @Prop() mode: 'queue' | 'play' | 'load' = 'load'

  /**
   * The discard strategy the audio player should use for this track
   * when routes change (`route`, `next`, or `none`).
   */
  @Prop() discard: 'route' | 'next' | 'none' = 'route'

  /**
   * When `true`, defers sending the load action on render.
   * Change to `false` or call `sendAction()` to load the track.
   */
  @Prop({ mutable: true }) deferLoad = false

  /**
   * Get the underlying action event instance.
   */
  @Method()
  public async getAction(): Promise<
    EventAction<AudioInfo | AudioRequest | any>
  > {
    return {
      topic: AUDIO_TOPIC,
      command: this.mode || LoadStrategy.load,
      data: {
        trackId: this.trackId || this.src,
        src: this.src,
        discard: this.discard || DiscardStrategy.route,
        loop: false,
        type: AudioType.sound,
        mode: this.mode || LoadStrategy.load,
      },
    }
  }

  /**
   * Send this action to the action messaging system.
   *
   * @param data Optional key-value data merged into the action payload before sending.
   */
  @Method()
  async sendAction(data?: Record<string, any>) {
    const action = await this.getAction()
    if (data) Object.assign(action.data, data)
    if (audioState.hasAudioComponent) {
      const trackPlayed = await playedTrack(this.trackId)
      if (this.mode == 'play' && trackPlayed) return
      actionBus.emit(action.topic, action)
    } else {
      this.dispose = onAudioStateChange(
        'hasAudioComponent',
        async loaded => {
          if (loaded) {
            actionBus.emit(action.topic, action)
            debugIf(
              audioState.debug,
              `n-audio-action-sound-load: load-action sent for ${this.trackId}`,
            )
            this.sent = true
          }
        },
      )
    }
  }

  async componentWillRender() {
    if (this.deferLoad || this.sent) return
    await this.sendAction()
  }

  render() {
    return <Host></Host>
  }

  disconnectedCallback() {
    this.dispose?.call(this)
  }
}
