jest.mock('../../services/common/logging')
jest.mock('../../services/data/evaluate.worker')

import { newSpecPage } from '@stencil/core/testing'
import { eventBus } from '../../services/actions'
import {
  commonState,
  commonStateDispose,
} from '../../services/common/state'
import { addDataProvider } from '../../services/data/factory'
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
})
