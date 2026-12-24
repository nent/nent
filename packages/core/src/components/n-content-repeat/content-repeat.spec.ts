jest.mock('../../services/data/jsonata.worker')
jest.mock('../../services/data/evaluate.worker')
jest.mock('../../services/common/logging')

import { newSpecPage } from '@stencil/core/testing'
import { actionBus, eventBus } from '../../services/actions'
import {
  commonState,
  commonStateDispose,
} from '../../services/common/state'
import { contentStateDispose } from '../../services/content/state'
import { addDataProvider } from '../../services/data/factory'
import { DATA_EVENTS } from '../../services/data/interfaces'
import * as jsonataWorker from '../../services/data/jsonata.worker'
import { InMemoryProvider } from '../../services/data/providers/memory'
import {
  dataState,
  dataStateDispose,
} from '../../services/data/state'
import { ROUTE_EVENTS } from '../n-views/services/interfaces'
import { ContentDataRepeat } from './content-repeat'
import remoteData from './test/data.json'

describe('n-content-repeat', () => {
  beforeEach(() => {
    commonState.dataEnabled = true
    commonState.routingEnabled = true
    commonState.elementsEnabled = true
  })

  afterEach(() => {
    dataStateDispose()
    contentStateDispose()
    commonStateDispose()
    actionBus.removeAllListeners()
    eventBus.removeAllListeners()
    jest.resetAllMocks()
  })

  it('escapes item values', async () => {
    const page = await newSpecPage({
      components: [ContentDataRepeat],
      html: `<n-content-repeat items='[{"name":"<b>x</b>"}]'><template><p>{{data:name}}</p></template></n-content-repeat>`,
    })
    await page.waitForChanges()
    const paragraph = page.root!.querySelector('.data-content p')!
    expect(paragraph.textContent).toBe('<b>x</b>')
    expect(paragraph.querySelector('b')).toBeNull()
    page.root?.remove()
  })

  it('renders', async () => {
    const page = await newSpecPage({
      components: [ContentDataRepeat],
      html: `<n-content-repeat defer-load><div></div></n-content-repeat>`,
    })
    expect(page.root).toEqualHtml(`
      <n-content-repeat defer-load="">
        <div></div>
      </n-content-repeat>
    `)

    eventBus.emit(ROUTE_EVENTS.RouteChanged, {})
    eventBus.emit(DATA_EVENTS.DataChanged, {})

    page.root?.remove()
  })

  //it('renders, delayed enable', async () => {
  //  commonState.dataEnabled = false
  //  commonState.routingEnabled = false
  //  const page = await newSpecPage({
  //    components: [ContentDataRepeat],
  //    html: `<n-content-repeat defer-load><div></div></n-content-repeat>`,
  //  })
  //  expect(page.root).toEqualHtml(`
  //    <n-content-repeat defer-load="">
  //      <div></div>
  //    </n-content-repeat>
  //  `)
  //  commonState.dataEnabled = true
  //  commonState.routingEnabled = true
  //  eventBus.emit(ROUTE_EVENTS.RouteChanged, {})
  //  eventBus.emit(DATA_EVENTS.DataChanged, {})
  //  page.root?.remove()
  //})

  it('render inline array', async () => {
    const page = await newSpecPage({
      components: [ContentDataRepeat],
      html: `<n-content-repeat items="[1,2,3]">
              <template><b>{{data:item}}</b></template>
             </n-content-repeat>`,
    })
    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-repeat items="[1,2,3]">
        <template><b>{{data:item}}</b></template>
        <div class="data-content">
          <b>1</b>
          <b>2</b>
          <b>3</b>
        </div>
      </n-content-repeat>
    `)
    page.root?.remove()
  })

  it('render inline array from tokens', async () => {
    let provider = new InMemoryProvider()
    addDataProvider('some', provider)
    await provider.set('list', '[0, 9, 8, 7]')

    const page = await newSpecPage({
      components: [ContentDataRepeat],
      html: `<n-content-repeat items="{{some:list}}">
              <template><b>{{data:item}}</b></template>
             </n-content-repeat>`,
    })
    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-repeat items="{{some:list}}">
        <template><b>{{data:item}}</b></template>
        <div class="data-content">
          <b>0</b>
          <b>9</b>
          <b>8</b>
          <b>7</b>
        </div>
      </n-content-repeat>
    `)
    provider.destroy()

    page.root?.remove()
  })

  it('render scripted array', async () => {
    const page = await newSpecPage({
      components: [ContentDataRepeat],
      html: `<n-content-repeat>
        <script type="text/json">
        ["dogs", "cats", "bears", "birds"]
        </script>
        <template><b>{{data:item}}</b></template>
      </n-content-repeat>`,
    })
    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-repeat>
        <script type="text/json">
        ["dogs", "cats", "bears", "birds"]
        </script>
        <template><b>{{data:item}}</b></template>
        <div class="data-content">
          <b>dogs</b>
          <b>cats</b>
          <b>bears</b>
          <b>birds</b>
        </div>
      </n-content-repeat>
    `)

    page.root?.remove()
  })

  it('render remote json', async () => {
    const page = await newSpecPage({
      components: [ContentDataRepeat],
    })

    page.win.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        status: 200,
        json: () => Promise.resolve([1, 2, 3]),
      }),
    )

    await page.setContent(`<n-content-repeat items-src="items.json">
        <template><b>{{data:item}}</b></template>
      </n-content-repeat>`)

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-repeat items-src="items.json">
        <template><b>{{data:item}}</b></template>
        <div class="data-content">
          <b>1</b>
          <b>2</b>
          <b>3</b>
        </div>
      </n-content-repeat>
    `)

    page.root?.remove()
  })

  it('renders and responds to changing data', async () => {
    const page = await newSpecPage({
      components: [ContentDataRepeat],
    })

    const fetchMock = jest.fn().mockResolvedValue({
      status: 200,
      json: () => Promise.resolve([1, 2, 3]),
    })
    page.win.fetch = fetchMock

    await page.setContent(`
      <n-content-repeat items-src="items.json" no-cache>
        <template><b>{{data:item}}</b></template>
      </n-content-repeat>`)

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-repeat items-src="items.json" no-cache>
        <template><b>{{data:item}}</b></template>
        <div class="data-content">
          <b>1</b>
          <b>2</b>
          <b>3</b>
        </div>
      </n-content-repeat>
    `)

    fetchMock.mockResolvedValue({
      status: 200,
      json: () => Promise.resolve([1, 2, 3, 4, 5]),
    })

    eventBus.emit(DATA_EVENTS.DataChanged, {})

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-repeat items-src="items.json" no-cache>
        <div class="data-content">
          <b>1</b>
          <b>2</b>
          <b>3</b>
          <b>4</b>
          <b>5</b>
        </div>
        <template><b>{{data:item}}</b></template>
      </n-content-repeat>
    `)

    page.root?.remove()
  })

  it('handles erroring remote data', async () => {
    const page = await newSpecPage({
      components: [ContentDataRepeat],
    })

    page.win.fetch = jest
      .fn()
      .mockImplementationOnce(() =>
        Promise.resolve({
          status: 404,
          json: () => Promise.resolve(null),
        }),
      )
      .mockImplementationOnce(() =>
        Promise.resolve({
          status: 200,
          json: () => Promise.reject('error'),
        }),
      )

    await page.setContent(`<n-content-repeat items-src="items.json">
        <template><b>{{data:item}}</b></template>
      </n-content-repeat>`)

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-repeat items-src="items.json">
        <template><b>{{data:item}}</b></template>
      </n-content-repeat>
    `)

    eventBus.emit(ROUTE_EVENTS.RouteChanged, {})

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-repeat items-src="items.json">
        <template><b>{{data:item}}</b></template>
      </n-content-repeat>
    `)

    page.root?.remove()
  })

  it('filter remote json', async () => {
    const page = await newSpecPage({
      components: [ContentDataRepeat],
    })

    page.win.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        status: 200,
        json: () => Promise.resolve(remoteData),
      }),
    )

    await page.setContent(`<n-content-repeat items-src="data.json" filter="[Account.Order.Product.SKU]">
        <template><b>{{data:item}}</b></template>
      </n-content-repeat>`)

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-repeat items-src="data.json" filter="[Account.Order.Product.SKU]">
        <template><b>{{data:item}}</b></template>
        <div class="data-content">
          <b>0406654608</b>
          <b>0406634348</b>
          <b>040657863</b>
          <b>0406654603</b>
        </div>
      </n-content-repeat>
    `)

    page.root?.remove()
  })

  it('preserves resolved n-* attributes on repeated elements', async () => {
    const page = await newSpecPage({
      components: [ContentDataRepeat],
      html: `<n-content-repeat items="[1,2]">
              <template>
                <div class="item">
                  <b n-hide-when="{{data:item}} == 1" n-class="active" n-class-when="{{data:item}} == 2">{{data:item}}</b>
                  <span n-show-when="{{data:item}} == 1">first</span>
                </div>
              </template>
             </n-content-repeat>`,
    })
    await page.waitForChanges()

    const bolds = page.root!.querySelectorAll('.data-content b')
    const spans = page.root!.querySelectorAll('.data-content span')

    expect(bolds.length).toBe(2)
    expect(bolds[0].hasAttribute('hidden')).toBe(true)
    expect(bolds[0].classList.contains('active')).toBe(false)
    expect(bolds[1].hasAttribute('hidden')).toBe(false)
    expect(bolds[1].classList.contains('active')).toBe(true)

    expect(spans.length).toBe(2)
    expect(spans[0].hasAttribute('hidden')).toBe(false)
    expect(spans[1].hasAttribute('hidden')).toBe(true)

    page.root?.remove()
  })

  it('forwards jsonata-version, jsonata-src, and dataState fallback to filterData', async () => {
    const spy = jest.spyOn(jsonataWorker, 'filterData')
    try {
      // dataState fallback
      dataState.jsonataVersion = '2.4.0'
      const page1 = await newSpecPage({
        components: [ContentDataRepeat],
        html: `<n-content-repeat items="[1,2]" filter="$">
          <template><b>{{data:item}}</b></template>
        </n-content-repeat>`,
      })
      await page1.waitForChanges()
      expect(spy).toHaveBeenCalledWith(
        '$',
        [1, 2],
        'https://cdn.jsdelivr.net/npm/jsonata@2.4.0/jsonata.min.js',
      )
      page1.root?.remove()

      // component jsonata-version overrides dataState.jsonataVersion
      spy.mockClear()
      const page2 = await newSpecPage({
        components: [ContentDataRepeat],
        html: `<n-content-repeat items="[1,2]" filter="$" jsonata-version="2.1.0">
          <template><b>{{data:item}}</b></template>
        </n-content-repeat>`,
      })
      await page2.waitForChanges()
      expect(spy).toHaveBeenCalledWith(
        '$',
        [1, 2],
        'https://cdn.jsdelivr.net/npm/jsonata@2.1.0/jsonata.min.js',
      )
      page2.root?.remove()

      // component jsonata-src overrides jsonata-version and dataState.jsonataSrc
      spy.mockClear()
      dataState.jsonataSrc = 'https://app.example.com/jsonata.min.js'
      const page3 = await newSpecPage({
        components: [ContentDataRepeat],
        html: `<n-content-repeat items="[1,2]" filter="$" jsonata-version="2.1.0" jsonata-src="https://cdn.example.com/jsonata.min.js">
          <template><b>{{data:item}}</b></template>
        </n-content-repeat>`,
      })
      await page3.waitForChanges()
      expect(spy).toHaveBeenCalledWith(
        '$',
        [1, 2],
        'https://cdn.example.com/jsonata.min.js',
      )
      page3.root?.remove()
    } finally {
      spy.mockRestore()
    }
  })

  it('deduplicates concurrent in-flight items-src requests and respects cache-items across no-cache re-renders', async () => {
    const page = await newSpecPage({
      components: [ContentDataRepeat],
    })

    const fetchMock = jest.fn().mockImplementation(
      () =>
        new Promise(resolve =>
          setTimeout(
            () =>
              resolve({
                status: 200,
                json: () => Promise.resolve(['alpha', 'beta']),
              }),
            10,
          ),
        ),
    )
    page.win.fetch = fetchMock

    await page.setContent(`
      <div>
        <n-content-repeat items-src="catalog.json" no-cache cache-items>
          <template><span>{{data:item}}</span></template>
        </n-content-repeat>
        <n-content-repeat items-src="catalog.json">
          <template><b>{{data:item}}</b></template>
        </n-content-repeat>
      </div>
    `)
    await page.waitForChanges()

    expect(fetchMock).toHaveBeenCalledTimes(1)

    eventBus.emit(DATA_EVENTS.DataChanged, {})
    await page.waitForChanges()

    expect(fetchMock).toHaveBeenCalledTimes(1)
    page.root?.remove()
  })

  it('replaces cached content when data is enabled late', async () => {
    commonState.dataEnabled = false
    const page = await newSpecPage({
      components: [ContentDataRepeat],
      html: `<n-content-repeat items='["a","b"]'><template><p>{{data:item}}</p></template></n-content-repeat>`,
    })
    await page.waitForChanges()
    expect(page.root!.querySelector('p')!.textContent).toBe(
      '{{data:item}}',
    )

    commonState.dataEnabled = true
    await page.waitForChanges()

    const text = Array.from(page.root!.querySelectorAll('p')).map(
      p => p.textContent,
    )
    expect(text).toEqual(['a', 'b'])
    page.root?.remove()
  })

  it('removes content when data is enabled late and the predicate is false', async () => {
    commonState.dataEnabled = false
    const page = await newSpecPage({
      components: [ContentDataRepeat],
      html: `<n-content-repeat when="3 > 5" items='["a"]'><template><p>{{data:item}}</p></template></n-content-repeat>`,
    })

    commonState.dataEnabled = true
    await page.waitForChanges()

    expect(page.root!.querySelector('p')).toBeNull()
    page.root?.remove()
  })
})
