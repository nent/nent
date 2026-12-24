jest.mock('../../services/common/logging')
jest.mock('../../services/data/evaluate.worker')

import { newSpecPage } from '@stencil/core/testing'
import { actionBus, eventBus } from '../../services/actions'
import { sleep } from '../../services/common'
import { View } from '../n-view/view'
import {
  routingState,
  routingStateDispose,
} from '../n-views/services/state'
import { ViewRouter } from '../n-views/views'
import { ViewNotFound } from './view-not-found'

describe('n-view-not-found', () => {
  beforeEach(() => {})
  afterEach(async () => {
    actionBus.removeAllListeners()
    eventBus.removeAllListeners()
    routingStateDispose()
  })

  test('renders', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, ViewNotFound],
      html: `<n-views>
        <n-view-not-found>
          <h1>Not Found</h1>
        </n-view-not-found>
       </n-views>`,
      autoApplyChanges: true,
    })

    expect(page.root).toEqualHtml(`
      <n-views>
        <n-view-not-found>
          <mock:shadow-root>
            <slot></slot>
          </mock:shadow-root>
          <h1>Not Found</h1>
        </n-view-not-found>
      </n-views>
    `)

    page.body.querySelector('n-view-not-found')!.remove()
    page.root!.remove()
  })

  test('renders page title', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewNotFound],
      html: `
       <n-views>
        <n-view path="/home"></n-view>
        <n-view-not-found page-title="Lost">
          <h1>Not Found</h1>
        </n-view-not-found>
       </n-views>`,
    })
    await page.waitForChanges()

    await sleep(1000)

    expect(page.win.document.title).toBe('Lost')

    page.body.querySelector('n-view-not-found')!.remove()
    page.root!.remove()
  })

  test('renders page transitions from app', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, ViewNotFound],
      html: `<n-views transition="slide">
        <n-view-not-found>
          <h1>Not Found</h1>
        </n-view-not-found>
       </n-views>`,
    })

    await page.waitForChanges()
    expect(page.root).toEqualHtml(`
      <n-views transition="slide">
        <n-view-not-found class="slide">
          <mock:shadow-root>
            <slot></slot>
          </mock:shadow-root>
          <h1>Not Found</h1>
        </n-view-not-found>
      </n-views>
    `)

    page.body.querySelector('n-view-not-found')!.remove()
    page.root!.remove()
  })

  test('hides when a route is found', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewNotFound],
      html: `<n-views>
        <n-view path='/'>
        </n-view>
        <n-view-not-found>
          <h1>Not Found</h1>
        </n-view-not-found>
       </n-views>`,
    })

    await page.waitForChanges()
    expect(page.root).toEqualHtml(`
      <n-views>
        <n-view class="active exact" path="/">
          <mock:shadow-root>
            <slot></slot>
            <slot name="content"></slot>
          </mock:shadow-root>
        </n-view>
        <n-view-not-found hidden="">
          <mock:shadow-root>
            <slot></slot>
          </mock:shadow-root>
          <h1>Not Found</h1>
        </n-view-not-found>
      </n-views>
    `)
    page.body.querySelector('n-view')!.remove()
    page.body.querySelector('n-view-not-found')!.remove()
    page.root!.remove()
  })

  test('hides when a route is found, then shows with a bad route navigation', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewNotFound],
      html: `<n-views>
        <n-view path='/home'>
        </n-view>
        <n-view-not-found>
          <h1>Not Found</h1>
        </n-view-not-found>
       </n-views>`,
      url: 'http://foo.com/',
    })

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-views>
        <n-view path="/home">
          <mock:shadow-root>
            <slot></slot>
            <slot name="content"></slot>
          </mock:shadow-root>
        </n-view>
        <n-view-not-found>
          <mock:shadow-root>
            <slot></slot>
          </mock:shadow-root>
          <h1>Not Found</h1>
        </n-view-not-found>
      </n-views>
    `)

    const app = page.root as HTMLNViewsElement
    expect(app).not.toBeUndefined()
    const router = routingState?.router!

    expect(router).not.toBeUndefined()

    router.goToRoute('/home')

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-views>
        <n-view class="active exact" path="/home">
          <mock:shadow-root>
            <slot></slot>
            <slot name="content"></slot>
          </mock:shadow-root>
        </n-view>
        <n-view-not-found hidden="">
          <mock:shadow-root>
            <slot></slot>
          </mock:shadow-root>
          <h1>Not Found</h1>
        </n-view-not-found>
      </n-views>
    `)

    router.goToRoute('/foo')

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-views>
        <n-view path="/home">
          <mock:shadow-root>
            <slot></slot>
            <slot name="content"></slot>
          </mock:shadow-root>
        </n-view>
        <n-view-not-found>
          <mock:shadow-root>
            <slot></slot>
          </mock:shadow-root>
          <h1>Not Found</h1>
        </n-view-not-found>
      </n-views>
    `)

    page.body.querySelector('n-view')!.remove()
    page.body.querySelector('n-view-not-found')!.remove()
    page.root!.remove()
  })

  test('waits for views in remote content before it reports a missing page', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewNotFound],
      url: 'http://test/remote/child',
    })
    let respond!: () => void
    page.win.fetch = jest.fn().mockImplementation(
      () =>
        new Promise(resolve => {
          respond = () =>
            resolve({
              status: 200,
              text: async () =>
                `<n-view path="/child" page-title="Child"></n-view>`,
            })
        }),
    )
    // n-views only finishes loading after the response
    page.setContent(`
      <n-views>
        <n-view path="/remote" src="remote.html"></n-view>
        <n-view-not-found page-title="Lost"></n-view-not-found>
      </n-views>`)
    await sleep(50)

    const { router } = routingState
    const setPageTags = jest.spyOn(router!, 'setPageTags')
    const notFound = page.body.querySelector('n-view-not-found')!
    expect(notFound.hasAttribute('hidden')).toBe(true)
    expect(page.doc.title).not.toBe('Lost')

    respond()
    await sleep(50)
    await page.waitForChanges()

    expect(notFound.hasAttribute('hidden')).toBe(true)
    expect(page.doc.title).toBe('Child')
    expect(setPageTags).toHaveBeenCalledTimes(1)

    page.root!.remove()
  })

  test('sets the page tags once for each missing page', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewNotFound],
      html: `<n-views>
        <n-view path="/home" page-title="Home"></n-view>
        <n-view-not-found page-title="Lost"></n-view-not-found>
       </n-views>`,
      url: 'http://test/home',
    })
    await page.waitForChanges()
    const router = routingState.router!
    const setPageTags = jest.spyOn(router, 'setPageTags')
    const notFound = page.body.querySelector('n-view-not-found')!

    for (const path of ['/foo', '/bar']) {
      setPageTags.mockClear()
      router.goToRoute(path)
      await page.waitForChanges()
      await sleep(20)
      await page.waitForChanges()

      expect(setPageTags).toHaveBeenCalledTimes(1)
      expect(page.doc.title).toBe('Lost')
      expect(notFound.hasAttribute('hidden')).toBe(false)
    }

    page.root!.remove()
  })
})
