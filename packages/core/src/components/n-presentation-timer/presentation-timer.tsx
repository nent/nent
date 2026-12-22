import {
  Component,
  Element,
  Event,
  EventEmitter,
  h,
  Host,
  Method,
  Prop,
  State,
  Build,
} from '@stencil/core'
import { eventBus } from '../../services/actions'
import { debugIf } from '../../services/common'
import {
  IElementTimer,
  ITimer,
} from '../n-presentation/services/interfaces'
import { IView } from '../n-view/services/interfaces'
import { Route } from '../n-view/services/route'
import { ROUTE_EVENTS } from '../n-views/services/interfaces'
import { routingState } from '../n-views/services/state'
import { FrameTimer } from './services/timer'

/**
 * This element creates an animation-frame timer for `<n-presentation>`
 * to use in place of a video, enabling timed actions and timed HTML element updates.
 *
 * @system presentation
 */
@Component({
  tag: 'n-presentation-timer',
  shadow: false,
})
export class PresentationTimer implements IElementTimer {
  @Element() el!: HTMLNPresentationTimerElement
  @State() elapsed: number = 0
  /**
   * Enable debug logging for timer ticks and lifecycle events.
   */
  @Prop() debug = false

  /**
   * Normalized `ITimer` instance exposed to `<n-presentation>`.
   */
  @Prop({ mutable: true }) timer!: ITimer

  /**
   * Duration in seconds before the timer stops and raises
   * the ended event. Set to `0` to run indefinitely.
   */
  @Prop() duration: number = 0

  /**
   * Interval in milliseconds between animation frame updates,
   * controlling timer precision.
   */
  @Prop() interval: number = 200

  /**
   * When `true`, renders the elapsed time in seconds inside the element.
   */
  @Prop() display: boolean = false

  /**
   * When `true`, marks the timer to defer initial loading until activated
   * or `begin()` is called.
   */
  @Prop({ mutable: true }) deferLoad = false

  /**
   * Emitted once the timer is initialized, signaling `<n-presentation>` that it can begin.
   */
  @Event({
    eventName: 'ready',
  })
  ready!: EventEmitter
  private navigationSubscription?: () => void
  private now =
    Build.isTesting || Build.isServer
      ? () => new Date().getTime()
      : () => performance.now()

  private get currentRoute(): Route | null {
    const parent =
      this.el.closest('n-view-prompt') || this.el.closest('n-view')
    if (parent) return (parent as IView).route
    return routingState.router?.exactRoute || null
  }

  /**
   * Begin the timer. Called automatically on load or when the parent route becomes active.
   */
  @Method()
  async begin() {
    this.timer!.begin()
  }

  /**
   * Stop the timer.
   */
  @Method()
  async stop() {
    this.timer!.stop()
  }

  componentWillLoad() {
    this.timer = new FrameTimer(
      window,
      this.interval,
      this.duration,
      () => this.now(),
      () => {
        this.elapsed = this.timer.currentTime.elapsedSeconds
      },
      this.debug,
    )
  }

  render() {
    return <Host>{this.display ? this.elapsed : null}</Host>
  }

  componentDidLoad() {
    this.ready.emit(true)
    if (this.currentRoute) {
      debugIf(
        this.debug,
        `n-presentation-timer: syncing to route ${this.currentRoute.path}`,
      )
      if (this.currentRoute?.match?.isExact) {
        this.timer.begin()
      }
      this.navigationSubscription = eventBus.on(
        ROUTE_EVENTS.RouteChanged,
        () => {
          if (this.currentRoute?.match?.isExact) {
            this.timer.begin()
          } else {
            this.timer.stop()
          }
        },
      )
    } else {
      this.timer.begin()
    }
  }

  disconnectedCallback() {
    this.timer.destroy()
    this.navigationSubscription?.call(this)
  }
}
