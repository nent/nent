jest.mock('../common/logging')
jest.mock('./evaluate.worker')

import { commonState, commonStateDispose } from '../common/state'
import { addDataProvider, getDataProviders } from './factory'
import { IDataProvider } from './interfaces'
import { InMemoryProvider } from './providers/memory'
import { dataStateDispose } from './state'
import { hasToken, resolveTokens } from './tokens'

describe('resolveTokens', () => {
  let session: InMemoryProvider
  let storage: InMemoryProvider

  beforeEach(() => {
    session = new InMemoryProvider()
    storage = new InMemoryProvider()
    commonState.dataEnabled = true
    addDataProvider('session', session)
    addDataProvider('storage', storage)
  })

  afterEach(() => {
    dataStateDispose()
    commonStateDispose()
  })

  it('returns null for non-existent value', async () => {
    const value = await resolveTokens('{{session:name}}')
    expect(value).toBe('')
  })

  it('returns null for non-existent values used in expressions', async () => {
    const value = await resolveTokens('{{session:name}}', true)
    expect(value).toBe('null')
  })

  it('returns empty for empty value', async () => {
    await session.set('name', '')
    const value = await resolveTokens('{{session:name}}')
    expect(value).toBe(``)
  })

  it('returns null for empty values in expressions', async () => {
    await session.set('name', '')
    const value = await resolveTokens('{{session:name}}', true)
    expect(value).toBe(`null`)
  })

  it('returns the literal string if no expression is detected', async () => {
    const value = await resolveTokens('my_value')
    expect(value).toBe('my_value')
  })

  it('returns the right value for a good expression', async () => {
    await session.set('name', 'biden')
    const value = await resolveTokens('{{session:name}}')
    expect(value).toBe('biden')
  })

  it('returns the right value for a JSON expression', async () => {
    await session.set('user', '{"name":"Joe"}')
    const value = await resolveTokens('{{session:user.name}}')
    expect(value).toBe('Joe')
  })

  //{ name: 'actions'} in {{data:docsTags}}
  it('returns an array from complex JSON expression', async () => {
    await session.set(
      'store',
      '{"values": [{"name":"tag1"},{"name":"tag2"}]}',
    )
    const value = await resolveTokens('{{session:store.values}}')
    expect(value).toBe('[{"name":"tag1"},{"name":"tag2"}]')
  })

  it('returns the right value for a deep JSON expression', async () => {
    await session.set('user', '{"name": { "first":"Joe"}}')
    const value = await resolveTokens('{{session:user.name.first}}')
    expect(value).toBe('Joe')
  })

  it('returns the right value for a deep JSON array expression', async () => {
    await session.set('users', '[{"name": "Joe"}]')
    const value = await resolveTokens('{{session:users[0].name}}')
    expect(value).toBe('Joe')
  })

  it('replaces multiple expressions in the same string', async () => {
    await session.set('rate', '1')
    await session.set('vintage', '1985')
    const value = await resolveTokens(
      '${{session:rate}} in {{session:vintage}}',
    )
    expect(value).toBe('$1 in 1985')
  })

  it('unknown providers leave tokens in tact', async () => {
    const value = await resolveTokens('{{bad:value}}')
    expect(value).toBe(`{{bad:value}}`)
  })

  it('resolves local data tokens without mutating global providers', async () => {
    const value = await resolveTokens(
      '{{data:name}} ({{DATA:role}}) - {{data:item.city}}',
      false,
      { name: 'Ada', role: 'Engineer', city: 'London' },
    )

    expect(value).toBe('Ada (Engineer) - London')
    expect(getDataProviders().data).toBeUndefined()
  })

  it('resolves concurrent calls with different data items independently', async () => {
    const slowProvider: IDataProvider = {
      get: (key: string) =>
        new Promise(resolve => {
          setTimeout(() => resolve(`slow-${key}`), 20)
        }),
      set: async () => {},
    }
    addDataProvider('slow', slowProvider)

    const itemA = { name: 'Alice', team: 'Alpha' }
    const itemB = { name: 'Bob', team: 'Beta' }

    const [resultA, resultB] = await Promise.all([
      resolveTokens(
        '{{slow:one}} {{data:name}} {{slow:two}} {{data:team}}',
        false,
        itemA,
      ),
      resolveTokens(
        '{{slow:three}} {{data:name}} {{slow:four}} {{data:team}}',
        false,
        itemB,
      ),
    ])

    expect(resultA).toBe('slow-one Alice slow-two Alpha')
    expect(resultB).toBe('slow-three Bob slow-four Beta')
    expect(getDataProviders().data).toBeUndefined()
  })
})

describe('hasTokens', () => {
  it('recognizes regular tokens', () => {
    const results = hasToken('{{audio:isPlaying}}')
    expect(results).toBe(true)
  })

  it('recognizes dot notated tokens', () => {
    const results = hasToken('{{session:some.word}}')
    expect(results).toBe(true)
  })

  it('is stateless across repeated calls', () => {
    expect(hasToken('{{session:a}}')).toBe(true)
    expect(hasToken('{{session:a}}')).toBe(true)
    expect(hasToken('plain text')).toBe(false)
    expect(hasToken('')).toBe(false)
  })
})
