/* istanbul ignore file */

import { IEventEmitter, IEvents, Listener } from './interfaces'

export class EventEmitter implements IEventEmitter {
  readonly events: IEvents = {}
  private wildcardEvents: string[] = []

  private recalcWildcardEvents() {
    const newWildCardEvents = []
    for (const i in this.events) {
      if (
        i.endsWith('*') &&
        this.events[i] &&
        this.events[i].length > 0
      ) {
        newWildCardEvents.push(i)
      }
    }

    this.wildcardEvents = newWildCardEvents
  }

  public on(event: string, listener: Listener): () => void {
    if (typeof this.events[event] !== 'object') {
      this.events[event] = []
    }

    this.events[event].push(listener)
    if (event.endsWith('*')) {
      this.recalcWildcardEvents()
    }
    return () => {
      this.removeListener(event, listener)
    }
  }

  public removeListener(event: string, listener: Listener): void {
    if (typeof this.events[event] !== 'object') {
      return
    }

    const idx: number = this.events[event].indexOf(listener)
    if (idx > -1) {
      this.events[event].splice(idx, 1)
      if (event.endsWith('*')) {
        this.recalcWildcardEvents()
      }
    }
  }

  public removeAllListeners(): void {
    Object.keys(this.events).forEach((event: string) =>
      this.events[event].splice(0, this.events[event].length),
    )
    this.wildcardEvents = []
  }

  public emit(event: string, ...args: any[]): void {
    const direct = this.events[event]
    if (direct && direct.length > 0) {
      const snapshot = direct.slice()
      for (let i = 0; i < snapshot.length; i++) {
        snapshot[i].apply(this, args)
      }
    }

    if (
      this.wildcardEvents.length > 0 &&
      event !== '*' &&
      !event.endsWith('*')
    ) {
      if (this.events['*'] && this.events['*'].length > 0) {
        this.emit('*', event, ...args)
      }

      for (let i = 0; i < this.wildcardEvents.length; i++) {
        const rawWcEvent = this.wildcardEvents[i]
        if (rawWcEvent === '*') {
          continue
        }
        const prefix = rawWcEvent.slice(0, -1)
        if (event.startsWith(prefix)) {
          this.emit(rawWcEvent, event, ...args)
        }
      }
    }
  }

  public once(event: string, listener: Listener): () => void {
    const remove: () => void = this.on(event, (...args: any[]) => {
      remove()
      listener.apply(this, args)
    })

    return remove
  }

  destroy(): void {
    this.removeAllListeners()
  }
}
