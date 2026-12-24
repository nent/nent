import {
  Component,
  Element,
  h,
  Host,
  Prop,
  State,
} from '@stencil/core'
import { commonState } from '../../services/common'
import { CommonStateSubscriber } from '../../services/common/state-subscriber'

import { DATA_EVENTS } from '../../services/data/interfaces'
import { ROUTE_EVENTS } from '../n-views/services/interfaces'

/**
 * Conditionally displays child content based on the data predicate
 * expression provided in the `when` attribute. When the expression
 * evaluates to `false`, the host element receives the `hidden` attribute.
 *
 * @system content
 * @extension data
 * @slot - Child content shown when the `when` predicate evaluates to `true`.
 */
@Component({
  tag: 'n-content-show',
  styles:
    ':where(n-content-show:not([hidden])) { display: contents; }',
  shadow: false,
})
export class ContentShow {
  @Element() el!: HTMLNContentShowElement
  private dataSubscription!: CommonStateSubscriber
  private routeSubscription!: CommonStateSubscriber
  @State() show = false

  /**
   * The data predicate expression evaluated to conditionally show or hide
   * the inner content of this element.
   */
  @Prop() when!: string

  componentWillLoad() {
    this.dataSubscription = new CommonStateSubscriber(
      this,
      'dataEnabled',
      DATA_EVENTS.DataChanged,
    )

    this.routeSubscription = new CommonStateSubscriber(
      this,
      'routingEnabled',
      ROUTE_EVENTS.RouteChanged,
    )
  }

  async componentWillRender() {
    this.routeSubscription.renderStarted()
    this.dataSubscription.renderStarted()
    if (commonState.dataEnabled) {
      const { evaluatePredicate } =
        await import('../../services/data/expressions')
      this.show = await evaluatePredicate(this.when)
    }
  }

  componentDidRender() {
    this.dataSubscription.renderFinished()
    this.routeSubscription.renderFinished()
  }

  disconnectedCallback() {
    this.dataSubscription.destroy()
    this.routeSubscription.destroy()
  }

  render() {
    return (
      <Host hidden={!this.show}>
        <slot />
      </Host>
    )
  }
}
