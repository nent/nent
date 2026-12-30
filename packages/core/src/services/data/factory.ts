import { eventBus } from '../actions'
import { debugIf, EventEmitter, requireValue } from '../common'
import { DATA_EVENTS, IDataProvider } from './interfaces'
import { dataState } from './state'

const disposers: Record<string, () => void> = {}
const CHANGE_INTERVAL = 100
const NEW_PROVIDER_ADDED = 'new-provider-added'
const emitter = new EventEmitter()

/**
 * It adds a data provider to the data state
 * @param {string} name - The name of the provider.
 * @param {IDataProvider} provider - IDataProvider - This is the data provider that we're adding.
 */
export function addDataProvider(
  name: string,
  provider: IDataProvider,
) {
  requireValue(name, 'provider name')
  if (typeof provider.get !== 'function') {
    throw new TypeError(
      `The provider ${name} is missing the get(key) function.`,
    )
  }

  const key = name.toLowerCase()

  // The first change is sent right away. Changes that follow it closely are
  // combined, and the last one is always sent, so nothing shows an old value.
  let timer: ReturnType<typeof setTimeout> | undefined
  let pending: any[] | undefined
  const sendChanges = (args: any[]) => {
    if (timer) {
      pending = args
      return
    }
    timer = setTimeout(() => {
      timer = undefined
      if (pending) {
        const latest = pending
        pending = undefined
        sendChanges(latest)
      }
    }, CHANGE_INTERVAL)
    eventBus.emit(DATA_EVENTS.DataChanged, {
      provider: name,
      data: args,
    })
  }

  disposers[key]?.call(this)

  const dispose = provider.changed?.on('*', (...args: any[]) => {
    sendChanges(args)
  })
  if (dispose) {
    disposers[key] = () => {
      clearTimeout(timer)
      timer = undefined
      pending = undefined
      dispose()
    }
  } else {
    delete disposers[key]
  }

  dataState.providers[key] = provider
  emitter.emit(NEW_PROVIDER_ADDED, key)

  debugIf(
    dataState.debug && key !== 'data',
    `data-provider: ${name} registered`,
  )
}

/**
 * It returns a promise that resolves to the data provider with the given name, or null if the provider
 * is not found
 * @param {string} name - The name of the provider to get.
 * @returns A promise that resolves to an IDataProvider or null.
 */
export async function getDataProvider(
  name: string,
): Promise<IDataProvider | null> {
  requireValue(name, 'provider name')
  const key = name.toLowerCase()

  if (Object.keys(dataState.providers).includes(key))
    return dataState.providers[key]

  return new Promise(resolve => {
    const dispose = emitter.on(
      NEW_PROVIDER_ADDED,
      (registered: string) => {
        if (key === registered) {
          clearTimeout(timeout)
          dispose()
          resolve(dataState.providers[key])
        }
      },
    )

    const timeout = setTimeout(() => {
      dispose()
      resolve(null)
    }, dataState.providerTimeout * 1000)
  })
}

/**
 * `getDataProviders()` returns the `providers` property of the `dataState` object
 * @returns The dataState.providers object
 */
export function getDataProviders() {
  return dataState.providers
}

/**
 * It removes a data provider from the data state, calls the disposer function, and then deletes the
 * disposer function
 * @param {string} name - The name of the data provider.
 */
export function removeDataProvider(name: string) {
  const key = name.toLowerCase()
  delete dataState.providers[key]
  disposers[key]?.call(this)
  delete disposers[key]
}

/**
 * It loops through all the data providers, calls their disposer function, and then deletes them from
 * the dataState object
 */
export function clearDataProviders() {
  Object.keys(dataState.providers).forEach(key => {
    disposers[key]?.call(this)
    delete disposers[key]
    delete dataState.providers[key]
  })
}
