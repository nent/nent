import {
  Component,
  Element,
  Event,
  EventEmitter,
  h,
  Host,
  Prop,
} from '@stencil/core'
import { actionBus, eventBus } from '../../services/actions'
import { getVideojsSrc } from '../../services/common/cdn'
import { debugIf, warn } from '../../services/common/logging'
import {
  IElementTimer,
  ITimer,
} from '../n-presentation/services/interfaces'
import { VideoActionListener } from './services/actions'
import {
  createEmbeddedPlayer,
  EmbeddedPlayer,
  findPlayerElement,
  MediaPlayer,
} from './services/embeds'
import { VideoTimer } from './services/timer'

const DEFAULT_TARGET = 'video'
const DEFAULT_READY = 'ready'
const READY_EVENTS = ['loadedmetadata', 'canplay']

/**
 * This element wraps the video player of your choice, so it can act as a
 * presentation timing source for `<n-presentation>` and respond to video
 * actions (`play`, `pause`, `resume`, and `mute`) on the `video` action topic.
 *
 * The player can be a native `<video>`, a YouTube or Vimeo `<iframe>`, or any
 * element with the media element API, such as `<youtube-video>`,
 * `<vimeo-video>` or Video.js 10.
 *
 * When a `<video-player>` child is present (or `videojs`, `videojs-version`, or
 * `videojs-src` is configured), `<n-video>` automatically loads Video.js 10 at
 * runtime from jsDelivr CDN (`@videojs/cdn`).
 *
 * @system video
 * @extension actions
 */
@Component({
  tag: 'n-video',
  shadow: false,
})
export class NVideo implements IElementTimer {
  private listener!: VideoActionListener
  private readyDisposers: Array<() => void> = []
  private useVideojs: boolean = false
  @Element() el!: HTMLNVideoElement

  /**
   * CSS selector for the child player that emits time-update, ready, and
   * ended events. By default, the first `<video>`, YouTube or Vimeo
   * `<iframe>`, or other player element is used.
   */
  @Prop() targetElement: string = DEFAULT_TARGET

  /**
   * The DOM event name emitted when playback time updates.
   * Default is `timeupdate`.
   */
  @Prop() timeEvent: string = 'timeupdate'

  /**
   * The DOM event name emitted when the media element is ready for playback.
   * Default is `ready`, which also observes `loadedmetadata` and `canplay`.
   */
  @Prop() readyEvent: string = DEFAULT_READY

  /**
   * The property name on the target media element that holds the current
   * playback time in seconds. Default is `currentTime`.
   */
  @Prop() timeProperty: string = 'currentTime'

  /**
   * The property name on the target media element that holds the total
   * duration in seconds. Default is `duration`.
   */
  @Prop() durationProperty: string = 'duration'

  /**
   * The DOM event name emitted when media playback ends.
   * Default is `ended`.
   */
  @Prop() endEvent: string = 'ended'

  /**
   * Load Video.js 10 (`@videojs/cdn`) at runtime from jsDelivr CDN.
   * Enabled automatically when a `<video-player>` child or `videojs-version` /
   * `videojs-src` attribute is present.
   */
  @Prop() videojs: boolean = false

  /**
   * The exact version of `@videojs/cdn` (Video.js 10) to load at runtime from
   * jsDelivr CDN when Video.js is enabled. Defaults to `'10.10.0'`.
   * Overridden by `videojs-src`.
   */
  @Prop() videojsVersion?: string

  /**
   * Custom ES module script URL for Video.js 10 (overrides `videojs-version`
   * and `videojs-skin`). Useful for self-hosting or custom CDN paths.
   */
  @Prop() videojsSrc?: string

  /**
   * The `@videojs/cdn` v10 bundle preset to load when using `videojs-version`:
   * `'video'` (default skin), `'video-neutral'`, `'video-compat'`,
   * `'video-scaffold'`, or `'video-player'` (unstyled player only).
   */
  @Prop() videojsSkin:
    | 'video'
    | 'video-neutral'
    | 'video-compat'
    | 'video-scaffold'
    | 'video-player' = 'video'

  /**
   * Enable debug logging for video timer and action events.
   */
  @Prop() debug: boolean = false

  /**
   * Normalized `ITimer` instance created once the target media element emits its ready event.
   */
  @Prop({ mutable: true }) timer!: ITimer

  /**
   * Emitted when the target media element is ready and the timer is initialized,
   * signaling `<n-presentation>` that it can begin listening.
   */
  @Event({
    eventName: 'ready',
  })
  ready!: EventEmitter

  private player: MediaPlayer | null = null

  private findPlayer(): MediaPlayer | null {
    const element =
      this.targetElement === DEFAULT_TARGET
        ? findPlayerElement(this.el)
        : this.el.querySelector(this.targetElement)
    if (!element) return null
    return (
      createEmbeddedPlayer(element) ||
      (element as unknown as MediaPlayer)
    )
  }

  private initializeTimer(video: MediaPlayer) {
    if (this.timer) return
    debugIf(this.debug, `n-video: creating timer`)
    this.timer = new VideoTimer(
      video,
      this.timeEvent,
      this.timeProperty,
      this.durationProperty,
      this.endEvent,
      this.debug,
    )
    this.ready.emit(true)
  }

  async componentWillLoad() {
    debugIf(this.debug, `n-video: loading`)

    this.useVideojs = Boolean(
      this.videojs ||
      this.videojsVersion ||
      this.videojsSrc ||
      this.el.querySelector('video-player'),
    )

    const video = (this.player = this.findPlayer())
    if (video == null) {
      warn(`n-video: no child video player was found`)
    } else {
      const readyEvents = new Set<string>([this.readyEvent])
      if (this.readyEvent === DEFAULT_READY) {
        READY_EVENTS.forEach(e => readyEvents.add(e))
      }

      readyEvents.forEach(eventName => {
        debugIf(
          this.debug,
          `n-video: listening to ${this.targetElement} for ${eventName}`,
        )
        const handler = () => {
          this.initializeTimer(video)
        }
        video.addEventListener(eventName, handler)
        this.readyDisposers.push(() => {
          video.removeEventListener(eventName, handler)
        })
      })

      debugIf(this.debug, `n-video: creating listener`)
      this.listener = new VideoActionListener(
        video,
        eventBus,
        actionBus,
        this.debug,
      )
    }
    debugIf(this.debug, `n-video: loaded`)
  }

  componentDidLoad() {
    const video = this.player
    if (
      video &&
      !this.timer &&
      video.readyState >= 1 &&
      [DEFAULT_READY, ...READY_EVENTS].includes(this.readyEvent)
    ) {
      this.initializeTimer(video)
    }
  }

  render() {
    return (
      <Host>
        {this.useVideojs ? (
          <n-content-reference
            module={true}
            script-src={getVideojsSrc(
              this.videojsSrc,
              this.videojsVersion,
              this.videojsSkin,
            )}
          ></n-content-reference>
        ) : null}
      </Host>
    )
  }

  disconnectedCallback() {
    this.readyDisposers.forEach(dispose => dispose())
    this.readyDisposers = []
    this.listener?.destroy()
    this.timer?.destroy()
    if (this.player instanceof EmbeddedPlayer) this.player.destroy()
  }
}
