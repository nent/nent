import { Component, Element, h, Prop, State } from '@stencil/core'
import { eventBus } from '../../services/actions'
import { Route } from '../n-view/services/route'
import { ROUTE_EVENTS } from '../n-views/services/interfaces'
import {
  onRoutingChange,
  routingState,
} from '../n-views/services/state'

/**
 * Renders a navigation link to the previous view in the route hierarchy.
 * Automatically displays the previous route's page title when neither
 * `text` nor default slot content is provided.
 *
 * @slot - Fallback link label rendered when neither `text` nor a resolved route title is available.
 * @slot start - Content placed before the link label (for example, a back icon).
 * @slot end - Content placed after the link label.
 * @system routing
 */
@Component({
  tag: 'n-view-link-back',
  styles: 'n-view-link-back { display: inline-block; }',
  shadow: false,
})
export class ViewLinkBack {
  private matchSubscription?: () => void
  @Element() el!: HTMLNViewLinkBackElement
  @State() route: Route | null | undefined = null
  @State() title?: string

  /**
   * Explicit link label text. Overrides the previous route's resolved page title.
   */
  @Prop() text?: string

  /**
   * CSS class name(s) applied to the inner anchor tag.
   */
  @Prop() linkClass?: string

  private get parentView() {
    return this.el.closest('n-view')
  }
  private get parentViewPrompt() {
    return this.el.closest('n-view-prompt')
  }

  async componentWillLoad() {
    if (routingState.router) {
      await this.setupRoute()
    } else {
      const dispose = onRoutingChange('router', async () => {
        await this.setupRoute()
        dispose()
      })
    }
  }

  private async setupRoute() {
    if (this.parentViewPrompt) {
      this.setPage(this.parentViewPrompt!.route)
    } else if (this.parentView) {
      this.setPage(this.parentView!.route)
    } else {
      this.subscribe()
    }
  }

  private async setPage(route: Route) {
    this.route = await route.getPreviousRoute()
    this.title = await this.route?.resolvePageTitle()
  }

  private async subscribe() {
    this.matchSubscription = eventBus.on(
      ROUTE_EVENTS.RouteMatchedExact,
      async ({ route }: { route: Route }) => {
        await this.setPage(route)
      },
    )
    if (routingState.router?.exactRoute)
      await this.setPage(routingState.router?.exactRoute)
  }

  render() {
    const text = this.text || this.title
    return (
      <n-view-link
        link-class={this.linkClass}
        path={this.route?.path || ''}
        title={this.title}
        active-class="none"
      >
        <slot name="start"></slot>
        {text ? text : <slot />}
        <slot name="end"></slot>
      </n-view-link>
    )
  }

  disconnectedCallback() {
    this.matchSubscription?.call(this)
  }
}
