jest.mock('../common/logging')
jest.mock('../data/evaluate.worker')

import { actionBus, eventBus } from '../actions'
import { commonStateDispose } from '../common'
import {
  addDataProvider,
  clearDataProviders,
  getDataProvider,
  removeDataProvider,
} from './factory'
import { DATA_EVENTS } from './interfaces'
import { InMemoryProvider } from './providers/memory'
import { dataStateDispose } from './state'

describe('provider-factory', () => {
  let custom: InMemoryProvider

  beforeEach(() => {
    custom = new InMemoryProvider()
    addDataProvider('custom', custom)
    actionBus.removeAllListeners()
    eventBus.removeAllListeners()
  })

  afterEach(() => {
    dataStateDispose()
    commonStateDispose()
  })

  it('sends the first change right away, and the last of a burst', async () => {
    const seen: string[] = []
    let value = ''
    eventBus.on(DATA_EVENTS.DataChanged, () => seen.push(value))

    for (value of ['1', '2', '3']) custom.changed.emit('changed')
    expect(seen).toEqual(['1'])

    await new Promise(resolve => setTimeout(resolve, 250))
    expect(seen).toEqual(['1', '3'])
  })

  it('getProvider: incorrect name should return null', async () => {
    const provider = await getDataProvider('bad')
    expect(provider).toBe(null)
  })

  it('getProvider: returns custom provider', async () => {
    const provider = await getDataProvider('custom')
    expect(provider).toBe(custom)
  })

  it('removeProvider: removes correctly', async () => {
    removeDataProvider('custom')
    const provider = await getDataProvider('custom')
    expect(provider).toBe(null)
  })

  it('clearDataProviders: removes correctly', async () => {
    clearDataProviders()
    const provider = await getDataProvider('custom')
    expect(provider).toBe(null)
  })

  it('handles mixed-case names consistently across add, get, and remove', async () => {
    const mixed = new InMemoryProvider()
    addDataProvider('MyMixedProvider', mixed)

    expect(await getDataProvider('mymixedprovider')).toBe(mixed)
    expect(await getDataProvider('MYMIXEDPROVIDER')).toBe(mixed)
    expect(await getDataProvider('MyMixedProvider')).toBe(mixed)

    removeDataProvider('MYMIXEDPROVIDER')
    expect(await getDataProvider('MyMixedProvider')).toBe(null)
  })

  it('resolves delayed getDataProvider registration regardless of casing', async () => {
    const delayed = new InMemoryProvider()
    const pending = getDataProvider('DelayedProvider')

    setTimeout(() => {
      addDataProvider('delayedprovider', delayed)
    }, 10)

    const resolved = await pending
    expect(resolved).toBe(delayed)
  })

  it('disposes previous listener when re-registering a provider', () => {
    const first = new InMemoryProvider()
    const second = new InMemoryProvider()

    addDataProvider('ReReg', first)
    expect(first.changed.events['*'].length).toBe(1)

    addDataProvider('rereg', second)
    expect(first.changed.events['*'].length).toBe(0)
    expect(second.changed.events['*'].length).toBe(1)
  })

  it('disposes provider listener on removeDataProvider and clearDataProviders with mixed case', () => {
    const first = new InMemoryProvider()
    const second = new InMemoryProvider()

    addDataProvider('UpperOne', first)
    addDataProvider('UpperTwo', second)

    expect(first.changed.events['*'].length).toBe(1)
    expect(second.changed.events['*'].length).toBe(1)

    removeDataProvider('upperone')
    expect(first.changed.events['*'].length).toBe(0)

    clearDataProviders()
    expect(second.changed.events['*'].length).toBe(0)
  })

  it('throws TypeError if provider does not implement get()', () => {
    expect(() => addDataProvider('invalid', {} as any)).toThrow(
      TypeError,
    )
  })
})
