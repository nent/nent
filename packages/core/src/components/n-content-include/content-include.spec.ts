jest.mock('../../services/data/evaluate.worker')
jest.mock('../../services/data/jsonata.worker')
jest.mock('../../services/common/logging')

import { newSpecPage } from '@stencil/core/testing'
import { actionBus, eventBus } from '../../services/actions'
import {
  commonState,
  commonStateDispose,
} from '../../services/common'
import { contentStateDispose } from '../../services/content'
import {
  addDataProvider,
  clearDataProviders,
} from '../../services/data/factory'
import { DATA_EVENTS } from '../../services/data/interfaces'
import * as jsonataWorker from '../../services/data/jsonata.worker'
import { InMemoryProvider } from '../../services/data/providers/memory'
import {
  dataState,
  dataStateDispose,
} from '../../services/data/state'
import { ROUTE_EVENTS } from '../n-views/services/interfaces'
import { ContentInclude } from './content-include'

describe('n-content', () => {
  let session: InMemoryProvider

  beforeEach(() => {
    jest.resetAllMocks()
    session = new InMemoryProvider()
    addDataProvider('session', session)
    commonState.dataEnabled = true
    commonState.dataEnabled = true
    commonState.routingEnabled = true
    commonState.elementsEnabled = true
  })

  afterEach(() => {
    actionBus.removeAllListeners()
    eventBus.removeAllListeners()
    clearDataProviders()
    contentStateDispose()
    dataStateDispose()
    commonStateDispose()
  })

  it('renders', async () => {
    const page = await newSpecPage({
      components: [ContentInclude],
      html: `<n-content-include></n-content-include>`,
    })
    expect(page.root).toEqualHtml(`
      <n-content-include hidden="">
      </n-content-include>
    `)

    eventBus.emit(ROUTE_EVENTS.RouteChanged, {})
    eventBus.emit(DATA_EVENTS.DataChanged, {})

    page.root?.remove()
  })

  it('renders without data, then subscribes', async () => {
    commonState.dataEnabled = false
    commonState.routingEnabled = false
    const page = await newSpecPage({
      components: [ContentInclude],
      html: `<n-content-include></n-content-include>`,
    })
    expect(page.root).toEqualHtml(`
      <n-content-include hidden="">
      </n-content-include>
    `)

    commonState.routingEnabled = true
    commonState.dataEnabled = true

    eventBus.emit(ROUTE_EVENTS.RouteChanged, {})

    eventBus.emit(DATA_EVENTS.DataChanged, {})

    page.root?.remove()
  })

  it('renders html from remote', async () => {
    const page = await newSpecPage({
      components: [ContentInclude],
    })

    page.win.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        ok: true,
        text: () => Promise.resolve(`<h1>HI WORLD!</h1> `),
      }),
    )

    page.setContent(
      `<n-content-include src="fake.html"></n-content-include>`,
    )

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-include src="fake.html">
        <div class="remote-content">
          <h1>
          HI WORLD!
          </h1>
        </div>
      </n-content-include>
    `)

    page.root?.remove()
  })

  it('handles erroring html from remote', async () => {
    const page = await newSpecPage({
      components: [ContentInclude],
    })

    page.win.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        ok: true,
        text: () => Promise.reject('Error!'),
      }),
    )

    page.setContent(
      `<n-content-include src="fake.html"></n-content-include>`,
    )

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-include hidden="" src="fake.html">
       </n-content-include>
    `)

    page.root?.remove()
  })

  it('handles http error in html from remote', async () => {
    const page = await newSpecPage({
      components: [ContentInclude],
    })

    page.win.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        status: 400,
        text: () => Promise.resolve('Error!'),
      }),
    )

    page.setContent(
      `<n-content-include src="fake.html"></n-content-include>`,
    )

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-include hidden="" src="fake.html">
       </n-content-include>
    `)

    page.root?.remove()
  })

  it('renders html from remote, delayed', async () => {
    const page = await newSpecPage({
      components: [ContentInclude],
    })

    page.win.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        ok: true,
        text: () => Promise.resolve(`<h1>HI WORLD!</h1> `),
      }),
    )

    // @ts-ignore
    page.win.Prism = {
      highlightAllUnder: jest.fn().mockImplementation(),
    }

    page.setContent(
      `<n-content-include defer-load src="fake.html"></n-content-include>`,
    )

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-include defer-load hidden="" src="fake.html">
       </n-content-include>
    `)

    const subject = page.body.querySelector('n-content-include')
    subject?.removeAttribute('defer-load')

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-include src="fake.html">
        <div class="remote-content">
          <h1>
          HI WORLD!
          </h1>
        </div>
      </n-content-include>
    `)

    subject?.remove()
  })

  it('renders html conditionally', async () => {
    const page = await newSpecPage({
      components: [ContentInclude],
    })

    page.win.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        ok: true,
        text: () => Promise.resolve(`<h1>HI WORLD!</h1> `),
      }),
    )

    await page.setContent(
      `<n-content-include when="false" src="fake.html"></n-content-include>`,
    )

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-include when="false" hidden="" src="fake.html">
      </n-content-include>
    `)

    const subject = page.body.querySelector('n-content-include')
    subject?.setAttribute('when', 'true')

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-include when="true" src="fake.html">
        <div class="remote-content">
          <h1>
          HI WORLD!
          </h1>
        </div>
      </n-content-include>
    `)

    subject?.remove()
  })

  it('renders html conditionally, from data expression', async () => {
    const page = await newSpecPage({
      components: [ContentInclude],
    })

    page.win.fetch = jest.fn().mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        text: () => Promise.resolve(`<h1>HI WORLD!</h1> `),
      }),
    )

    await page.setContent(
      `<n-content-include when="{{session:render}}" src="fake.html"></n-content-include>`,
    )

    expect(page.root).toEqualHtml(`
      <n-content-include when="{{session:render}}" hidden="" src="fake.html">
      </n-content-include>
    `)

    await session.set('render', 'true')
    eventBus.emit(DATA_EVENTS.DataChanged, {
      provider: 'session',
    })

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-include when="{{session:render}}" src="fake.html">
        <div class="remote-content">
          <h1>
          HI WORLD!
          </h1>
        </div>
      </n-content-include>
    `)

    page.root?.remove()
  })

  it('renders tokens in remote data', async () => {
    const page = await newSpecPage({
      components: [ContentInclude],
    })

    page.win.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        ok: true,
        text: () =>
          Promise.resolve(`<h1>HI {{session:name?FRIEND}}!</h1> `),
      }),
    )

    await page.setContent(
      `<n-content-include resolve-tokens src="fake.html"></n-content-include>`,
    )

    expect(page.root).toEqualHtml(`
      <n-content-include resolve-tokens="" src="fake.html">
        <div class="remote-content">
          <h1>
            HI FRIEND!
          </h1>
        </div>
      </n-content-include>
    `)

    await session.set('name', 'MAX')
    eventBus.emit(DATA_EVENTS.DataChanged, {
      provider: 'session',
    })

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-include resolve-tokens="" src="fake.html">
        <div class="remote-content">
          <h1>
          HI MAX!
          </h1>
        </div>
      </n-content-include>
    `)

    page.root?.remove()
  })

  it('renders HTML from remote JSON', async () => {
    const page = await newSpecPage({
      components: [ContentInclude],
    })

    page.win.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        ok: true,
        text: () =>
          Promise.resolve(`{ "data": "<h1>HI FRIEND!</h1>" }`),
      }),
    )

    await page.setContent(
      `<n-content-include src="fake.json" json="data"></n-content-include>`,
    )

    expect(page.root).toEqualHtml(`
      <n-content-include src="fake.json" json="data">
        <div class="remote-content">
          <h1>
            HI FRIEND!
          </h1>
        </div>
      </n-content-include>
    `)

    page.root?.remove()
  })

  it('forwards jsonata-version, jsonata-src, and dataState fallback to filterData', async () => {
    const spy = jest.spyOn(jsonataWorker, 'filterData')
    try {
      const fetchJson = () =>
        Promise.resolve({
          ok: true,
          text: () =>
            Promise.resolve(`{ "data": "<h1>HI FRIEND!</h1>" }`),
        })

      // dataState fallback
      dataState.jsonataVersion = '2.4.0'
      const page1 = await newSpecPage({
        components: [ContentInclude],
      })
      page1.win.fetch = jest.fn().mockImplementation(fetchJson)
      await page1.setContent(
        `<n-content-include src="fake1.json" json="data"></n-content-include>`,
      )
      expect(spy).toHaveBeenCalledWith(
        'data',
        { data: '<h1>HI FRIEND!</h1>' },
        'https://cdn.jsdelivr.net/npm/jsonata@2.4.0/jsonata.min.js',
      )
      page1.root?.remove()

      // component jsonata-version overrides dataState.jsonataVersion
      spy.mockClear()
      const page2 = await newSpecPage({
        components: [ContentInclude],
      })
      page2.win.fetch = jest.fn().mockImplementation(fetchJson)
      await page2.setContent(
        `<n-content-include src="fake2.json" json="data" jsonata-version="2.1.0"></n-content-include>`,
      )
      expect(spy).toHaveBeenCalledWith(
        'data',
        { data: '<h1>HI FRIEND!</h1>' },
        'https://cdn.jsdelivr.net/npm/jsonata@2.1.0/jsonata.min.js',
      )
      page2.root?.remove()

      // component jsonata-src overrides jsonata-version and dataState.jsonataSrc
      spy.mockClear()
      dataState.jsonataSrc = 'https://app.example.com/jsonata.min.js'
      const page3 = await newSpecPage({
        components: [ContentInclude],
      })
      page3.win.fetch = jest.fn().mockImplementation(fetchJson)
      await page3.setContent(
        `<n-content-include src="fake3.json" json="data" jsonata-version="2.1.0" jsonata-src="https://cdn.example.com/jsonata.min.js"></n-content-include>`,
      )
      expect(spy).toHaveBeenCalledWith(
        'data',
        { data: '<h1>HI FRIEND!</h1>' },
        'https://cdn.example.com/jsonata.min.js',
      )
      page3.root?.remove()
    } finally {
      spy.mockRestore()
    }
  })

  it('evaluates when data is enabled late, without a data event', async () => {
    commonState.dataEnabled = false
    commonState.routingEnabled = false
    const page = await newSpecPage({ components: [ContentInclude] })
    page.win.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        status: 200,
        text: () => Promise.resolve('<b>Hi</b>'),
      }),
    )
    await page.setContent(
      `<n-content-include src="fake.html" when="3 > 5"></n-content-include>`,
    )
    await page.waitForChanges()
    expect(page.root).not.toHaveAttribute('hidden')

    commonState.dataEnabled = true
    await page.waitForChanges()

    expect(page.root).toHaveAttribute('hidden')
    page.root?.remove()
  })
})
