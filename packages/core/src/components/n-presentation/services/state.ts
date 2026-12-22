/* istanbul ignore file */

import { createStore, ObservableMap } from '@stencil/store'

class StateModel {
  autoNext!: boolean
}

const store = createStore<StateModel>({
  autoNext: true,
})

const { state, reset, dispose } = store
const onChange: ObservableMap<StateModel>['onChange'] = store.onChange

export {
  store as presentationStore,
  state as presentationState,
  onChange as onPresentationChange,
  reset as presentationStateReset,
  dispose as presentationStateDispose,
}
