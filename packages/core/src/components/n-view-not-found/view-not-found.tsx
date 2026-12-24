import {
  Component,
  Element,
  forceUpdate,
  h,
  Host,
  Prop,
} from '@stencil/core'

import { ROUTE_EVENTS } from '../n-views/services/interfaces'
import { RouterService } from '../n-views/services/router'
import { routingState } from '../n-views/services/state'

/**
 * Fallback view placed inside `<n-views>` that displays when no sibling
 * `<n-view>` route matches the current URL.
 *
 * @slot - Fallback content displayed when no route matches.
 * @system routing
 */
@Component({
  tag: 'n-view-not-found',
  shadow: true,
  styles: `:host { display: block; }`,
})
export class ViewNotFound {
  private routeFinalizeSubscription?: () => void
  private routeMatchedSubscription?: () => void
  private routeChangeStartSubscription?: () => void
  @Element() el!: HTMLNViewNotFoundElement

  /**
   * The title for this fallback view. Prefixed before the app title
   * configured on `<n-app>` (or the document title).
   */
  @Prop() pageTitle = 'Not Found'

  /**
   * Header height or offset for scroll-top on this
   * view.
   */
  @Prop() scrollTopOffset = 0

  /**
   * Navigation transition between routes.
   * This is a CSS animation class.
   */
  @Prop({ mutable: true }) transition?: string

  private async setPageTags(router: RouterService) {
    if (router.hasExactRoute()) return
    await router.setPageTags({
      title: this.pageTitle,
      robots: 'nofollow',
    })
    router.scrollTo(this.scrollTopOffset)
  }

  componentWillLoad() {
    const { router } = routingState
    if (!router) {
      return
    }

    this.transition = this.transition || router?.transition
    router.setNotFoundTags = () => this.setPageTags(router)

    this.routeChangeStartSubscription = router.eventBus.on(
      ROUTE_EVENTS.RouteChanged,
      () => {
        forceUpdate(this)
      },
    )

    this.routeMatchedSubscription = router.eventBus.on(
      ROUTE_EVENTS.RouteMatchedExact,
      () => {
        forceUpdate(this)
      },
    )

    this.routeFinalizeSubscription = router.eventBus.on(
      ROUTE_EVENTS.RouteChangeFinish,
      () => {
        forceUpdate(this)
      },
    )
  }

  render() {
    const { router } = routingState
    // Until the navigation finishes, a view can still be added that matches
    const hide =
      router?.hasExactRoute() || router?.finishPending || false
    return (
      <Host hidden={hide} class={this.transition}>
        <slot></slot>
      </Host>
    )
  }

  async componentDidLoad() {
    const { router } = routingState
    // The event was already sent if this element loaded late
    if (router && !router.finishPending) await this.setPageTags(router)
  }

  disconnectedCallback() {
    this.routeChangeStartSubscription?.call(this)
    this.routeMatchedSubscription?.call(this)
    this.routeFinalizeSubscription?.call(this)
    if (routingState.router) routingState.router.setNotFoundTags = undefined
  }
}
