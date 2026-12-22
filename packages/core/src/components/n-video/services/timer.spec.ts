import { newSpecPage } from '@stencil/core/testing'
import {
  TimeDetails,
  TIMER_EVENTS,
} from '../../n-presentation/services/interfaces'
import { VideoTimer } from './timer'

describe('element-timer:', () => {
  let subject: VideoTimer

  beforeEach(() => {})

  it('emits time, calculates currentTime, and ends on time.', async () => {
    const page = await newSpecPage({
      components: [],
      html: `<video></video>`,
    })
    const source = page.root as any

    subject = new VideoTimer(page.root)

    const intervals: TimeDetails[] = []
    let ended = false

    subject.on(TIMER_EVENTS.OnInterval, (time: TimeDetails) => {
      intervals.push(time)
    })

    subject.on(TIMER_EVENTS.OnEnd, () => {
      ended = true
    })

    subject.begin()

    source.currentTime = 1
    source.dispatchEvent(new CustomEvent('timeupdate'))
    await page.waitForChanges()

    expect(subject.currentTime).toBeDefined()
    expect(subject.currentTime.seconds).toBe(1)

    source.currentTime = 2
    source.dispatchEvent(new CustomEvent('timeupdate'))
    await page.waitForChanges()

    expect(subject.currentTime).toBeDefined()
    expect(subject.currentTime.seconds).toBe(2)
    expect(intervals.length).toBe(2)

    source.currentTime = 60
    source.dispatchEvent(new CustomEvent('timeupdate'))
    await page.waitForChanges()

    expect(subject.currentTime.minutes).toBe(1)
    expect(subject.currentTime.elapsedSeconds).toBe(60)

    source.dispatchEvent(new CustomEvent('ended'))

    await page.waitForChanges()

    expect(ended).toBeTruthy()

    subject.destroy()
  })

  it('updates duration on durationchange and removes listeners on destroy', async () => {
    const page = await newSpecPage({
      components: [],
      html: `<video></video>`,
    })
    const source = page.root as any
    source.duration = NaN

    subject = new VideoTimer(page.root)
    expect(subject.durationSeconds).toBe(0)

    source.duration = 15
    source.dispatchEvent(new CustomEvent('durationchange'))
    expect(subject.durationSeconds).toBe(15)

    const intervals: TimeDetails[] = []
    subject.on(TIMER_EVENTS.OnInterval, (time: TimeDetails) => {
      intervals.push(time)
    })

    source.currentTime = 7.5
    source.dispatchEvent(new CustomEvent('timeupdate'))
    expect(intervals.length).toBe(1)
    expect(intervals[0].percentage).toBeCloseTo(0.5, 2)

    subject.destroy()

    source.currentTime = 10
    source.dispatchEvent(new CustomEvent('timeupdate'))
    expect(intervals.length).toBe(1)
  })
})
