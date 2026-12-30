import {
  Component,
  Element,
  h,
  Host,
  Method,
  Prop,
  State,
} from '@stencil/core'
import { EventAction, IActionElement } from '../../services/actions'
import { ActionService } from '../../services/actions/service'
import { debugIf } from '../../services/common/logging'
import {
  AudioType,
  AUDIO_TOPIC,
} from '../n-audio/services/interfaces'
import {
  audioState,
  onAudioStateChange,
} from '../n-audio/services/state'

/**
 * This element represents a specialized audio action for controlling background
 * music tracks. Place it inside an `<n-action-activator>` element.
 *
 * @system audio
 * @system actions
 */
@Component({
  tag: 'n-audio-action-music',
  shadow: true,
})
export class AudioMusicAction implements IActionElement {
  @Element() el!: HTMLNAudioActionMusicElement
  @State() valid: boolean = true
  private actionService!: ActionService
  private dispose?: () => void

  constructor() {
    this.actionService = new ActionService(
      this,
      'n-audio-action-music',
    )
  }

  get childScript(): HTMLScriptElement | null {
    return this.el.querySelector('script')
  }

  get childInputs() {
    return this.el.querySelectorAll('input,select,textarea')
  }

  /**
   * Readonly action topic (`audio`).
   */
  @Prop() readonly topic = AUDIO_TOPIC

  /**
   * The music command to execute (`start`, `stop`, `pause`, `resume`, `mute`, `volume`, or `seek`).
   */
  @Prop() command!:
    | 'start'
    | 'stop'
    | 'pause'
    | 'resume'
    | 'mute'
    | 'volume'
    | 'seek'

  /**
   * The identifier of the music track to target (used with `start` and `seek`).
   */
  @Prop() trackId?: string

  /**
   * The value payload for the command (for example, `true`/`false` for `mute`, a level from `0` to `1` for `volume`, or seconds for `seek`).
   */
  @Prop() value?: string | boolean | number

  /**
   * A predicate expression to evaluate prior to sending the action.
   */
  @Prop() when?: string

  private getData() {
    return {
      type: AudioType.music,
      trackId: this.trackId,
      value: this.value,
    }
  }

  /**
   * Get the underlying action event instance. Used by `<n-action-activator>`.
   */
  @Method()
  async getAction(): Promise<EventAction<any> | null> {
    const action = await this.actionService.getAction()
    if (action == null) return null
    Object.assign(action.data, this.getData())
    return action
  }
  /**
   * Send this action to the action messaging system.
   *
   * @param data Optional key-value data merged into the action payload before sending.
   */
  @Method()
  async sendAction(data?: Record<string, any>) {
    if (audioState.hasAudioComponent) {
      Object.assign(data || {}, this.getData())
      this.actionService.sendAction(data)
    } else {
      this.dispose = onAudioStateChange(
        'hasAudioComponent',
        async loaded => {
          if (loaded) {
            this.actionService.sendAction(data)
            debugIf(
              audioState.debug,
              `n-audio-action-music: load-action sent for ${this.trackId}`,
            )
          }
          this.dispose?.call(this)
        },
      )
    }
  }

  render() {
    return <Host></Host>
  }

  disconnectedCallback() {
    this.dispose?.call(this)
  }
}
