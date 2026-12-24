/* istanbul ignore file */

import {
  createStore,
  ObservableMap,
} from '../../../services/common/store'

class StateModel {
  storageProvider!: string
  storedVisits!: string[]
  sessionVisits!: string[]
}

const store = createStore<StateModel>({
  storageProvider: 'storage',
  storedVisits: [],
  sessionVisits: [],
})

const { state, reset, dispose } = store
const onChange: ObservableMap<StateModel>['onChange'] = store.onChange

export {
  store as navigationStore,
  state as navigationState,
  onChange as onNavigationChange,
  reset as navigationStateReset,
  dispose as navigationStateDispose,
}
