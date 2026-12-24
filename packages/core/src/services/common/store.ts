import {
  forceUpdate as stencilForceUpdate,
  getRenderingRef,
} from '@stencil/core'

export type SetEventHandler<T> = (
  key: keyof T,
  newValue: any,
  oldValue: any,
) => void
export type GetEventHandler<T> = (key: keyof T) => void
export type ResetEventHandler = () => void
export type DisposeEventHandler = () => void

export interface OnHandler<T> {
  (eventName: 'set', callback: SetEventHandler<T>): () => void
  (eventName: 'get', callback: GetEventHandler<T>): () => void
  (eventName: 'dispose', callback: DisposeEventHandler): () => void
  (eventName: 'reset', callback: ResetEventHandler): () => void
}

export interface OnChangeHandler<T> {
  <K extends keyof T>(
    propName: K,
    cb: (newValue: T[K]) => void,
  ): () => void
}

export interface ObservableMap<T> {
  state: T
  get<K extends keyof T>(propName: K): T[K]
  set<K extends keyof T>(propName: K, value: T[K]): void
  on: OnHandler<T>
  onChange: OnChangeHandler<T>
  dispose(): void
  reset(): void
  forceUpdate(key: keyof T): void
}

const removeFromArray = <Item>(array: Item[], item: Item) => {
  const index = array.indexOf(item)
  if (index >= 0) {
    array.splice(index, 1)
  }
}

const isUnsafeKey = (key: PropertyKey): boolean =>
  key === '__proto__' || key === 'constructor' || key === 'prototype'

interface WeakRefLike<T extends object> {
  deref(): T | undefined
}

const WeakRefCtor = (globalThis as any).WeakRef as
  | (new <T extends object>(target: T) => WeakRefLike<T>)
  | undefined

const createWeakRef = <T extends object>(target: T): WeakRefLike<T> =>
  WeakRefCtor ? new WeakRefCtor(target) : { deref: () => target }

const isConnected = (maybeEl: any) =>
  !('isConnected' in maybeEl) || maybeEl.isConnected

/**
 * Lightweight reactive store compatible with `@stencil/store` that uses named
 * `@stencil/core` imports (`forceUpdate`, `getRenderingRef`) so Rollup can
 * fully tree-shake unused Stencil runtime features.
 */
