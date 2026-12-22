/* istanbul ignore file */

import { createStore, ObservableMap } from '@stencil/store'

export class CommonStateModel {
  debug!: boolean
  analyticsEnabled!: boolean
  dataEnabled!: boolean
  elementsEnabled!: boolean
  routingEnabled!: boolean
  audioEnabled!: boolean
}

const store = createStore<CommonStateModel>({
  debug: false,
  analyticsEnabled: false,
  dataEnabled: false,
  elementsEnabled: false,
  routingEnabled: false,
  audioEnabled: true,
})

const { state, reset, dispose } = store
const onChange: ObservableMap<CommonStateModel>['onChange'] =
  store.onChange

export {
  store as commonStore,
  state as commonState,
  onChange as onCommonStateChange,
  reset as commonStateReset,
  dispose as commonStateDispose,
}
