/**
 * The part of the media element API that `<n-video>` uses. Native `<video>`
 * elements and most player elements have it already.
 */
export interface MediaPlayer {
  currentTime: number
  readonly duration: number
  readonly readyState: number
  muted: boolean
  play(): any
  pause(): any
  addEventListener(type: string, listener: any): void
  removeEventListener(type: string, listener: any): void
}

const HANDSHAKE_INTERVAL = 250
const HANDSHAKE_ATTEMPTS = 120

/* It gives a player in another site's iframe the API of a media element, using
the messages that the player supports. No scripts are loaded. */
export abstract class EmbeddedPlayer implements MediaPlayer {
  public duration = NaN
  public readyState = 0
  protected time = 0
  protected isMuted = false
  private connected = false
  private timer?: ReturnType<typeof setInterval>
  private readonly origin: string
  private readonly listeners = new Map<string, Set<() => void>>()

  constructor(
    protected iframe: HTMLIFrameElement,
    private win: Window = window,
  ) {
    this.origin = new URL(iframe.src).origin
    this.win.addEventListener('message', this.onMessage)
    iframe.addEventListener('load', this.connect)
    this.connect()
  }

  abstract play(): Promise<void>
  abstract pause(): void
  protected abstract seek(seconds: number): void
  protected abstract setMuted(muted: boolean): void
  protected abstract handshake(): void
  protected abstract received(message: any): void
  protected subscribe() {}

  get currentTime() {
    return this.time
  }

  set currentTime(seconds: number) {
    this.time = seconds
    this.seek(seconds)
  }

  get muted() {
    return this.isMuted
  }

  set muted(muted: boolean) {
    this.isMuted = Boolean(muted)
    this.setMuted(this.isMuted)
  }

  addEventListener(type: string, listener: () => void) {
    const listeners = this.listeners.get(type) || new Set()
    this.listeners.set(type, listeners.add(listener))
  }

  removeEventListener(type: string, listener: () => void) {
    this.listeners.get(type)?.delete(listener)
  }

  destroy() {
    clearInterval(this.timer)
    this.win.removeEventListener('message', this.onMessage)
    this.iframe.removeEventListener('load', this.connect)
  }

  protected send(message: any) {
    this.iframe.contentWindow?.postMessage(message, this.origin)
  }

  protected emit(type: string) {
    this.listeners.get(type)?.forEach(listener => listener())
  }

  protected updateTime(seconds: number) {
    this.time = seconds
    this.emit('timeupdate')
  }

  protected updateDuration(seconds: number) {
    if (!(seconds > 0) || seconds === this.duration) return
    this.duration = seconds
    this.emit('durationchange')
    if (this.readyState === 0) {
      this.readyState = 1
      this.emit('loadedmetadata')
    }
  }

  // The player can't be reached until it is loaded, so ask until it answers
  private connect = () => {
    this.connected = false
    clearInterval(this.timer)
    let attempts = 0
    this.timer = setInterval(() => {
      if (++attempts > HANDSHAKE_ATTEMPTS) clearInterval(this.timer)
      else this.handshake()
    }, HANDSHAKE_INTERVAL)
  }

  private onMessage = (event: MessageEvent) => {
    if (
      event.origin !== this.origin ||
      event.source !== this.iframe.contentWindow
    )
      return

    let message = event.data
    if (typeof message == 'string') {
      try {
        message = JSON.parse(message)
      } catch {
        return
      }
    }
    if (!message) return

    if (!this.connected) {
      this.connected = true
      clearInterval(this.timer)
      this.subscribe()
    }
    this.received(message)
  }
}

export class YouTubePlayer extends EmbeddedPlayer {
  private state = -1

  constructor(iframe: HTMLIFrameElement, win?: Window) {
    // YouTube only answers when this is set
    const url = new URL(iframe.src)
    if (url.searchParams.get('enablejsapi') !== '1') {
      url.searchParams.set('enablejsapi', '1')
      iframe.src = url.toString()
    }
    super(iframe, win)
  }

