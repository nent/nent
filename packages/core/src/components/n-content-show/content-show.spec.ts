jest.mock('../../services/common/logging')
jest.mock('../../services/data/evaluate.worker')

import { newSpecPage } from '@stencil/core/testing'
import { eventBus } from '../../services/actions'
import {
  commonState,
  commonStateDispose,
} from '../../services/common/state'
import {
  addDataProvider,
  removeDataProvider,
} from '../../services/data/factory'
import { DATA_EVENTS } from '../../services/data/interfaces'
import { InMemoryProvider } from '../../services/data/providers/memory'
import { ROUTE_EVENTS } from '../n-views/services/interfaces'
import { Data } from '../n-data/data'
import { ViewRouter } from '../n-views/views'
import { ContentShow } from './content-show'

describe('n-content-show', () => {
  let session: InMemoryProvider

  beforeEach(() => {
    commonState.dataEnabled = true
    session = new InMemoryProvider()
    addDataProvider('session', session)
  })

  afterEach(() => {
    commonStateDispose()
    eventBus.removeAllListeners()
    jest.resetAllMocks()
  })

  it('renders hidden by default', async () => {
    const page = await newSpecPage({
      components: [ContentShow],
      html: `<n-content-show when="false"><p>Hide Me</p></n-content-show>`,
    })

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-show when="false" hidden="">
        <p>
          Hide Me
        </p>
      </n-content-show>
    `)

    const subject = page.body.querySelector('n-content-show')
    subject?.remove()
  })

  it('renders', async () => {
    const page = await newSpecPage({
      components: [ContentShow],
      html: `<n-content-show when="true"><p>Show Me</p></n-content-show>`,
      supportsShadowDom: false,
    })

    eventBus.emit(ROUTE_EVENTS.RouteChanged, {})
    expect(page.root).toEqualHtml(`
      <n-content-show when="true">
        <p>
          Show Me
        </p>
      </n-content-show>
    `)

    const subject = page.body.querySelector('n-content-show')
    subject?.remove()
  })

  it('renders & changes live', async () => {
    const page = await newSpecPage({
      components: [ContentShow],
      html: `<n-content-show when="{{session:show}}"><p>Show Me</p></n-content-show>`,
      supportsShadowDom: false,
    })
    expect(page.root).toEqualHtml(`
      <n-content-show when="{{session:show}}" hidden="">
        <p>
          Show Me
        </p>
      </n-content-show>
    `)

    await session.set('show', 'true')
    eventBus.emit(DATA_EVENTS.DataChanged, {})

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-show when="{{session:show}}">
        <p>
          Show Me
        </p>
      </n-content-show>
    `)

    const subject = page.body.querySelector('n-content-show')
    subject?.remove()
  })

  it('evaluates when data is enabled after it has rendered', async () => {
    commonState.dataEnabled = false
    const page = await newSpecPage({
      components: [ContentShow],
      html: `<n-content-show when="5 > 3"><p>Show Me</p></n-content-show>`,
    })
    expect(page.root).toHaveAttribute('hidden')

    commonState.dataEnabled = true
    await page.waitForChanges()

    expect(page.root).not.toHaveAttribute('hidden')
    page.root?.remove()
  })

  it('evaluates when data is enabled during its first render', async () => {
    commonState.dataEnabled = false
    // n-data loads between the first evaluation & render of n-content-show
    const page = await newSpecPage({
      components: [ContentShow, Data],
      html: `<n-content-show when="5 > 3"><p>Show Me</p></n-content-show><n-data></n-data>`,
    })
    await page.waitForChanges()

    const subject = page.body.querySelector('n-content-show')!
    expect(subject).not.toHaveAttribute('hidden')
    subject.remove()
    page.body.querySelector('n-data')?.remove()
  })

  it('stays hidden when data is enabled late and the predicate is false', async () => {
    commonState.dataEnabled = false
    const page = await newSpecPage({
      components: [ContentShow],
      html: `<n-content-show when="3 > 5"><p>Hide Me</p></n-content-show>`,
    })

    commonState.dataEnabled = true
    await page.waitForChanges()

    expect(page.root).toHaveAttribute('hidden')
    page.root?.remove()
  })

  it('evaluates when data is enabled late on a page with routing', async () => {
    commonState.dataEnabled = false
    const page = await newSpecPage({
      components: [ContentShow, ViewRouter],
      html: `<n-views></n-views><n-content-show when="5 > 3"><p>Show Me</p></n-content-show>`,
    })
    await page.waitForChanges()

    commonState.dataEnabled = true
    await page.waitForChanges()

    const subject = page.body.querySelector('n-content-show')!
    expect(subject).not.toHaveAttribute('hidden')
    subject.remove()
    page.body.querySelector('n-views')?.remove()
  })

  it.each([DATA_EVENTS.DataChanged, ROUTE_EVENTS.RouteChanged])(
    'evaluates again for %s during a render',
    async event => {
      // the provider answers slowly, with the value it had when asked
      let value = 'false'
      let release!: () => void
      const get = jest.fn().mockImplementation(() => {
        const current = value
        return get.mock.calls.length > 1
          ? Promise.resolve(current)
          : new Promise(resolve => (release = () => resolve(current)))
      })
      addDataProvider('slow', { get } as any)
      commonState.routingEnabled = true

      const page = await newSpecPage({ components: [ContentShow] })
      const subject = page.doc.createElement('n-content-show')
      subject.setAttribute('when', "{{slow:show}} == 'true'")
      page.body.append(subject)
      const firstRender = page.waitForChanges()
      for (let i = 0; i < 50 && !release; i++)
        await new Promise(resolve => setTimeout(resolve, 2))

      value = 'true'
      eventBus.emit(event, {})
      release()
      await firstRender
      for (let i = 0; i < 5; i++) {
        await page.waitForChanges()
        await new Promise(resolve => setTimeout(resolve, 2))
      }

      expect(subject).not.toHaveAttribute('hidden')
      expect(get).toHaveBeenCalledTimes(2)
      subject.remove()
      removeDataProvider('slow')
    },
  )
})
