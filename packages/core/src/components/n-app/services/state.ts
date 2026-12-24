/* istanbul ignore file */

import {
  createStore,
  ObservableMap,
} from '../../../services/common/store'

class StateModel {
  darkMode!: boolean | null
}

const store = createStore<StateModel>({
  darkMode: null,
})

const { state, reset, dispose } = store
const onChange: ObservableMap<StateModel>['onChange'] = store.onChange

export {
  store as appStore,
  state as appState,
  onChange as onAppChange,
  reset as appStateReset,
  dispose as appStateDispose,
}
