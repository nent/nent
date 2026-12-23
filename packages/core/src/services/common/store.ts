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
    array[index] = array[array.length - 1]
    array.length--
  }
}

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

  const handlers = {
    dispose: [] as DisposeEventHandler[],
    get: [] as GetEventHandler<T>[],
    set: [] as SetEventHandler<T>[],
    reset: [] as ResetEventHandler[],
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
    const getHandlers = handlers.get
    for (let i = 0; i < getHandlers.length; i++) {
      getHandlers[i](propName)
    }
    return backing.get(propName)
  }

  const set = <K extends keyof T>(propName: K, value: T[K]) => {
    const oldValue = backing.get(propName)
    if (shouldUpdate(value, oldValue, propName)) {
      backing.set(propName, value)
      notifyRenderUpdate(propName)
      const setHandlers = handlers.set.slice()
      for (let i = 0; i < setHandlers.length; i++) {
        setHandlers[i](propName, value, oldValue)
      }
    }
  }

  const reset = () => {
    backing = new Map<PropertyKey, any>(
      Object.entries(resolveDefault()),
    )
    notifyRenderReset()
    const resetHandlers = handlers.reset.slice()
    for (let i = 0; i < resetHandlers.length; i++) {
      resetHandlers[i]()
    }
  }

  const dispose = () => {
    if (cleanupTimer) {
      clearTimeout(cleanupTimer)
      cleanupTimer = 0
    }
    elmsToUpdate.clear()
    const disposeHandlers = handlers.dispose.slice()
    for (let i = 0; i < disposeHandlers.length; i++) {
      disposeHandlers[i]()
    }
    reset()
  }

  const on = ((eventName: keyof typeof handlers, callback: any) => {
    handlers[eventName].push(callback)
    return () => {
      removeFromArray(handlers[eventName] as any[], callback)
    }
  }) as OnHandler<T>

  const onChange: OnChangeHandler<T> = (propName, cb) => {
    const unSet = on('set', (key, newValue) => {
      if (key === propName) cb(newValue)
    })
    const unReset = on('reset', () => {
      const snapshot = resolveDefault()
      cb(snapshot[propName])
    })
    return () => {
      unSet()
      unReset()
    }
  }

  const forceUpdate = (key: keyof T) => {
    const val = backing.get(key)
    notifyRenderUpdate(key)
    const setHandlers = handlers.set.slice()
    for (let i = 0; i < setHandlers.length; i++) {
      setHandlers[i](key, val, val)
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
