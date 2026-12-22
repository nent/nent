import { Component, Element, h, Prop, State } from '@stencil/core'
import { eventBus } from '../../services/actions'
import { Route } from '../n-view/services/route'
import {
  MatchResults,
  ROUTE_EVENTS,
} from '../n-views/services/interfaces'
import {
  onRoutingChange,
  routingState,
} from '../n-views/services/state'

interface RouteLinkItem {
  route?: Route
  path?: string
  title?: string
  children?: RouteLinkItem[]
}

/**
 * Displays a list of navigation links for routes related to the current route.
 *
 * Supported modes:
 * - **siblings**: All routes at the same hierarchy level (navigation menus).
 * - **parents**: All ancestor routes (breadcrumbs).
 * - **children**: All direct child routes within the current hierarchy (sub-menus).
 * - **tree**: Full hierarchical navigation tree of all registered routes and nested child routes.
 *
 * @system routing
 */
@Component({
  tag: 'n-view-link-list',
  shadow: false,
})
export class ViewLinkList {
  @Element() el!: HTMLNViewLinkListElement
  @State() route: Route | null = null
  @State() match: MatchResults | null = null
  @State() treeVersion: number = 0
  private matchSubscription?: () => void
  private treeSubscriptions: Array<() => void> = []
  @State() routes: Array<RouteLinkItem> = []

  /**
   * The display mode for which routes to display:
   * `'parents'` (breadcrumbs), `'siblings'`, `'children'`, or `'tree'` (full nested hierarchy).
   */
  @Prop() mode: 'children' | 'parents' | 'siblings' | 'tree' =
    'parents'

  /**
   * The active-class to use with the n-view-link elements.
   */
  @Prop() activeClass?: string = 'active'

  /**
   * The class to add to the anchor tag.
   */
  @Prop() linkClass?: string = ''

  /**
   * The list-class to use with the UL tag
   */
  @Prop() listClass?: string = ''

  /**
   * The list-item-class to use with the li tag
   */
  @Prop() itemClass?: string = ''

  /**
   * Specify if the '/' route should
   * be skipped in the list.
   */
  @Prop() excludeRoot: boolean = false

  private get parentView() {
    return this.el.closest('n-view')
  }

  private get parentViewPrompt() {
    return this.el.closest('n-view-prompt')
  }

  componentWillLoad() {
    if (routingState.router) {
      this.setupRoute()
    } else {
      const dispose = onRoutingChange('router', () => {
        this.setupRoute()
        dispose()
      })
    }
  }

  get inView() {
    return this.parentView != null || this.parentViewPrompt != null
  }

  private setupRoute() {
    if (this.mode !== 'tree') {
      if (this.parentViewPrompt) {
        this.route = this.parentViewPrompt?.route || null
      } else if (this.parentView) {
        this.route = this.parentView?.route || null
      }
    }

    if (this.route == null) this.subscribe()
  }

  private subscribe() {
    this.matchSubscription = eventBus.on(
      ROUTE_EVENTS.RouteMatchedExact,
      ({ route, match }: { route: Route; match: MatchResults }) => {
        this.route = route
        this.match = match
        if (this.mode === 'tree') {
          this.treeVersion++
        } else if (this.inView) {
          this.matchSubscription!.call(this)
        }
      },
    )

    if (this.mode === 'tree') {
      const refreshTree = () => {
        this.treeVersion++
      }
      this.treeSubscriptions = [
        eventBus.on(ROUTE_EVENTS.Initialized, refreshTree),
        eventBus.on(ROUTE_EVENTS.RouteChanged, refreshTree),
        eventBus.on(ROUTE_EVENTS.RouteChangeFinish, refreshTree),
      ]
    }

    this.route = routingState.router?.exactRoute || null
    this.match = routingState.router?.exactRoute?.match || null
    if (this.mode === 'tree') {
      this.treeVersion++
    }
  }

  async componentWillRender() {
    // Two yields are needed to handle the "late router init" case where
    // n-view-link-list appears before n-views in the DOM:
    // 1st yield: lets n-views' dispatch run, which queues n-view's dispatch
    //    via its s-rc render callbacks after its updateComponent executes.
    // 2nd yield: lets n-view's dispatch run, which creates the Route and
    //    synchronously emits RouteMatchedExact, setting this.route.
    await Promise.resolve()
    await Promise.resolve()
    let routes = await this.getRoutes()
    if (this.mode == 'parents' && routes?.length && this.excludeRoot)
      routes.shift()

    this.routes = routes || []
  }

  private sortDomRoutes(routes: Route[]): Route[] {
    return [...routes].sort((a, b) =>
      a.routeElement.compareDocumentPosition(b.routeElement) &
      Node.DOCUMENT_POSITION_FOLLOWING
        ? -1
        : 1,
    )
  }

  private async buildTreeNodes(
    routes: Route[],
  ): Promise<RouteLinkItem[]> {
    const sorted = this.sortDomRoutes(routes).filter(
      route => !route.path.includes(':'),
    )
    const nodes = await Promise.all(
      sorted.map(async route => {
        const path = route.match?.path.toString() || route.path
        const title = (await route.resolvePageTitle()) || route.path
        const children = route.childRoutes.length
          ? await this.buildTreeNodes(route.childRoutes)
          : []
        return {
          route,
          path,
          title,
          children,
        }
      }),
    )
    return nodes
  }

  private async getTreeRoutes(): Promise<RouteLinkItem[]> {
    const allRoutes = routingState.router?.routes || []
    let roots = allRoutes.filter(r => r.parentRoute == null)
    if (this.excludeRoot) {
      roots = roots.filter(r => r.path !== '/')
    }
    return await this.buildTreeNodes(roots)
  }

  private async getRoutes(): Promise<RouteLinkItem[] | undefined> {
    switch (this.mode) {
      case 'parents':
        return await this.route?.getParentRoutes()
      case 'siblings':
        return await this.route?.getSiblingRoutes()
      case 'children':
        return await this.route?.getChildRoutes()
      case 'tree':
        return await this.getTreeRoutes()
    }
  }

  private getUrl(route?: Route) {
    if (!route) return ''
    let url = route.match?.url || route.path
    if (this.match) {
      Object.keys(this.match?.params).forEach(param => {
        url = url.replace(`:${param}`, this.match!.params[param])
      })
    }

    return url
  }

  private renderItems(items: RouteLinkItem[]) {
    return (
      <ul class={this.listClass}>
        {items?.map(r => (
          <li class={this.itemClass}>
            <n-view-link
              path={this.getUrl(r.route)}
              exact={true}
              link-class={this.linkClass}
              active-class={this.activeClass}
            >
              {r.title}
            </n-view-link>
            {r.children && r.children.length > 0
              ? this.renderItems(r.children)
              : null}
          </li>
        ))}
      </ul>
    )
  }

  render() {
    return this.renderItems(this.routes)
  }

  disconnectedCallback() {
    this.matchSubscription?.call(this)
    this.treeSubscriptions.forEach(dispose => dispose())
    this.treeSubscriptions = []
  }
}
