jest.mock('@stencil/core', () => ({
  ...jest.requireActual('@stencil/core'),
  forceUpdate: jest.fn(),
}))

import { forceUpdate } from '@stencil/core'
import { EventEmitter } from './emitter'
import {
  commonState,
  commonStateDispose,
  onCommonStateChange,
} from './state'
import { CommonStateSubscriber } from './state-subscriber'

describe('CommonStateSubscriber', () => {
  const component = {}
  const update = forceUpdate as jest.Mock
  let events: EventEmitter

  const subscribe = (
    setting: 'dataEnabled' | 'routingEnabled' = 'dataEnabled',
  ) =>
    new CommonStateSubscriber(component, setting, 'changed', events)

  beforeEach(() => {
    events = new EventEmitter()
    update.mockClear()
  })

  afterEach(() => {
    commonStateDispose()
  })

  it('only updates for events when already enabled', () => {
    commonState.dataEnabled = true
    const subject = subscribe()
    subject.renderStarted()
    subject.renderFinished()
    expect(update).not.toHaveBeenCalled()

    events.emit('changed')
    expect(update).toHaveBeenCalledTimes(1)
    subject.destroy()
  })

  it('updates once when data is enabled while idle', () => {
    const subject = subscribe()
    commonState.dataEnabled = true
    expect(update).toHaveBeenCalledTimes(1)
    expect(update).toHaveBeenCalledWith(component)

    // the requested render
    expect(subject.renderStarted()).toBe(true)
    subject.renderFinished()
    expect(update).toHaveBeenCalledTimes(1)
    expect(subject.renderStarted()).toBe(false)
    subject.destroy()
  })

  it('repeats the update once when data is enabled during a render', () => {
    const subject = subscribe()
    subject.renderStarted()
    commonState.dataEnabled = true
    update.mockClear() // Stencil ignores this one

    subject.renderFinished()
    expect(update).toHaveBeenCalledTimes(1)

    subject.renderStarted()
    subject.renderFinished()
    expect(update).toHaveBeenCalledTimes(1)
    subject.destroy()
  })

  it('waits for the first event when routing is enabled', () => {
    const subject = subscribe('routingEnabled')
    commonState.routingEnabled = true
    subject.renderFinished()
    expect(update).not.toHaveBeenCalled()

    events.emit('changed')
    expect(update).toHaveBeenCalledTimes(1)
    subject.destroy()
  })

  it('stops listening to events when disabled', () => {
    const subject = subscribe()
    commonState.dataEnabled = true
    update.mockClear()
    events.emit('changed')
    expect(update).toHaveBeenCalledTimes(1)

    commonState.dataEnabled = false
    update.mockClear()

    events.emit('changed')
    subject.renderFinished()
    expect(update).not.toHaveBeenCalled()
    subject.destroy()
  })

  it('does nothing after it is destroyed', () => {
    const before = subscribe()
    before.destroy()
    commonState.dataEnabled = true
    expect(update).not.toHaveBeenCalled()
    commonState.dataEnabled = false

    const during = subscribe()
    during.renderStarted()
    commonState.dataEnabled = true
    during.destroy()
    update.mockClear()
    during.renderFinished()
    events.emit('changed')
    expect(update).not.toHaveBeenCalled()
    expect(events.events['changed']).toHaveLength(0)
  })

  it('is notified when an earlier listener removes itself', () => {
    // The router does this
    const remove = onCommonStateChange('dataEnabled', () => remove())
    const first = subscribe()
    const second = subscribe()

    commonState.dataEnabled = true

    expect(update).toHaveBeenCalledTimes(2)
    first.destroy()
    second.destroy()
  })

  it('does not notify a listener removed by an earlier one', () => {
    const listener = jest.fn()
    const remove = onCommonStateChange('dataEnabled', () => {
      remove()
      removeListener()
    })
    const removeListener = onCommonStateChange('dataEnabled', listener)

    commonState.dataEnabled = true

    expect(listener).not.toHaveBeenCalled()
  })

  it('repeats an update for events during a render, once', () => {
    commonState.dataEnabled = true
    const subject = subscribe()
    subject.renderStarted()
    events.emit('changed')
    events.emit('changed')
    update.mockClear() // Stencil ignores these

    subject.renderFinished()
    expect(update).toHaveBeenCalledTimes(1)

    // only enabling data makes earlier content outdated
    expect(subject.renderStarted()).toBe(false)
    subject.renderFinished()
    expect(update).toHaveBeenCalledTimes(1)
    subject.destroy()
  })

  it('only updates for the setting without an event', () => {
    const subject = new CommonStateSubscriber(
      component,
      'dataEnabled',
      undefined,
      events,
    )
    commonState.dataEnabled = true
    expect(update).toHaveBeenCalledTimes(1)
    expect(Object.keys(events.events)).toHaveLength(0)
    subject.destroy()
  })
})
