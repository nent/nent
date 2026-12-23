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

/**
 * Subscribes to changes of a common setting.
 *
 * The store loops over its live list of listeners, so removing one from
 * within a listener makes it skip another. Removed listeners are silenced
 * at once, but only leave the list after the current change is handled.
 */
const onChange: ObservableMap<CommonStateModel>['onChange'] = (
  setting,
  listener,
) => {
  let active = true
  const remove = store.onChange(setting, value => {
    if (active) listener(value)
  })
  return () => {
    if (!active) return
    active = false
    queueMicrotask(remove)
  }
}

export {
  store as commonStore,
  state as commonState,
  onChange as onCommonStateChange,
  reset as commonStateReset,
  dispose as commonStateDispose,
}
