import {
  Component,
  Element,
  h,
  Host,
  Prop,
  State,
} from '@stencil/core'
import { eventBus } from '../../services/actions'
import { debugIf, warn } from '../../services/common/logging'
import { commonState } from '../../services/common/state'
import { IView } from '../n-view/services/interfaces'
import { Route } from '../n-view/services/route'
import { ROUTE_EVENTS } from '../n-views/services/interfaces'
import { routingState } from '../n-views/services/state'
import { IElementTimer, ITimer } from './services/interfaces'
import { PresentationService } from './services/presentation'

/**
 * This element encapsulates a timed presentation. It binds to a child or document
 * `<n-presentation-timer>` or `<n-video>` element to receive timing events, then
 * delegates those events to time-based `<n-action-activator>` and `<n-presentation-action>` elements.
 *
 * When `<n-elements>` is enabled, timed HTML attributes (`n-in-time`, `n-out-time`,
 * `n-in-class`, `n-out-class`, `n-time-to`, `n-percentage-to`) are also processed.
 * It can optionally navigate to the next route (or a target route) when the timer ends.
 *
 * @system presentation
 * @extension elements
 */
@Component({
  tag: 'n-presentation',
  shadow: false,
})
export class Presentation {
  private presentation?: PresentationService
  private navigationSubscription?: () => void
  @Element() el!: HTMLNPresentationElement
  @State() elementWithTimer: IElementTimer | null = null
  @State() timer: ITimer | null = null

  /**
   * CSS selector for the timer element to bind for interval and end events.
   * If omitted, searches for `<n-presentation-timer>` first, then `<n-video>`.
   */
  @Prop() timerElement: string | null = null

  /**
   * Enable debug logging for presentation timing, timed elements, and route sync events.
   */
  @Prop() debug: boolean = false

  /**
   * Navigate to the next route when the timer ends (`true`), or to a specific route path string.
   */
  @Prop() nextAfter: boolean | string = false

  /**
   * Analytics event name used to report view-time percentages for this presentation.
   */
  @Prop() analyticsEvent?: string

  private get currentRoute(): Route | null {
    const parent =
      this.el.closest('n-view-prompt') || this.el.closest('n-view')
    if (parent) return (parent as IView).route
    return routingState.router?.exactRoute || null
  }

  componentWillLoad() {
    debugIf(this.debug, `n-presentation: loading`)
    let element: HTMLElement | null = this.timerElement
      ? this.el.querySelector(this.timerElement) ||
        this.el.ownerDocument.querySelector(this.timerElement) ||
        null
      : this.el.querySelector('n-presentation-timer') ||
        this.el.ownerDocument.querySelector('n-presentation-timer') ||
        this.el.querySelector('n-video') ||
        this.el.ownerDocument.querySelector('n-video') ||
        null

    this.elementWithTimer =
      (element as unknown as IElementTimer) || null

    if (this.elementWithTimer == null) {
      warn(`n-presentation: no timer element found`)
      return
    } else {
      this.elementWithTimer.addEventListener('ready', () => {
        debugIf(this.debug, `n-presentation: element ready`)
        this.timer = this.elementWithTimer!.timer
        this.presentation = new PresentationService(
          this.el,
          this.timer,
          commonState.elementsEnabled,
          this.analyticsEvent,
          () => {
            if (this.currentRoute && this.nextAfter) {
              this.presentation?.unsubscribe()
              if (typeof this.nextAfter == 'string') {
                this.currentRoute.router.goToRoute(this.nextAfter)
              } else {
                this.currentRoute.router.goNext()
              }
            }
          },
          this.debug,
        )
        if (this.currentRoute) {
          debugIf(
            this.debug,
            `n-presentation: syncing to route ${this.currentRoute.path}`,
          )
          if (this.currentRoute?.match?.isExact) {
            this.presentation?.subscribe()
          }
          this.navigationSubscription = eventBus.on(
            ROUTE_EVENTS.RouteChanged,
            () => {
              if (this.currentRoute?.match?.isExact) {
                this.presentation?.subscribe()
              } else {
                this.presentation?.unsubscribe()
              }
            },
          )
        } else {
          this.presentation?.subscribe()
        }
      })
    }
  }

  render() {
    return <Host></Host>
  }

  disconnectedCallback() {
    this.presentation?.unsubscribe()
    this.navigationSubscription?.call(this)
  }
}
