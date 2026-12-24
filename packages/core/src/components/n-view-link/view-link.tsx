import {
  Component,
  Element,
  h,
  Host,
  Prop,
  State,
  Watch,
} from '@stencil/core'
import { isValue, logIf } from '../../services/common'
import { getChildInputValidity } from '../n-view-prompt/services/elements'
import {
  onRoutingChange,
  routingState,
} from '../n-views/services/state'

/**
 * Navigates between `<n-view>` routes without a full page reload, replacing
 * standard `<a>` tags for client-side routing. Applies an active CSS class
 * whenever the route specified in `path` matches the active application route.
 *
 * Helpful for highlighting active routes in menus, breadcrumbs, and tabs.
 *
 * @slot - Link text or child markup rendered inside the anchor element.
 * @system routing
 */
@Component({
  tag: 'n-view-link',
  shadow: false,
})
export class ViewLink {
  private routeSubscription!: () => void
  private tabIndex: string | null = null
  @Element() el!: HTMLNViewLinkElement
  @State() isActive: boolean = false

  /**
   * The destination route for this link
   */
  @Prop({ mutable: true }) path!: string

  /**
   * The class to add to the anchor tag.
   */
  @Prop() linkClass?: string

  /**
   * The class to add when the matching route is active
   * in the browser
   */
  @Prop() activeClass: string = 'active'

  /**
   * Only apply the active class on an exact path match,
   * and not on child routes.
   */
  @Prop() exact: boolean = false

  /**
   * Require a strict path match including trailing slashes
   * and case sensitivity.
   */
  @Prop() strict: boolean = true

  /**
   * Provide log messages for path matching.
   */
  @Prop() debug: boolean = false

  /**
   * Validates any current-route inputs before navigating. Disables
   * navigation if any inputs are invalid.
   */
  @Prop({
    reflect: true,
  })
  validate: boolean = false

  get parentUrl() {
    return (
      this.el.closest('n-view-prompt')?.path ||
      this.el.closest('n-view')?.path
    )
  }

  @Watch('path')
  @Watch('exact')
  @Watch('strict')
  protected syncRouteMatch() {
    const router = routingState.router
    if (!router) return
    const resolved = router.resolvePathname(
      this.path,
      this.parentUrl || '/',
    )
    if (resolved !== this.path) {
      this.path = resolved
    }
    const matched = isValue(
      router.matchPath({
        path: resolved,
        exact: this.exact,
        strict: this.strict,
      }),
    )
    if (matched !== this.isActive) {
      this.isActive = matched
    }
  }

  componentWillLoad() {
    // The anchor is what receives focus, avoid a second tab-stop
    this.tabIndex = this.el.getAttribute('tabindex')
    this.el.removeAttribute('tabindex')

    this.syncRouteMatch()
    this.routeSubscription = onRoutingChange('location', () => {
      this.syncRouteMatch()
    })
  }

  private resolvedPath?: string

  private handleAnchorClick = (e: MouseEvent) => {
    return this.handleClick(e, this.resolvedPath)
  }

  private handleClick(e: MouseEvent, path?: string) {
    const router = routingState.router
    if (
      router == null ||
      router.isModifiedEvent(e) ||
      path == undefined
    ) {
      return true
    } else {
      e.preventDefault()
      if (
        this.validate == false ||
        getChildInputValidity(router.exactRoute!.routeElement)
      ) {
        router.goToRoute(path)
      }
      return false
    }
  }

  render() {
    const { router } = routingState
    const path = router?.resolvePathname(this.path, this.parentUrl)
    this.resolvedPath = path

    const active = router
      ? isValue(
          router.matchPath({
            path,
            exact: this.exact,
            strict: this.strict,
          }),
        )
      : this.isActive

    const classes = {
      [this.activeClass]: active,
      [this.linkClass || '']: true,
    }

    logIf(this.debug, 'n-view-link re-render ' + path)

    let anchorAttributes: Record<string, any> = {
      title: this.el.title,
      role: this.el.getAttribute('aria-role'),
      id: this.el.id,
      tabindex: this.tabIndex,
    }

    return (
      <Host>
        <a
          href={path}
          {...anchorAttributes}
          n-attached-click
          class={classes}
          onClick={this.handleAnchorClick}
        >
          <slot></slot>
        </a>
      </Host>
    )
  }

  disconnectedCallback() {
    this.routeSubscription?.call(this)
  }
}
