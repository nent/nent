/* istanbul ignore file */

import { createStore, ObservableMap } from '../common/store'

export class StateModel {
  references!: string[]
  cache!: Record<string, string>
}

const store = createStore<StateModel>({
  references: [],
  cache: {},
})

const { state, reset, dispose } = store
const onChange: ObservableMap<StateModel>['onChange'] = store.onChange

export {
  store as contentStore,
  state as contentState,
  onChange as onContentChange,
  reset as contentStateReset,
  dispose as contentStateDispose,
}