  async play() {
    this.command('playVideo')
  }

  pause() {
    this.command('pauseVideo')
  }

  protected seek(seconds: number) {
    this.command('seekTo', seconds, true)
  }

  protected setMuted(muted: boolean) {
    this.command(muted ? 'mute' : 'unMute')
  }

  protected handshake() {
    this.send(
      JSON.stringify({
        event: 'listening',
        id: this.iframe.id || 'n-video',
        channel: 'widget',
      }),
    )
  }

  protected received({ info }: any) {
    if (!info || typeof info != 'object') return
    if (typeof info.muted == 'boolean') this.isMuted = info.muted
    this.updateDuration(info.duration)
    if (typeof info.currentTime == 'number')
      this.updateTime(info.currentTime)
    if (
      typeof info.playerState == 'number' &&
      info.playerState !== this.state
    ) {
      this.state = info.playerState
      if (this.state === 0) this.emit('ended')
      if (this.state === 1) this.emit('play')
      if (this.state === 2) this.emit('pause')
    }
  }

  private command(func: string, ...args: any[]) {
    this.send(JSON.stringify({ event: 'command', func, args }))
  }
}

export class VimeoPlayer extends EmbeddedPlayer {
  async play() {
    this.send({ method: 'play' })
  }

  pause() {
    this.send({ method: 'pause' })
  }

  protected seek(seconds: number) {
    this.send({ method: 'setCurrentTime', value: seconds })
  }

  protected setMuted(muted: boolean) {
    this.send({ method: 'setMuted', value: muted })
  }

  protected handshake() {
    this.send({ method: 'getDuration' })
  }

  protected subscribe() {
    ;['play', 'pause', 'ended', 'timeupdate'].forEach(value =>
      this.send({ method: 'addEventListener', value }),
    )
    this.handshake()
  }

  protected received({ event, method, value, data }: any) {
    if (method === 'getDuration') this.updateDuration(value)
    if (event === 'ready') this.handshake()
    if (event === 'timeupdate' && data) {
      this.updateDuration(data.duration)
      this.updateTime(data.seconds)
    }
    if (event === 'play' || event === 'pause' || event === 'ended')
      this.emit(event)
  }
}

const YOUTUBE_RE =
  /^https:\/\/(www\.)?youtube(-nocookie)?\.com\/embed\//i
const VIMEO_RE = /^https:\/\/player\.vimeo\.com\/video\//i

/**
 * It creates a player for a YouTube or Vimeo iframe
 * @param element The element to check
 * @returns The player, or null when the element isn't a supported iframe
 */
export function createEmbeddedPlayer(
  element: Element,
): EmbeddedPlayer | null {
  if (element.tagName.toLowerCase() !== 'iframe') return null
  const iframe = element as HTMLIFrameElement
  const src = iframe.getAttribute('src') || ''
  const url = src.startsWith('//') ? `https:${src}` : src
  if (!YOUTUBE_RE.test(url) && !VIMEO_RE.test(url)) return null
  if (url !== src) iframe.src = url
  return YOUTUBE_RE.test(url)
    ? new YouTubePlayer(iframe)
    : new VimeoPlayer(iframe)
}

/**
 * It finds the player inside an element: a native video, a YouTube or Vimeo
 * iframe, or any other element that can play.
 * @param parent The element that contains the player
 */
export function findPlayerElement(parent: Element): Element | null {
  const video = parent.querySelector('video')
  if (video) return video

  const elements = Array.from(parent.querySelectorAll('*'))
  return (
    elements.find(
      e =>
        e.tagName.toLowerCase() === 'iframe' &&
        /youtube(-nocookie)?\.com\/embed\/|player\.vimeo\.com\/video\//i.test(
          e.getAttribute('src') || '',
        ),
    ) ||
    elements.find(e => typeof (e as any).play == 'function') ||
    // A player element that isn't defined yet
    Array.from(parent.children).find(
      e =>
        e.tagName.includes('-') &&
        !e.tagName.toLowerCase().startsWith('n-'),
    ) ||
    null
  )
}
