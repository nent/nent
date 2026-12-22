import { Component, Event, EventEmitter, Prop } from '@stencil/core'
import { actionBus, eventBus } from '../../services/actions'
import {
  commonState,
  debugIf,
  LocationSegments,
} from '../../services/common'
import { ViewTime } from './services'
import { AnalyticsActionListener } from './services/actions'

/**
 * This element serves as a proxy to delegate event-based
 * functions to be consumed by various analytics snippets.
 *
 * @system app
 * @extension actions
 */
@Component({
  tag: 'n-app-analytics',
  shadow: false,
})
export class Analytics {
  private listener!: AnalyticsActionListener

  /**
   * Turn on debugging to log analytics listener activity and received actions.
   */
  @Prop() debug: boolean = false

  /**
   * Emitted when an analytics `send-event` action is received.
   */
  @Event({
    eventName: 'custom-event',
    composed: false,
    cancelable: false,
    bubbles: true,
  })
  event!: EventEmitter<any>

  /**
   * Emitted when the active route changes or a `send-page-view` action is received.
   */
  @Event({
    eventName: 'page-view',
    composed: false,
    cancelable: false,
    bubbles: true,
  })
  pageView!: EventEmitter<LocationSegments>

  /**
   * Emitted when a `send-view-time` action is received with timing details.
   */
  @Event({
    eventName: 'view-time',
    composed: false,
    cancelable: false,
    bubbles: true,
  })
  viewTime!: EventEmitter<ViewTime>

  componentWillLoad() {
    debugIf(this.debug, `n-app-analytics: loading`)
    commonState.analyticsEnabled = true

    this.listener = new AnalyticsActionListener(
      actionBus,
      eventBus,
      this.debug,
    )
    this.listener.handleEvent = e => {
      this.event.emit(e)
    }
    this.listener.handlePageView = (e: LocationSegments) => {
      this.pageView.emit(e)
    }
    this.listener.handleViewTime = (e: ViewTime) => {
      this.viewTime.emit(e)
    }
    debugIf(this.debug, `n-app-analytics: loaded`)
  }

  render() {
    return null
  }

  disconnectedCallback() {
    commonState.analyticsEnabled = false
    this.listener.destroy()
  }
}
