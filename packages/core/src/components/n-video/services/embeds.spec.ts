import {
  createEmbeddedPlayer,
  findPlayerElement,
  VimeoPlayer,
  YouTubePlayer,
} from './embeds'

describe('embeds', () => {
  let sent: any[]
  let listeners: Array<(e: any) => void>
  let win: any

  const createFrame = (src: string): any => ({
    tagName: 'IFRAME',
    id: '',
    src,
    getAttribute: () => src,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    contentWindow: {
      postMessage: (m: any, origin: string) =>
        sent.push([typeof m == 'string' ? JSON.parse(m) : m, origin]),
    },
  })
  const receive = (frame: any, origin: string, data: any) =>
    listeners.forEach(l =>
      l({ origin, source: frame.contentWindow, data }),
    )

  beforeEach(() => {
    sent = []
    listeners = []
    win = {
      addEventListener: (_: string, l: any) => listeners.push(l),
      removeEventListener: (_: string, l: any) => {
        listeners = listeners.filter(x => x !== l)
      },
    }
  })

  it('youtube: enables the api, reports time and sends commands', async () => {
    const origin = 'https://www.youtube.com'
    const frame = createFrame(`${origin}/embed/abc?rel=0`)
    const player = new YouTubePlayer(frame, win)
    expect(frame.src).toBe(`${origin}/embed/abc?rel=0&enablejsapi=1`)

    const events: string[] = []
    ;['loadedmetadata', 'timeupdate', 'play', 'ended'].forEach(e =>
      player.addEventListener(e, () => events.push(e)),
    )
    const info = (i: any) =>
      receive(
        frame,
        origin,
        JSON.stringify({ event: 'infoDelivery', info: i }),
      )
    info({ duration: 60, playerState: 1 })
    info({ currentTime: 5 })
    info({ playerState: 0 })
    expect(events).toEqual([
      'loadedmetadata',
      'play',
      'timeupdate',
      'ended',
    ])
    expect(player.duration).toBe(60)
    expect(player.currentTime).toBe(5)

    await player.play()
    player.pause()
    player.muted = true
    expect(sent.map(([m]) => m.func)).toEqual([
      'playVideo',
      'pauseVideo',
      'mute',
    ])
    expect(sent[0][1]).toBe(origin)
    player.destroy()
    expect(listeners.length).toBe(0)
  })

  it('vimeo: reports time and sends commands', async () => {
    const origin = 'https://player.vimeo.com'
    const frame = createFrame(`${origin}/video/1`)
    const player = new VimeoPlayer(frame, win)
    receive(frame, origin, { event: 'ready' })
    expect(sent.map(([m]) => m.value)).toContain('timeupdate')
    receive(frame, origin, { method: 'getDuration', value: 62 })
    receive(frame, origin, {
      event: 'timeupdate',
      data: { seconds: 3, duration: 62 },
    })
    expect(player.duration).toBe(62)
    expect(player.currentTime).toBe(3)
    expect(player.readyState).toBe(1)

    sent = []
    await player.play()
    player.muted = true
    expect(sent.map(([m]) => m)).toEqual([
      { method: 'play' },
      { method: 'setMuted', value: true },
    ])
    player.destroy()
  })

  it('ignores messages from other origins and frames', () => {
    const origin = 'https://player.vimeo.com'
    const frame = createFrame(`${origin}/video/1`)
    const player = new VimeoPlayer(frame, win)
    const message = { method: 'getDuration', value: 62 }
    receive(frame, 'https://example.com', message)
    receive({ contentWindow: {} }, origin, message)
    expect(player.readyState).toBe(0)
    player.destroy()
  })

  it('only wraps youtube and vimeo iframes', () => {
    expect(
      createEmbeddedPlayer(
        createFrame('https://example.com/embed/1'),
      ),
    ).toBeNull()
    expect(
      createEmbeddedPlayer(
        createFrame(
          'https://example.com/?u=https://www.youtube.com/embed/1',
        ),
      ),
    ).toBeNull()
    expect(
      createEmbeddedPlayer({ tagName: 'VIDEO' } as any),
    ).toBeNull()
  })

  it('finds any kind of player', () => {
    const find = (html: string) => {
      const el = document.createElement('div')
      el.innerHTML = html
      return findPlayerElement(el)?.tagName.toLowerCase()
    }
    expect(find('<x-player><video></video></x-player>')).toBe('video')
    expect(
      find(
        '<p></p><iframe src="https://www.youtube.com/embed/1"></iframe>',
      ),
    ).toBe('iframe')
    expect(find('<p></p><youtube-video></youtube-video>')).toBe(
      'youtube-video',
    )
    expect(find('<p>Nothing</p>')).toBeUndefined()
  })
})
