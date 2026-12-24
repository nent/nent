jest.mock('../../services/common/logging')
//jest.mock('./media/timer')
jest.mock('../../services/data/evaluate.worker')

import { newSpecPage } from '@stencil/core/testing'
import { actionBus, eventBus } from '../../services/actions'
import {
  commonState,
  commonStateDispose,
} from '../../services/common'
import { contentStateDispose } from '../../services/content'
import {
  addDataProvider,
  removeDataProvider,
} from '../../services/data/factory'
import { InMemoryProvider } from '../../services/data/providers/memory'
import * as visits from '../n-view/services/visits'
import { View } from '../n-view/view'
import {
  routingState,
  routingStateDispose,
} from '../n-views/services/state'
import { ViewRouter } from '../n-views/views'
import { ViewPrompt } from './view-prompt'

describe('n-view-prompt', () => {
  let storage: InMemoryProvider

  beforeEach(async () => {
    commonState.dataEnabled = true
    commonState.dataEnabled = true
    commonState.elementsEnabled = true
    storage = new InMemoryProvider()
    addDataProvider('storage', storage)
  })

  afterEach(async () => {
    actionBus.removeAllListeners()
    eventBus.removeAllListeners()
    storage.changed.removeAllListeners()
    routingStateDispose()
    contentStateDispose()
    commonStateDispose()
    await visits.clearVisits()
  })

  it('renders inactive', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewPrompt],
      url: 'http://test/',
      html: `<n-views>
        <n-view path='/foo'>
          <n-view-prompt path="/go">
          </n-view-prompt>
        </n-view>
      </n-views>`,
    })

    expect(page.win.location.pathname).toBe('/')

    expect(page.root).toEqualHtml(`
    <n-views>
      <n-view path="/foo">
        <mock:shadow-root>
          <slot></slot>
          <slot name="content"></slot>
        </mock:shadow-root>
        <n-view-prompt hidden="" path="/foo/go" >
          <mock:shadow-root>
            <slot></slot>
            <slot name="content"></slot>
          </mock:shadow-root>
        </n-view-prompt>
      </n-view>
    </n-views>
    `)

    page.body.querySelector('n-view-prompt')!.remove()
    page.body.querySelector('n-view')!.remove()
    page.body.querySelector('n-views')!.remove()
  })

  it('renders active', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewPrompt],
      url: 'http://test.com/',
      html: `
      <n-views>
        <n-view path='/'>
          <n-view-prompt path="go">
          </n-view-prompt>
          <div slot="content">
            Hello
          </div>
        </n-view>
      </n-views>`,
    })

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
    <n-views>
      <n-view class="active " path="/">
        <mock:shadow-root>
          <slot></slot>
          <slot name="content">
          </slot>
        </mock:shadow-root>
        <n-view-prompt class="active exact" path="/go" >
          <mock:shadow-root>
            <slot></slot>
            <slot name="content"></slot>
          </mock:shadow-root>
        </n-view-prompt>
        <div slot="content">
            Hello
          </div>
      </n-view>
    </n-views>
    `)

    const router = routingState!.router!
    expect(router.location.pathname).toBe('/go')

    router.goToParentRoute()

    expect(router.location.pathname).toBe('/')

    page.body.querySelector('n-view-prompt')!.remove()
    page.body.querySelector('n-view')!.remove()
    page.body.querySelector('n-views')!.remove()
  })

  it('navigate two steps and back to home', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewPrompt],
      url: 'http://test.com/',
      html: `<n-views start-path='/start'>
        <n-view path='/start'>
          <n-view-prompt path="step-1">
            <a id='s1' href="..">NEXT</a>
          </n-view-prompt>
          <n-view-prompt path="step-2">
            <a id='b2' n-back>BACK</a>
            <a id='s2' href="..">NEXT</a>
          </n-view-prompt>
          done!
        </n-view>
      </n-views>`,
    })

    const router = routingState!.router!

    await page.waitForChanges()

    expect(router!.location.pathname).toBe('/start/step-1')

    router.goToParentRoute()

    await page.waitForChanges()

    expect(router!.location.pathname).toBe('/start/step-2')

    router.goToParentRoute()

    await page.waitForChanges()

    expect(router!.location.pathname).toBe('/start')

    page.body
      .querySelectorAll('n-view-prompt')
      .forEach(e => e!.remove())
    page.body.querySelector('n-view')!.remove()
    page.body.querySelector('n-views')!.remove()
  })

  it('navigate forward, then back', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewPrompt],
      url: 'http://test/',
      html: `<n-views start-path='/start'>
        <n-view path='/start'>
          <n-view-prompt path="step-1">
            <a id='s1' href="..">NEXT</a>
          </n-view-prompt>
          <n-view-prompt path="step-2">
            <a id='b2' href="step-1">BACK</a>
            <a id='s2' href="..">NEXT</a>
          </n-view-prompt>
          done!
        </n-view>
      </n-views>`,
    })

    const router = routingState!.router!

    await page.waitForChanges()

    expect(router!.location.pathname).toBe('/start/step-1')

    router.goToParentRoute()

    await page.waitForChanges()

    expect(router!.location.pathname).toBe('/start/step-2')

    router.goToRoute('step-1')

    await page.waitForChanges()

    expect(router!.location.pathname).toBe('/start/step-1')

    page.body
      .querySelectorAll('n-view-prompt')
      .forEach(e => e!.remove())
    page.body.querySelector('n-view')!.remove()
    page.body.querySelector('n-views')!.remove()
  })

  it('hide if no router', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewPrompt],
      url: 'http://test/',
      html: `<n-view>
        <n-view-prompt path="/go">
        </n-view-prompt>
      </n-view>
      `,
    })

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
    <n-view>
      <mock:shadow-root>
        <slot></slot>
        <slot name="content"></slot>
      </mock:shadow-root>
      <n-view-prompt hidden="" path="/go" >
        <mock:shadow-root>
          <slot></slot>
          <slot name="content"></slot>
        </mock:shadow-root>
      </n-view-prompt>
    </n-view>
      `)

    page.body.querySelector('n-view')!.remove()
  })

  it('hide if no parent', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewPrompt],
      url: 'http://test/',
      html: `
      <n-view-prompt path="/go">
      </n-view-prompt>
      `,
    })

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-view-prompt hidden="" path="/go" >
        <mock:shadow-root>
          <slot></slot>
          <slot name="content"></slot>
        </mock:shadow-root>
      </n-view-prompt>
      `)

    page.body.querySelector('n-view-prompt')!.remove()
  })

  it('renders remote content', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewPrompt],
      url: 'http://test.com/test',
    })

    page.win.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        status: 200,
        text: () => Promise.resolve(`<h1>HI WORLD!</h1>`),
      }),
    )

    page.setContent(`
    <n-views>
      <n-view path="/">
        <n-view-prompt content-src="fake.html" path="/test">
        </n-view-prompt>
      </n-view>
    </n-views>
    `)

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-views>
        <n-view class="active" path="/">
          <mock:shadow-root>
            <slot></slot>
            <slot name="content"></slot>
          </mock:shadow-root>
          <n-view-prompt class="active exact" content-src="fake.html" path="/test">
            <mock:shadow-root>
              <slot></slot>
              <slot name="content"></slot>
            </mock:shadow-root>
            <div id="rem-content-fakehtml">
              <h1>
                HI WORLD!
              </h1>
            </div>
          </n-view-prompt>
        </n-view>
      </n-views>
      `)

    page.body
      .querySelectorAll('n-view-prompt')
      .forEach(e => e!.remove())
    page.body.querySelector('n-view')!.remove()
    page.body.querySelector('n-views')!.remove()
  })

  it('renders empty remote content', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewPrompt],
      url: 'http://test/test',
    })

    page.win.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        status: 200,
        text: () => Promise.resolve(null),
      }),
    )

    page.setContent(`
    <n-views>
      <n-view path="/">
        <n-view-prompt content-src="fake.html" path="/test">
        </n-view-prompt>
      </n-view>
    </n-views>
    `)

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-views>
        <n-view class="active" path="/">
          <mock:shadow-root>
            <slot></slot>
            <slot name="content"></slot>
          </mock:shadow-root>
          <n-view-prompt class="active exact" content-src="fake.html" path="/test">
            <mock:shadow-root>
              <slot></slot>
              <slot name="content"></slot>
            </mock:shadow-root>
          </n-view-prompt>
        </n-view>
      </n-views>
      `)
    page.body
      .querySelectorAll('n-view-prompt')
      .forEach(e => e!.remove())
    page.body.querySelector('n-view')!.remove()
    page.body.querySelector('n-views')!.remove()
  })

  it('renders remote content with tokens replace', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewPrompt],
      url: 'http://test.com/test',
    })

    page.win.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        status: 200,
        text: () => Promise.resolve(`<h1>HI {{storage:name}}!</h1>`),
      }),
    )

    await storage.set('name', 'Jolene')

    page.setContent(`
    <n-views>
      <n-view path="/">
        <n-view-prompt content-src="fake.html" path="/test" resolve-tokens>
        </n-view-prompt>
      </n-view>
    </n-views>
    `)

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-views>
        <n-view class="active" path="/">
          <mock:shadow-root>
            <slot></slot>
            <slot name="content"></slot>
          </mock:shadow-root>
          <n-view-prompt class="active exact" content-src="fake.html" path="/test" resolve-tokens>
            <mock:shadow-root>
              <slot></slot>
              <slot name="content"></slot>
            </mock:shadow-root>
            <div id="rem-content-fakehtml">
              <h1>
                HI Jolene!
              </h1>
            </div>
          </n-view-prompt>
        </n-view>
      </n-views>
      `)

    page.body
      .querySelectorAll('n-view-prompt')
      .forEach(e => e!.remove())
    page.body.querySelector('n-view')!.remove()
    page.body.querySelector('n-views')!.remove()
  })

  it('uses internal video tag for time', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewPrompt],
      url: 'http://test/test',
    })

    page.setContent(`
    <n-views>
      <n-view path="/">
        <n-view-prompt path="/test"
          video-target="#video">
          <video id="video"></video>
        </n-view-prompt>
      </n-view>
    </n-views>
    `)

    await page.waitForChanges()

    page.body
      .querySelectorAll('n-view-prompt')
      .forEach(e => e!.remove())
    page.body.querySelector('n-view')!.remove()
    page.body.querySelector('n-views')!.remove()
  })

  it('resolves tokens in remote content when data is enabled late', async () => {
    commonState.dataEnabled = false
    await storage.set('name', 'Jolene')
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewPrompt],
      url: 'http://test.com/test',
    })
    page.win.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        status: 200,
        text: () => Promise.resolve(`<h1>HI {{storage:name}}!</h1>`),
      }),
    )
    await page.setContent(`
    <n-views>
      <n-view path="/">
        <n-view-prompt content-src="fake.html" path="/test" resolve-tokens>
        </n-view-prompt>
      </n-view>
    </n-views>
    `)
    await page.waitForChanges()
    const prompt = page.body.querySelector('n-view-prompt')!
    expect(prompt.textContent).toContain('HI {{storage:name}}!')
    const recordVisit = jest.spyOn(visits, 'recordVisit')

    commonState.dataEnabled = true
    // waitForChanges doesn't wait for the async work of an update
    for (let i = 0; i < 5; i++) {
      await page.waitForChanges()
      await new Promise(resolve => setTimeout(resolve, 2))
    }

    expect(recordVisit).not.toHaveBeenCalled()
    recordVisit.mockRestore()
    expect(prompt.textContent).toContain('HI Jolene!')
    expect(prompt.querySelectorAll('h1')).toHaveLength(1)
    prompt.remove()
    page.body.querySelector('n-view')!.remove()
    page.body.querySelector('n-views')!.remove()
  })

  describe('when data is enabled late', () => {
    const load = async (name: string) => {
      commonState.dataEnabled = false
      addDataProvider('session', new InMemoryProvider())
      if (name) await storage.set('name', name)
      const page = await newSpecPage({
        components: [ViewRouter, View, ViewPrompt],
        url: 'http://test.com/home',
        html: `
        <n-views>
          <n-view path="/home">
            <n-view-prompt path="ask" when="!{{storage:name}}"></n-view-prompt>
          </n-view>
        </n-views>`,
      })
      await page.waitForChanges()
      // the condition can't be evaluated yet
      expect(routingState.router!.location?.pathname).toBe('/home')

      commonState.dataEnabled = true
      for (let i = 0; i < 5; i++) {
        await page.waitForChanges()
        await new Promise(resolve => setTimeout(resolve, 2))
      }
      const path = routingState.router!.location?.pathname
      page.body.querySelector('n-view-prompt')!.remove()
      page.body.querySelector('n-view')!.remove()
      page.body.querySelector('n-views')!.remove()
      removeDataProvider('session')
      return path
    }

    it('goes to a prompt with a met condition', async () => {
      expect(await load('')).toBe('/home/ask')
    })

    it('stays when the condition is not met', async () => {
      expect(await load('Jolene')).toBe('/home')
    })
  })

  it('renders before its visit is recorded', async () => {
    // Without a storage provider, recording waits for one
    removeDataProvider('storage')
    const started = Date.now()
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewPrompt],
      url: 'http://test.com/test',
      html: `
      <n-views>
        <n-view path="/">
          <n-view-prompt path="/test"></n-view-prompt>
        </n-view>
      </n-views>`,
    })
    const prompt = page.body.querySelector('n-view-prompt')!
    expect(prompt).not.toHaveAttribute('hidden')
    expect(Date.now() - started).toBeLessThan(900)

    // Anything that asks for visits still gets this one
    expect(await visits.hasVisited('/test')).toBe(true)
    prompt.remove()
    page.body.querySelector('n-view')!.remove()
    page.body.querySelector('n-views')!.remove()
  })
})
