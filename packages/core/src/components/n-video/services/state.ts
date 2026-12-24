/* istanbul ignore file */

import {
  createStore,
  ObservableMap,
} from '../../../services/common/store'

class StateModel {
  autoplay!: boolean
}

const store = createStore<StateModel>({
  autoplay: true,
})

const { state, reset, dispose } = store
const onChange: ObservableMap<StateModel>['onChange'] = store.onChange

export {
  store as videoStore,
  state as videoState,
  onChange as onVideoChange,
  reset as videoStateReset,
  dispose as videoStateDispose,
}
