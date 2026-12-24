/* istanbul ignore file */

import {
  createStore,
  ObservableMap,
} from '../../../services/common/store'

class StateModel {
  hasAudioComponent!: boolean
  muted!: boolean
  debug!: boolean
  tracksPlayed!: Array<string>
}

const store = createStore<StateModel>({
  hasAudioComponent: false,
  muted: false,
  debug: false,
  tracksPlayed: [],
})

const { state, dispose, reset } = store
const onChange: ObservableMap<StateModel>['onChange'] = store.onChange

export {
  store as audioStore,
  state as audioState,
  onChange as onAudioStateChange,
  dispose as audioStateDispose,
  reset as audioStateReset,
}
