jest.mock('../common/logging')

import { commonState, commonStateDispose } from '../common/state'
import { addDataProvider } from '../data/factory'
import { InMemoryProvider } from '../data/providers/memory'
import { dataStateDispose } from '../data/state'
import {
  fetchContent,
  fetchJson,
  resolveRemoteContent,
  resolveRemoteContentElement,
  resolveSrc,
} from './remote'

function createMockWindow(fetchImpl: jest.Mock) {
  const createdElements: any[] = []
  const createElement = jest.fn((tagName: string) => {
    const el: any = {
      tagName: tagName.toUpperCase(),
      id: '',
      slot: '',
      innerHTML: '',
    }
    createdElements.push(el)
    return el
  })

  const win = {
    fetch: fetchImpl,
    document: {
      createElement,
    },
  } as unknown as Window

  return { win, createElement, createdElements }
}

describe('remote content service', () => {
  let session: InMemoryProvider

  beforeEach(() => {
    session = new InMemoryProvider()
    commonState.dataEnabled = true
    addDataProvider('session', session)
  })

  afterEach(() => {
    dataStateDispose()
    commonStateDispose()
    jest.restoreAllMocks()
  })

  describe('fetchContent', () => {
    it('returns response text when status is 200 or ok', async () => {
      const fetchMock = jest.fn().mockResolvedValue({
        status: 200,
        ok: true,
        text: jest.fn().mockResolvedValue('<p>Hello</p>'),
      })
      const { win } = createMockWindow(fetchMock)

      const content = await fetchContent(win, '/partial.html', 'cors')

      expect(fetchMock).toHaveBeenCalledWith('/partial.html', {
        mode: 'cors',
      })
      expect(content).toBe('<p>Hello</p>')
    })

    it('returns null when response text is empty', async () => {
      const fetchMock = jest.fn().mockResolvedValue({
        status: 200,
        ok: true,
        text: jest.fn().mockResolvedValue(''),
      })
      const { win } = createMockWindow(fetchMock)

      const content = await fetchContent(
        win,
        '/empty.html',
        'same-origin',
      )

      expect(content).toBeNull()
    })

    it('throws an error when response is not successful', async () => {
      const fetchMock = jest.fn().mockResolvedValue({
        status: 404,
        ok: false,
        statusText: 'Not Found',
      })
      const { win } = createMockWindow(fetchMock)

      await expect(
        fetchContent(win, '/missing.html', 'cors'),
      ).rejects.toThrow(
        'Request to /missing.html was not successful: Not Found',
      )
    })
  })

  describe('fetchJson', () => {
    it('fetches JSON using GET by default', async () => {
      const fetchMock = jest.fn().mockResolvedValue({
        status: 200,
        ok: true,
        json: jest.fn().mockResolvedValue({ hello: 'world' }),
      })
      const { win } = createMockWindow(fetchMock)

      const data = await fetchJson(win, '/data.json', 'cors')

      expect(fetchMock).toHaveBeenCalledWith('/data.json', {
        mode: 'cors',
        method: 'GET',
        body: undefined,
        headers: {
          'content-type': 'application/json',
        },
      })
      expect(data).toEqual({ hello: 'world' })
    })

    it('supports POST requests with a body', async () => {
      const fetchMock = jest.fn().mockResolvedValue({
        status: 201,
        ok: true,
        json: jest.fn().mockResolvedValue({ created: true }),
      })
      const { win } = createMockWindow(fetchMock)

      const data = await fetchJson(
        win,
        '/items',
        'cors',
        'POST',
        '{"name":"item"}',
      )

      expect(fetchMock).toHaveBeenCalledWith('/items', {
        mode: 'cors',
        method: 'POST',
        body: '{"name":"item"}',
        headers: {
          'content-type': 'application/json',
        },
      })
      expect(data).toEqual({ created: true })
    })

    it('throws an error when JSON response fails', async () => {
      const fetchMock = jest.fn().mockResolvedValue({
        status: 500,
        ok: false,
        statusText: 'Server Error',
      })
      const { win } = createMockWindow(fetchMock)

      await expect(
        fetchJson(win, '/fail.json', 'cors'),
      ).rejects.toThrow(
        'Request to /fail.json was not successful: Server Error',
      )
    })
  })

  describe('resolveSrc', () => {
    it('resolves tokens in src when data services are enabled', async () => {
      await session.set('lang', 'en')
      const resolved = await resolveSrc(
        '/content/{{session:lang}}.html',
      )
      expect(resolved).toBe('/content/en.html')
    })

    it('returns src unchanged when data services are disabled or no tokens exist', async () => {
      await session.set('lang', 'en')
      expect(await resolveSrc('/content/static.html')).toBe(
        '/content/static.html',
      )

      commonState.dataEnabled = false
      expect(await resolveSrc('/content/{{session:lang}}.html')).toBe(
        '/content/{{session:lang}}.html',
      )
    })
  })

  describe('resolveRemoteContent', () => {
    it('resolves tokens in both src and content when tokens is true', async () => {
      await session.set('page', 'welcome')
      await session.set('user', 'Ada')

      const fetchMock = jest.fn().mockResolvedValue({
        status: 200,
        ok: true,
        text: jest
          .fn()
          .mockResolvedValue('<p>Hi {{session:user}}</p>'),
      })
      const { win } = createMockWindow(fetchMock)

      const content = await resolveRemoteContent(
        win,
        '/pages/{{session:page}}.html',
        'cors',
        true,
      )

      expect(fetchMock).toHaveBeenCalledWith('/pages/welcome.html', {
        mode: 'cors',
      })
      expect(content).toBe('<p>Hi Ada</p>')
    })

    it('escapes token values in content', async () => {
      await session.set('user', '<img src=x onerror=alert(1)>')
      const { win } = createMockWindow(
        jest.fn().mockResolvedValue({
          status: 200,
          ok: true,
          text: jest
            .fn()
            .mockResolvedValue('<p>Hi {{session:user}}</p>'),
        }),
      )

      const content = await resolveRemoteContent(
        win,
        '/page.html',
        'cors',
        true,
      )

      expect(content).toBe(
        '<p>Hi &lt;img src=x onerror=alert(1)&gt;</p>',
      )
    })

    it('leaves content tokens unresolved when tokens is false', async () => {
      await session.set('user', 'Ada')

      const fetchMock = jest.fn().mockResolvedValue({
        status: 200,
        ok: true,
        text: jest
          .fn()
          .mockResolvedValue('<p>Hi {{session:user}}</p>'),
      })
      const { win } = createMockWindow(fetchMock)

      const content = await resolveRemoteContent(
        win,
        '/pages/welcome.html',
        'cors',
        false,
      )

      expect(content).toBe('<p>Hi {{session:user}}</p>')
    })
  })

  describe('resolveRemoteContentElement', () => {
    it('uses the provided win.document.createElement and applies custom slot', async () => {
      const fetchMock = jest.fn().mockResolvedValue({
        status: 200,
        ok: true,
        text: jest.fn().mockResolvedValue('<span>Loaded</span>'),
      })
      const { win, createElement } = createMockWindow(fetchMock)
      const globalCreateSpy = jest.spyOn(
        window.document,
        'createElement',
      )

      const el = await resolveRemoteContentElement(
        win,
        '/partial.html',
        'cors',
        'rem-1',
        false,
        'custom-slot',
      )

      expect(createElement).toHaveBeenCalledTimes(1)
      expect(createElement).toHaveBeenCalledWith('div')
      expect(globalCreateSpy).not.toHaveBeenCalled()
      expect(el).not.toBeNull()
      expect(el?.id).toBe('rem-1')
      expect(el?.slot).toBe('custom-slot')
      expect(el?.innerHTML).toBe('<span>Loaded</span>')
    })

    it('does not set slot when slot argument is omitted', async () => {
      const fetchMock = jest.fn().mockResolvedValue({
        status: 200,
        ok: true,
        text: jest.fn().mockResolvedValue('<span>No Slot</span>'),
      })
      const { win } = createMockWindow(fetchMock)

      const el = await resolveRemoteContentElement(
        win,
        '/partial.html',
        'cors',
        'rem-2',
        false,
      )

      expect(el).not.toBeNull()
      expect(el?.id).toBe('rem-2')
      expect(el?.slot).toBe('')
      expect(el?.innerHTML).toBe('<span>No Slot</span>')
    })

    it('returns null when fetched content is null or fetch fails', async () => {
      const emptyFetch = jest.fn().mockResolvedValue({
        status: 200,
        ok: true,
        text: jest.fn().mockResolvedValue(''),
      })
      const { win: emptyWin, createElement } =
        createMockWindow(emptyFetch)

      const emptyResult = await resolveRemoteContentElement(
        emptyWin,
        '/empty.html',
        'cors',
        'rem-3',
        false,
        'content',
      )
      expect(emptyResult).toBeNull()
      expect(createElement).not.toHaveBeenCalled()

      const failFetch = jest
        .fn()
        .mockRejectedValue(new Error('Network error'))
      const { win: failWin } = createMockWindow(failFetch)

      const failResult = await resolveRemoteContentElement(
        failWin,
        '/fail.html',
        'cors',
        'rem-4',
        false,
        'content',
      )
      expect(failResult).toBeNull()
    })
  })
})
