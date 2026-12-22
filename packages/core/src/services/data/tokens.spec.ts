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

  it('keeps replacement patterns in values intact', async () => {
    await session.set('price', "$& $$5 $1 $` $'")
    const value = await resolveTokens('[{{session:price}}]')
    expect(value).toBe("[$& $$5 $1 $` $']")
  })

  it('does not resolve tokens found inside of values', async () => {
    await session.set('a', '{{session:b}}')
    await session.set('b', 'B')
    const value = await resolveTokens('{{session:a}}|{{session:b}}')
    expect(value).toBe('{{session:b}}|B')
  })

  describe('for html', () => {
    const markup = `<img src=x onerror="alert('1')">`
    const resolveHtml = (html: string) =>
      resolveTokens(html, false, undefined, true)

    beforeEach(async () => {
      await session.set('html', markup)
    })

    it('leaves values as-is by default', async () => {
      expect(await resolveTokens('{{session:html}}')).toBe(markup)
    })

    it('escapes values, but not the template', async () => {
      expect(await resolveHtml('<p>{{session:html}}</p>')).toBe(
        '<p>&lt;img src=x onerror=&quot;alert(&#39;1&#39;)&quot;&gt;</p>',
      )
    })

    it('escapes unicode sequences', async () => {
      await session.set('html', '\\u003cimg\\u003e')
      expect(await resolveHtml('{{session:html}}')).toBe(
        '&#92;u003cimg&#92;u003e',
      )
    })

    it('renders triple-brace values as markup', async () => {
      expect(await resolveHtml('<p>{{{session:html}}}</p>')).toBe(
        `<p>${markup}</p>`,
      )
    })

    it('keeps JSON valid in scripts without closing them', async () => {
      await session.set('list', '["</script><b>"]')
      const html = await resolveHtml(
        '<script type="application/json">{{session:list}}</script>{{session:list}}',
      )
      expect(html).toBe(
        '<script type="application/json">["\\u003c/script>\\u003cb>"]</script>' +
          '[&quot;&lt;/script&gt;&lt;b&gt;&quot;]',
      )
    })

    it('escapes values in the attributes of a script tag', async () => {
      await session.set('src', '" onload="x')
      expect(
        await resolveHtml('<script src="{{session:src}}"></script>'),
      ).toBe('<script src="&quot; onload=&quot;x"></script>')
    })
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
