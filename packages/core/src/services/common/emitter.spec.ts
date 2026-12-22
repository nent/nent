import { EventEmitter } from './emitter'

describe('EventEmitter', () => {
  let emitter: EventEmitter

  beforeEach(() => {
    emitter = new EventEmitter()
  })

  afterEach(() => {
    emitter.destroy()
  })

  it('emits to exact listeners with arguments', () => {
    const listener1 = jest.fn()
    const listener2 = jest.fn()

    emitter.on('update', listener1)
    emitter.on('update', listener2)
    emitter.emit('update', 'a', 42)

    expect(listener1).toHaveBeenCalledTimes(1)
    expect(listener1).toHaveBeenCalledWith('a', 42)
    expect(listener2).toHaveBeenCalledTimes(1)
    expect(listener2).toHaveBeenCalledWith('a', 42)
  })

  it('unsubscribes via returned disposer and removeListener', () => {
    const listener1 = jest.fn()
    const listener2 = jest.fn()

    const off1 = emitter.on('change', listener1)
    emitter.on('change', listener2)

    off1()
    emitter.emit('change', 'first')

    expect(listener1).not.toHaveBeenCalled()
    expect(listener2).toHaveBeenCalledTimes(1)
    expect(listener2).toHaveBeenCalledWith('first')

    emitter.removeListener('change', listener2)
    emitter.removeListener('nonexistent', listener2)
    emitter.emit('change', 'second')

    expect(listener2).toHaveBeenCalledTimes(1)
  })

  it('supports once for exact and wildcard events', () => {
    const exactOnce = jest.fn()
    const wcOnce = jest.fn()

    emitter.once('ping', exactOnce)
    emitter.once('user.*', wcOnce)

    emitter.emit('ping', 1)
    emitter.emit('ping', 2)
    emitter.emit('user.login', 'alice')
    emitter.emit('user.logout', 'alice')

    expect(exactOnce).toHaveBeenCalledTimes(1)
    expect(exactOnce).toHaveBeenCalledWith(1)
    expect(wcOnce).toHaveBeenCalledTimes(1)
    expect(wcOnce).toHaveBeenCalledWith('user.login', 'alice')
  })

  it('dispatches global wildcard "*" with event name and args', () => {
    const exact = jest.fn()
    const star = jest.fn()

    emitter.on('data:changed', exact)
    emitter.on('*', star)

    emitter.emit('data:changed', { id: 1 }, 'extra')

    expect(exact).toHaveBeenCalledTimes(1)
    expect(exact).toHaveBeenCalledWith({ id: 1 }, 'extra')
    expect(star).toHaveBeenCalledTimes(1)
    expect(star).toHaveBeenCalledWith(
      'data:changed',
      { id: 1 },
      'extra',
    )
  })

  it('dispatches dotted prefix wildcards ("prefix.*") without matching non-dotted names', () => {
    const dotWildcard = jest.fn()
    emitter.on('user.*', dotWildcard)

    emitter.emit('user.created', { id: 1 })
    emitter.emit('user.profile.updated', { id: 2 })
    emitter.emit('user', { id: 3 })
    emitter.emit('users.created', { id: 4 })
    emitter.emit('userCreated', { id: 5 })
    emitter.emit('other.created', { id: 6 })

    expect(dotWildcard).toHaveBeenCalledTimes(2)
    expect(dotWildcard).toHaveBeenNthCalledWith(1, 'user.created', {
      id: 1,
    })
    expect(dotWildcard).toHaveBeenNthCalledWith(
      2,
      'user.profile.updated',
      { id: 2 },
    )
  })

  it('dispatches plain prefix wildcards ("prefix*")', () => {
    const prefixWildcard = jest.fn()
    emitter.on('audio*', prefixWildcard)

    emitter.emit('audio:play', 'track1')
    emitter.emit('audio.stop', 'track1')
    emitter.emit('audio', 'track1')
    emitter.emit('aud', 'ignored')

    expect(prefixWildcard).toHaveBeenCalledTimes(3)
    expect(prefixWildcard).toHaveBeenNthCalledWith(
      1,
      'audio:play',
      'track1',
    )
    expect(prefixWildcard).toHaveBeenNthCalledWith(
      2,
      'audio.stop',
      'track1',
    )
    expect(prefixWildcard).toHaveBeenNthCalledWith(
      3,
      'audio',
      'track1',
    )
  })

  it('fires exact, global "*", and matching prefix wildcards each once without double-firing or recursion', () => {
    const exact = jest.fn()
    const star = jest.fn()
    const dotWc = jest.fn()
    const plainWc = jest.fn()
    const unrelatedWc = jest.fn()

    emitter.on('nav.route.change', exact)
    emitter.on('*', star)
    emitter.on('nav.*', dotWc)
    emitter.on('nav*', plainWc)
    emitter.on('other.*', unrelatedWc)

    emitter.emit('nav.route.change', '/home', { replace: true })

    expect(exact).toHaveBeenCalledTimes(1)
    expect(exact).toHaveBeenCalledWith('/home', { replace: true })

    expect(star).toHaveBeenCalledTimes(1)
    expect(star).toHaveBeenCalledWith('nav.route.change', '/home', {
      replace: true,
    })

    expect(dotWc).toHaveBeenCalledTimes(1)
    expect(dotWc).toHaveBeenCalledWith('nav.route.change', '/home', {
      replace: true,
    })

    expect(plainWc).toHaveBeenCalledTimes(1)
    expect(plainWc).toHaveBeenCalledWith(
      'nav.route.change',
      '/home',
      { replace: true },
    )

    expect(unrelatedWc).not.toHaveBeenCalled()
  })

  it('does not recurse or trigger global wildcard when emitting wildcard names directly', () => {
    const star = jest.fn()
    const prefix = jest.fn()

    emitter.on('*', star)
    emitter.on('app.*', prefix)

    emitter.emit('*', 'manual', 1)
    expect(star).toHaveBeenCalledTimes(1)
    expect(star).toHaveBeenCalledWith('manual', 1)
    expect(prefix).not.toHaveBeenCalled()

    star.mockClear()
    emitter.emit('app.*', 'app.ready', 2)
    expect(prefix).toHaveBeenCalledTimes(1)
    expect(prefix).toHaveBeenCalledWith('app.ready', 2)
    expect(star).not.toHaveBeenCalled()
  })

  it('stops firing wildcard listeners after removal or removeAllListeners', () => {
    const star = jest.fn()
    const prefix = jest.fn()

    const offPrefix = emitter.on('item.*', prefix)
    emitter.on('*', star)

    offPrefix()
    emitter.emit('item.added', 1)

    expect(prefix).not.toHaveBeenCalled()
    expect(star).toHaveBeenCalledTimes(1)

    emitter.removeAllListeners()
    emitter.emit('item.removed', 2)

    expect(star).toHaveBeenCalledTimes(1)
  })
})
