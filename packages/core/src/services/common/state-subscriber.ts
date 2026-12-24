/* istanbul ignore file */

import { forceUpdate } from '@stencil/core'
import { eventBus } from '../actions'
import { IEventEmitter } from './interfaces'
import {
  commonState,
  CommonStateModel,
  onCommonStateChange,
} from './state'

/* It subscribes to an event on the event bus and calls forceUpdate on the component when the event is
emitted. If data is enabled after the component was created, the component is also updated at that
point, because what it already rendered was not evaluated.

Stencil ignores forceUpdate while a component is rendering, so components must call renderStarted at
the start of componentWillRender and renderFinished in componentDidRender for each subscription.
Without an event name, the component is only updated when data is enabled. */
export class CommonStateSubscriber {
  private subscription?: () => void
  private stateSubscription?: () => void
  private stale = false
  private rendering = false
  private missed = false
  constructor(
    private component: any,
    commonSetting: keyof CommonStateModel,
    private eventName?: string,
    private events: IEventEmitter = eventBus,
  ) {
    if (commonState[commonSetting]) {
      this.subscribeToEvents()
    } else {
      this.stateSubscription = onCommonStateChange(
        commonSetting,
        enabled => {
          this.subscription?.call(this)
          this.subscription = undefined
          this.stale = false
          this.missed = false
          if (enabled) {
            this.subscribeToEvents()
            // Nothing is evaluated from the routing flag itself
            if (commonSetting === 'dataEnabled') {
              this.stale = true
              this.update()
            }
          }
        },
      )
    }
  }

  private subscribeToEvents() {
    if (!this.eventName) return
    this.subscription = this.events.on(this.eventName, () => {
      this.update()
    })
  }

  private update() {
    if (this.rendering) this.missed = true
    else forceUpdate(this.component)
  }

  /**
   * Call before the component evaluates anything for a render.
   * @returns true if data was enabled since the last render started,
   * so anything cached by the component is outdated.
   */
  public renderStarted() {
    const wasStale = this.stale
    this.stale = false
    this.missed = false
    this.rendering = true
    return wasStale
  }

  /**
   * Call after a render. It requests another if an update was needed
   * while the component was rendering.
   */
  public renderFinished() {
    this.rendering = false
    if (!this.missed) return
    this.missed = false
    forceUpdate(this.component)
  }

  /**
   * It unsubscribes from the observable.
   */
  public destroy() {
    this.subscription?.call(this)
    this.stateSubscription?.call(this)
    this.subscription = undefined
    this.stateSubscription = undefined
    this.stale = false
    this.missed = false
  }
}