export function createStore<T extends object>(
  defaultState: T | (() => T),
  shouldUpdate: (newV: any, oldV: any, prop: keyof T) => boolean = (
    a,
    b,
  ) => a !== b,
): ObservableMap<T> {
  const resolveDefault = (): T =>
    typeof defaultState === 'function'
      ? (defaultState as () => T)()
      : { ...defaultState }

  let backing = new Map<PropertyKey, any>(
    Object.entries(resolveDefault()),
  )

  const disposeListeners: DisposeEventHandler[] = []
  const getListeners: GetEventHandler<T>[] = []
  const setListeners: SetEventHandler<T>[] = []
  const resetListeners: ResetEventHandler[] = []

  const getListenerList = (
    eventName: 'dispose' | 'get' | 'set' | 'reset',
  ): Array<(...args: any[]) => void> | null => {
    switch (eventName) {
      case 'dispose':
        return disposeListeners
      case 'get':
        return getListeners
      case 'set':
        return setListeners
      case 'reset':
        return resetListeners
      default:
        return null
    }
  }

  const refsByElement = new WeakMap<object, WeakRefLike<object>>()
  const elmsToUpdate = new Map<PropertyKey, Set<WeakRefLike<object>>>()
  let cleanupTimer: ReturnType<typeof setTimeout> | 0 = 0

  const scheduleCleanup = () => {
    if (cleanupTimer) clearTimeout(cleanupTimer)
    cleanupTimer = setTimeout(() => {
      cleanupTimer = 0
      elmsToUpdate.forEach((refs, key) => {
        const next = new Set<WeakRefLike<object>>()
        refs.forEach(ref => {
          const elm = ref.deref()
          if (elm && isConnected(elm)) next.add(ref)
        })
        if (next.size > 0) elmsToUpdate.set(key, next)
        else elmsToUpdate.delete(key)
      })
      if (
        typeof (cleanupTimer as any)?.unref === 'function' &&
        cleanupTimer
      ) {
        ;(cleanupTimer as any).unref()
      }
    }, 2000)
    if (typeof (cleanupTimer as any)?.unref === 'function') {
      ;(cleanupTimer as any).unref()
    }
  }

  const trackRenderAccess = (propName: PropertyKey) => {
    if (typeof getRenderingRef !== 'function') return
    const elm = getRenderingRef()
    if (!elm) return
    let ref = refsByElement.get(elm)
    if (!ref) {
      ref = createWeakRef(elm)
      refsByElement.set(elm, ref)
    }
    let refs = elmsToUpdate.get(propName)
    if (!refs) {
      refs = new Set()
      elmsToUpdate.set(propName, refs)
    }
    refs.add(ref)
  }

  const notifyRenderUpdate = (propName: PropertyKey) => {
    if (typeof stencilForceUpdate !== 'function') return
    const refs = elmsToUpdate.get(propName)
    if (refs && refs.size > 0) {
      const next = new Set<WeakRefLike<object>>()
      refs.forEach(ref => {
        const elm = ref.deref()
        if (elm && isConnected(elm)) {
          stencilForceUpdate(elm)
          next.add(ref)
        }
      })
      if (next.size > 0) elmsToUpdate.set(propName, next)
      else elmsToUpdate.delete(propName)
      scheduleCleanup()
    }
  }

  const notifyRenderReset = () => {
    if (typeof stencilForceUpdate !== 'function') return
    elmsToUpdate.forEach(refs => {
      refs.forEach(ref => {
        const elm = ref.deref()
        if (elm && isConnected(elm)) stencilForceUpdate(elm)
      })
    })
  }

  const get = <K extends keyof T>(propName: K): T[K] => {
    trackRenderAccess(propName)
    for (let i = 0; i < getListeners.length; i++) {
      getListeners[i](propName)
    }
    return backing.get(propName)
  }

  const set = <K extends keyof T>(propName: K, value: T[K]) => {
    if (isUnsafeKey(propName)) return
    const oldValue = backing.get(propName)
    if (shouldUpdate(value, oldValue, propName)) {
      backing.set(propName, value)
      notifyRenderUpdate(propName)
      const listeners = setListeners.slice()
      for (let i = 0; i < listeners.length; i++) {
        listeners[i](propName, value, oldValue)
      }
    }
  }

  const reset = () => {
    backing = new Map<PropertyKey, any>(
      Object.entries(resolveDefault()),
    )
    notifyRenderReset()
    const listeners = resetListeners.slice()
    for (let i = 0; i < listeners.length; i++) {
      listeners[i]()
    }
  }

  const dispose = () => {
    if (cleanupTimer) {
      clearTimeout(cleanupTimer)
      cleanupTimer = 0
    }
    elmsToUpdate.clear()
    const listeners = disposeListeners.slice()
    for (let i = 0; i < listeners.length; i++) {
      listeners[i]()
    }
    reset()
  }

  const on = ((
    eventName: 'dispose' | 'get' | 'set' | 'reset',
    callback: (...args: any[]) => void,
  ) => {
    const list = getListenerList(eventName)
    if (!list) return () => {}
    list.push(callback)
    return () => {
      removeFromArray(list, callback)
    }
  }) as OnHandler<T>

  const onChange: OnChangeHandler<T> = (propName, cb) => {
    const unSet = on('set', (key, newValue) => {
      if (key === propName) cb(newValue)
    })
    const unReset = on('reset', () => {
      cb(backing.get(propName))
    })
    return () => {
      unSet()
      unReset()
    }
  }

  const forceUpdate = (key: keyof T) => {
    const val = backing.get(key)
    notifyRenderUpdate(key)
    const listeners = setListeners.slice()
    for (let i = 0; i < listeners.length; i++) {
      listeners[i](key, val, val)
    }
  }

  const state = new Proxy(resolveDefault(), {
    get(_, propName) {
      return get(propName as keyof T)
    },
    ownKeys() {
      return Array.from(backing.keys()) as Array<string | symbol>
    },
    getOwnPropertyDescriptor() {
      return {
        enumerable: true,
        configurable: true,
      }
    },
    has(_, propName) {
      return backing.has(propName)
    },
    set(_, propName, value) {
      set(propName as keyof T, value)
      return true
    },
  })

  return {
    state,
    get,
    set,
    on,
    onChange,
    dispose,
    reset,
    forceUpdate,
  }
}
