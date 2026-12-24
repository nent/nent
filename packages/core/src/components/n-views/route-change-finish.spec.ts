jest.mock('../../services/common/logging')
jest.mock('../../services/data/evaluate.worker')

import { newSpecPage, SpecPage } from '@stencil/core/testing'
import { actionBus, eventBus } from '../../services/actions'
import { commonStateDispose, sleep } from '../../services/common'
import {
  addDataProvider,
  clearDataProviders,
} from '../../services/data/factory'
import { InMemoryProvider } from '../../services/data/providers/memory'
import { ViewNotFound } from '../n-view-not-found/view-not-found'
import { ViewPrompt } from '../n-view-prompt/view-prompt'
import { View } from '../n-view/view'
import { ROUTE_EVENTS } from './services/interfaces'
import { routingState, routingStateDispose } from './services/state'
import { ViewRouter } from './views'

describe('route-change-finish', () => {
  let page: SpecPage
  let finished: Array<{ path: string; title: string }>

  const load = async (html: string, url = '/', fetch?: jest.Mock) => {
    page = await newSpecPage({
      components: [ViewRouter, View, ViewPrompt, ViewNotFound],
      url: `http://test${url}`,
    })
    if (fetch) page.win.fetch = fetch
    eventBus.on(ROUTE_EVENTS.RouteChangeFinish, location => {
      finished.push({
        path: location.pathname,
        title: page.doc.title,
      })
    })
    await page.setContent(html)
    await settle()
  }

  const settle = async () => {
    await page.waitForChanges()
    await sleep(20)
    await page.waitForChanges()
  }

  const goTo = async (path: string) => {
    finished = []
    routingState.router!.goToRoute(path)
    await settle()
  }

  const site = `
    <n-views>
      <n-view path="/" exact page-title="Home"></n-view>
      <n-view path="/a" page-title="A">
        <n-view path="/one" page-title="One"></n-view>
        <n-view path="/two" page-title="Two"></n-view>
      </n-view>
      <n-view path="/b" page-title="B"></n-view>
      <n-view path="/c" page-title="C"></n-view>
      <n-view-not-found page-title="Lost"></n-view-not-found>
    </n-views>`

  beforeEach(() => {
    finished = []
    // without these, reading the visits waits for a timeout
    addDataProvider('session', new InMemoryProvider())
    addDataProvider('storage', new InMemoryProvider())
  })

  afterEach(() => {
    page.root?.remove()
    clearDataProviders()
    actionBus.removeAllListeners()
    eventBus.removeAllListeners()
    commonStateDispose()
    routingStateDispose()
  })

  it('fires once for the first load', async () => {
    await load(site)
    expect(finished).toEqual([{ path: '/', title: 'Home' }])
  })

  it('fires once per navigation, after page tags are set', async () => {
    await load(site)

    await goTo('/b')
    expect(finished).toEqual([{ path: '/b', title: 'B' }])

    await goTo('/a/one')
    expect(finished).toEqual([{ path: '/a/one', title: 'One' }])

    await goTo('/a/two')
    expect(finished).toEqual([{ path: '/a/two', title: 'Two' }])

    await goTo('/a')
    expect(finished).toEqual([{ path: '/a', title: 'A' }])
  })

  it('fires when no view matches', async () => {
    await load(site)

    await goTo('/nope')
    expect(finished).toEqual([{ path: '/nope', title: 'Lost' }])

    await goTo('/still-nope')
    expect(finished).toEqual([{ path: '/still-nope', title: 'Lost' }])
  })

  it('fires once when the browser history moves', async () => {
    await load(site)
    await goTo('/b')

    finished = []
    const { history } = routingState.router!
    history.setState('POP', { ...history.previousLocation })
    await settle()

    expect(finished).toEqual([{ path: '/', title: 'Home' }])
  })

  it('does not fire for a back request until the location changes', async () => {
    await load(site)
    await goTo('/b')

    finished = []
    const { history } = routingState.router!
    history.events.emit('BACK', history.location)
    await settle()

    expect(finished).toEqual([])
  })

  it('does not fire again when a view re-renders', async () => {
    await load(site)
    await goTo('/b')

    await routingState.router!.exactRoute!.loadCompleted()

    expect(finished.length).toBe(1)
  })

  it('fires only for the last of two quick navigations', async () => {
    await load(site)

    finished = []
    routingState.router!.goToRoute('/a/one')
    routingState.router!.goToRoute('/a/two')
    await settle()

    expect(finished).toEqual([{ path: '/a/two', title: 'Two' }])
  })

  it('ignores a load that a newer navigation replaced', async () => {
    await load(site)
    await goTo('/a')

    // the enter actions of /a are still running when /a/one is opened
    const router = routingState.router!
    const route = router.exactRoute!
    let release!: () => void
    route.activateActions = () =>
      new Promise<void>(resolve => (release = resolve))
    const staleLoad = route.loadCompleted()

    finished = []
    route.activateActions = async () => {}
    router.goToRoute('/a/one')
    release()
    await staleLoad
    expect(route.completed).toBe(false)

    await settle()
    expect(finished).toEqual([{ path: '/a/one', title: 'One' }])
  })

  it('fires when exit actions outlast the new view', async () => {
    await load(site)
    const { router } = routingState
    router!.exactRoute!.activateActions = () => sleep(10)

    await goTo('/b')
    await goTo('/c')

    expect(finished).toEqual([{ path: '/c', title: 'C' }])
  })

  it('waits for views inside remote content', async () => {
    const fetch = jest.fn().mockImplementation(async () => ({
      status: 200,
      text: async () =>
        `<n-view path="/child" page-title="Child"></n-view>`,
    }))
    await load(
      `<n-views>
        <n-view path="/" exact page-title="Home"></n-view>
        <n-view path="/remote" src="r.html" page-title="Remote"></n-view>
      </n-views>`,
      '/',
      fetch,
    )

    await goTo('/remote/child')

    expect(finished).toEqual([
      { path: '/remote/child', title: 'Child' },
    ])
  })

  it('fires once when a prompt redirects', async () => {
    await load(
      `<n-views>
        <n-view path="/" exact page-title="Home"></n-view>
        <n-view path="/form" page-title="Form">
          <n-view-prompt path="/ask" visit="always" page-title="Ask">
          </n-view-prompt>
        </n-view>
      </n-views>`,
    )

    await goTo('/form')

    expect(finished).toEqual([{ path: '/form/ask', title: 'Ask' }])
  })

  it('fires when a loading view is removed', async () => {
    await load(site)

    finished = []
    const router = routingState.router!
    router.goToRoute('/b')
    router.exactRoute!.routeElement.remove()
    await settle()

    expect(finished.map(f => f.path)).toEqual(['/b'])
  })
})
