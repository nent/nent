/* istanbul ignore file */

import { createStore, ObservableMap } from '../common/store'
import {
  DEFAULT_EXPR_EVAL_VERSION,
  DEFAULT_JSONATA_VERSION,
} from '../common/cdn'
import { IDataProvider } from './interfaces'

class StateModel {
  debug!: boolean
  providers!: Record<string, IDataProvider>
  providerTimeout!: number
  exprEvalVersion!: string
  exprEvalSrc?: string
  jsonataVersion!: string
  jsonataSrc?: string
}

const store = createStore<StateModel>({
  debug: false,
  providers: {},
  providerTimeout: 1,
  exprEvalVersion: DEFAULT_EXPR_EVAL_VERSION,
  exprEvalSrc: undefined,
  jsonataVersion: DEFAULT_JSONATA_VERSION,
  jsonataSrc: undefined,
})

const { state, reset, dispose } = store
const onChange: ObservableMap<StateModel>['onChange'] = store.onChange

export {
  store as dataStore,
  state as dataState,
  onChange as onDataChange,
  reset as dataStateReset,
  dispose as dataStateDispose,
}
