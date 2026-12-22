import { Component, Element, h, Prop, State } from '@stencil/core'
import { MatchResults } from '../n-views/services/interfaces'
import {
  onRoutingChange,
  routingState,
} from '../n-views/services/state'
import { Path } from '../n-views/services/utils/path-regex'

/**
 * Conditionally renders slotted content based on whether the active route matches.
 *
 * @slot active - Content displayed when the active route matches.
 * @slot inactive - Content displayed when the active route does not match.
 *
 * @system routing
 */
@Component({
  tag: 'n-view-detect',
  shadow: true,
})
export class ViewDetect {
  private routeSubscription!: () => void
  @State() match?: MatchResults | null
  @Element() el!: HTMLNViewDetectElement
  /**
   * The route path that activates the `active` slot when matched.
   */
  @Prop({ mutable: true }) route!: string
  /**
   * Optional regular expression pattern to match against the active route.
   */
  @Prop({ mutable: true }) routeMatch?: Path
  /**
   * Only match when the active route matches `route` exactly,
   * excluding child routes.
   */
  @Prop() exact: boolean = false
  /**
   * Match strictly, including trailing slashes and case sensitivity.
   */
  @Prop() strict: boolean = true

  get parentUrl() {
    return (
      this.el.closest('n-view-prompt')?.path ||
      this.el.closest('n-view')?.path
    )
  }

  private checkRoutingState() {
    if (!routingState || !routingState.router) return

    this.route = routingState.router!.resolvePathname(
      this.route,
      this.parentUrl || '/',
    )

    if (this.routeMatch) {
      this.routeMatch = new RegExp(
        this.routeMatch as string,
        !this.strict ? 'i' : undefined,
      )
    }

    const match = routingState.router!.matchPath({
      path: this.routeMatch != null ? this.routeMatch : this.route,
      exact: this.exact,
      strict: this.strict,
    })

    this.match = match ? ({ ...match } as MatchResults) : null
  }

  componentWillLoad() {
    this.checkRoutingState()

    this.routeSubscription = onRoutingChange('location', () => {
      this.checkRoutingState()
    })
  }

  render() {
    return this.match ? (
      <slot name="active"></slot>
    ) : (
      <slot name="inactive"></slot>
    )
  }

  disconnectedCallback() {
    this.routeSubscription?.call(this)
  }
}
