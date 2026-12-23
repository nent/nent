/* istanbul ignore file */

import {
  createStore,
  ObservableMap,
} from '../../../services/common/store'
import { LocationSegments, ROUTE_EVENTS } from './interfaces'
import { RouterService } from './router'

export class RoutingStateModel {
  router!: RouterService | null
  location!: LocationSegments | null
  hasExactRoute: boolean = false
  debug: boolean = false
}

const store = createStore<RoutingStateModel>({
  router: null,
  location: null,
  hasExactRoute: false,
  debug: false,
})

const { state, reset, dispose } = store
const onChange: ObservableMap<RoutingStateModel>['onChange'] =
  store.onChange

const ROUTE_EVENT_SET = new Set<string>(Object.values(ROUTE_EVENTS))
let routerEventUnsub: (() => void) | null = null

onChange('router', router => {
  routerEventUnsub?.()
  routerEventUnsub = null
  if (router) {
    routerEventUnsub = router.eventBus.on('*', (eventName: string) => {
      if (!ROUTE_EVENT_SET.has(eventName)) return
      state.location = router.location
      state.hasExactRoute = router.hasExactRoute()
    })
  }
})

export {
  state as routingState,
  onChange as onRoutingChange,
  reset as routingStateReset,
  dispose as routingStateDispose,
}
