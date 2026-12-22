jest.mock('../../services/common/logging')
jest.mock('../../services/data/evaluate.worker')

import { newSpecPage } from '@stencil/core/testing'
import { actionBus, eventBus } from '../../services/actions'
import { commonStateDispose } from '../../services/common'
import { View } from '../n-view/view'
import { routingState, routingStateDispose } from './services/state'
import { ViewRouter } from './views'

describe('n-views', () => {
  afterEach(() => {
    commonStateDispose()
    routingStateDispose()
    actionBus.removeAllListeners()
    eventBus.removeAllListeners()
    jest.resetAllMocks()
  })

  it('removes only the route of a removed view', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View],
      html: `
        <n-views>
          <n-view path="/a"></n-view>
          <n-view path="/b">
            <n-view path="/one"></n-view>
            <n-view path="/two"></n-view>
          </n-view>
          <n-view path="/c"></n-view>
        </n-views>`,
    })
    await page.waitForChanges()
    const router = routingState.router!
    const paths = () => router.routes.map(r => r.path).sort()
    expect(paths()).toEqual(['/a', '/b', '/b/one', '/b/two', '/c'])

    const parent = router.routes.find(r => r.path == '/b')!
    page.body.querySelector('n-view[path="/b/one"]')!.remove()
    expect(paths()).toEqual(['/a', '/b', '/b/two', '/c'])
    expect(parent.childRoutes.map(r => r.path)).toEqual(['/b/two'])

    page.body.querySelector('n-view[path="/a"]')!.remove()
    expect(paths()).toEqual(['/b', '/b/two', '/c'])

    page.body.querySelector('n-views')!.remove()
  })

  it('navigates to the start page', async () => {
    const page = await newSpecPage({
      components: [ViewRouter],
      url: 'http://hello.com/',
      html: `
        <n-views start-path='/home'>
          <h1>Hello</h1>
        </n-views>`,
    })

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-views start-path='/home' style="display: block;">
        <h1>
          Hello
        </h1>
      </n-views>`)

    const app = page.body.querySelector('n-views')
    expect(app).not.toBeUndefined()
    const router = routingState?.router

    expect(router).not.toBeUndefined()

    expect(router!.history.location.pathname).toBe('/home')
    expect(router!.location.pathname).toBe('/home')

    const subject = page.body.querySelector('n-views')
    subject?.remove()
  })

  it('navigates to the start page, with root', async () => {
    const page = await newSpecPage({
      components: [ViewRouter],
      url: 'http://hello.com/hello',
      html: `
        <n-views start-path='/home' root="/hello">
        <h1>Hello</h1>
        </n-views>`,
    })

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-views start-path='/home' root="/hello" style='display: block;'>
        <h1>
          Hello
        </h1>
      </n-views>`)

    const router = routingState?.router

    expect(router!.history.location.pathname).toBe('/home')

    const subject = page.body.querySelector('n-views')
    subject?.remove()
  })

  it('navigates to the start page, with root & hash', async () => {
    const page = await newSpecPage({
      components: [ViewRouter],
      url: 'http://hello.com/hello',
      html: `
        <n-views hash start-path='/home' root="/hello">
          <h1>Hello</h1>
        </n-views>`,
    })

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-views hash start-path='/home' root="/hello" style='display: block;'>
        <h1>
          Hello
        </h1>
      </n-views>`)

    const router = routingState?.router

    expect(router!.history.location.pathname).toBe('/home')

    expect(page.win!.location.pathname).toBe('/hello')

    const subject = page.body.querySelector('n-views')
    subject?.remove()
  })

  it('navigates to the start page, with root & file extension', async () => {
    const page = await newSpecPage({
      components: [ViewRouter],
      url: 'http://hello.com/path/hello.html',
      html: `
        <n-views start-path='/home' root="/path/hello.html">
          <h1>Hello</h1>
        </n-views>`,
    })

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-views start-path='/home' root="/path/hello.html" style="display: block;">
        <h1>
          Hello
        </h1>
      </n-views>`)

    const router = routingState?.router

    expect(router!.history.location.pathname).toBe('/home')

    expect(page.win!.location.pathname).toBe('/path/hello.html')

    const subject = page.body.querySelector('n-views')
    subject?.remove()
  })
})
