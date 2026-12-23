import { createStore } from './store'

describe('createStore', () => {
  it('tracks state reads/writes and notifies onChange only when values change', () => {
    const store = createStore({ count: 0, label: 'init' })
    const counts: number[] = []
    const unsub = store.onChange('count', val => counts.push(val))

    expect(store.state.count).toBe(0)
    expect('count' in store.state).toBe(true)
    expect(Object.keys(store.state)).toEqual(['count', 'label'])

    store.state.count = 0
    expect(counts).toEqual([])

    store.state.count = 1
    store.set('count', 2)
    expect(store.get('count')).toBe(2)
    expect(counts).toEqual([1, 2])

    store.reset()
    expect(store.state.count).toBe(0)
    expect(counts).toEqual([1, 2, 0])

    unsub()
    store.state.count = 5
    expect(counts).toEqual([1, 2, 0])

    store.dispose()
    expect(store.state.count).toBe(0)
  })

  it('supports factory default state and forceUpdate', () => {
    const store = createStore(() => ({ items: [] as string[] }))
    const seen: number[] = []
    store.onChange('items', list => seen.push(list.length))

    store.state.items.push('a')
    store.forceUpdate('items')
    expect(seen).toEqual([1])

    store.reset()
    expect(store.state.items).toEqual([])
    expect(seen).toEqual([1, 0])
  })
})
