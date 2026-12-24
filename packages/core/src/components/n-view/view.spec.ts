jest.mock('../../services/common/logging')
jest.mock('../../services/data/evaluate.worker')

import { newSpecPage, SpecPage } from '@stencil/core/testing'
import { actionBus, eventBus } from '../../services/actions'
import {
  commonState,
  commonStateDispose,
} from '../../services/common'
import {
  addDataProvider,
  removeDataProvider,
} from '../../services/data/factory'
import { DATA_EVENTS } from '../../services/data/interfaces'
import { InMemoryProvider } from '../../services/data/providers/memory'
import { ActionActivator } from '../n-action-activator/action-activator'
import { Action } from '../n-action/action'
import { routingState } from '../n-views/services/state'
import { ViewRouter } from '../n-views/views'
import { View } from './view'

describe('n-view', () => {
  beforeEach(() => {
    commonState.dataEnabled = true
  })
  afterEach(() => {
    commonStateDispose()
    actionBus.removeAllListeners()
    eventBus.removeAllListeners()
  })

  it('renders', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View],
      html: `<n-views >
        <n-view path='/'>
        </n-view>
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
      </n-views>
    `)

    page.root?.remove()
  })

  it('renders remote route html', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View],
      url: 'http://test/test',
    })

    page.win.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        status: 200,
        text: () =>
          Promise.resolve(`<h1>HI WORLD!</h1>
        <div slot="content">Content</div>`),
      }),
    )

    page.setContent(`
    <n-views>
      <n-view src="fake.html" path="/test">
      </n-view>
    </n-views>
    `)

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
    <n-views>
      <n-view class="active exact" src="fake.html" path="/test">
        <mock:shadow-root>
          <slot></slot>
          <slot name="content"></slot>
        </mock:shadow-root>
        <div id="rem-source-fakehtml">
          <h1>HI WORLD!</h1>
          <div slot="content">Content</div>
        </div>
      </n-view>
    </n-views>
      `)

    page.root?.remove()
  })

  it('renders remote content', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View],
      url: 'http://test/test',
    })

    page.win.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        status: 200,
        text: () => Promise.resolve(`<h1>HI WORLD!</h1>`),
      }),
    )

    page.setContent(`
    <n-views>
      <n-view content-src="fake.html" path="/test">
      </n-view>
    </n-views>
    `)

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
    <n-views>
      <n-view class="active exact" content-src="fake.html" path="/test">
        <mock:shadow-root>
          <slot></slot>
          <slot name="content"></slot>
        </mock:shadow-root>
        <div id="rem-content-fakehtml">
          <h1>
            HI WORLD!
          </h1>
        </div>
      </n-view>
    </n-views>
      `)

    page.root?.remove()
  })

  it('removes remote content after navigation', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View],
      url: 'http://test/test',
    })

    page.win.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        status: 200,
        text: () => Promise.resolve(`<h1>HI WORLD!</h1>`),
      }),
    )

    page.setContent(`
    <n-views>
      <n-view content-src="fake.html" path="/test">
      </n-view>
      <n-view path="/bye">
        <h1>Hi</h1>
      </n-view>
    </n-views>
    `)

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
    <n-views>
      <n-view class="active exact" content-src="fake.html" path="/test">
        <mock:shadow-root>
          <slot></slot>
          <slot name="content"></slot>
        </mock:shadow-root>
        <div id="rem-content-fakehtml">
          <h1>
            HI WORLD!
          </h1>
        </div>
      </n-view>
      <n-view path="/bye">
        <mock:shadow-root>
          <slot></slot>
          <slot name="content"></slot>
        </mock:shadow-root>
        <h1>Hi</h1>
      </n-view>
    </n-views>
      `)

    const router = routingState!.router

    router!.goToRoute('/bye')

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
    <n-views>
      <n-view content-src="fake.html" path="/test">
        <mock:shadow-root>
          <slot></slot>
          <slot name="content"></slot>
        </mock:shadow-root>
      </n-view>
      <n-view class="active exact" path="/bye">
         <mock:shadow-root>
          <slot></slot>
          <slot name="content"></slot>
        </mock:shadow-root>
        <h1>Hi</h1>
      </n-view>
    </n-views>
      `)

    page.root?.remove()
  })

  it('activates own actions, only', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ActionActivator, Action],
      url: 'http://test/',
      html: `
    <n-views>
      <n-view path="/">
        <n-view path="lev-1">
          <n-view path="lev-2">
            <n-action-activator activate="on-enter">
              <n-action topic="test" command="doit" data-data="level-3">
              </n-action>
            </n-action-activator>
          </n-view>
          <n-action-activator activate="on-enter">
            <n-action topic="test" command="doit" data-data="level-2">
          </n-action>
        </n-action-activator>
        </n-view>
        <n-action-activator activate="on-enter">
          <n-action topic="test" command="doit" data-data="level-1">
          </n-action>
        </n-action-activator>
      </n-view>
    </n-views>
    `,
    })

    await page.waitForChanges()

    const views = page.body.querySelectorAll('n-view')

    const root = views[0]
    let children = await root.getChildren()

    expect(children.activators.length).toBe(1)
    expect(children.views.length).toBe(1)
    expect(children.dos.length).toBe(0)

    eventBus.emit(DATA_EVENTS.DataChanged, {
      provider: 'fake',
    })

    const lev1 = views[1]
    children = await lev1.getChildren()

    expect(children.activators.length).toBe(1)
    expect(children.views.length).toBe(1)
    expect(children.dos.length).toBe(0)

    const lev2 = views[2]
    children = await lev2.getChildren()

    expect(children.activators.length).toBe(1)
    expect(children.views.length).toBe(0)
    expect(children.dos.length).toBe(0)

    views.forEach(e => e.remove())
    page.root?.remove()
  })

  describe('exact with child routes', () => {
    const load = async (url: string, src = false) => {
      const children = `
        <div slot="content">Content</div>
        <n-view path="child"></n-view>`
      const page = await newSpecPage({
        components: [ViewRouter, View],
        url: `http://test${url}`,
      })
      page.win.fetch = jest.fn().mockImplementation(() =>
        Promise.resolve({
          status: 200,
          text: () => Promise.resolve(children),
        }),
      )
      await page.setContent(`
        <n-views>
          <n-view path="/parent" exact ${src ? 'src="fake.html"' : ''}>
            ${src ? '' : children}
          </n-view>
          <n-view path="/other"></n-view>
        </n-views>`)
      await page.waitForChanges()
      await page.waitForChanges()
      const view = page.body.querySelector(
        'n-view[path="/parent"]',
      ) as HTMLNViewElement
      return { page, view }
    }

    it('stays active for a child route', async () => {
      const { page, view } = await load('/parent/child')
      expect(view).toHaveClass('active')
      expect(view).not.toHaveClass('exact')

      routingState.router!.goToRoute('/other')
      await page.waitForChanges()
      expect(view).not.toHaveClass('active')

      routingState.router!.goToRoute('/parent/child')
      await page.waitForChanges()
      expect(view).toHaveClass('active')
      page.root?.remove()
    })

    it('is not active for unknown paths below it', async () => {
      const { page, view } = await load('/parent/unknown')
      expect(view).not.toHaveClass('active')
      page.root?.remove()
    })

    it('loads child routes from its remote html', async () => {
      const { page, view } = await load('/parent/child', true)
      expect(view).toHaveClass('active')
      expect(view.querySelector('n-view')).toHaveClass('exact')

      const content = view.querySelector(
        '[slot="content"]',
      ) as HTMLElement
      expect(content.style.display).toBe('none')

      routingState.router!.goToRoute('/parent')
      await page.waitForChanges()
      expect(content.style.display).not.toBe('none')
      page.root?.remove()
    })

    it('is not active when its remote html has no match', async () => {
      const { page, view } = await load('/parent/unknown', true)
      expect(view.querySelector('n-view')).not.toBeNull()
      expect(view).not.toHaveClass('active')
      page.root?.remove()
    })
  })

  describe('when data is enabled late', () => {
    // waitForChanges doesn't wait for the async work of an update
    const settle = async (page: SpecPage) => {
      for (let i = 0; i < 5; i++) {
        await page.waitForChanges()
        await new Promise(resolve => setTimeout(resolve, 2))
      }
    }

    const load = async (attributes: string, html: string) => {
      commonState.dataEnabled = false
      const session = new InMemoryProvider()
      addDataProvider('session', session)
      await session.set('name', 'Jane')
      const page = await newSpecPage({
        components: [ViewRouter, View, ActionActivator, Action],
        url: 'http://test/test',
      })
      page.win.fetch = jest.fn().mockImplementation(() =>
        Promise.resolve({
          status: 200,
          text: () => Promise.resolve(html),
        }),
      )
      await page.setContent(`
      <n-views>
        <n-view path="/test" resolve-tokens ${attributes}>
          <n-action-activator activate="on-enter">
            <n-action topic="test" command="enter"></n-action>
          </n-action-activator>
        </n-view>
        <n-view path="/bye"></n-view>
      </n-views>`)
      await page.waitForChanges()
      return { page, view: page.body.querySelector('n-view')! }
    }

    afterEach(() => {
      removeDataProvider('session')
    })

    it.each(['src', 'content-src'])(
      'resolves tokens in %s without entering again',
      async attribute => {
        const entered = jest.fn()
        actionBus.on('test', entered)
        const { page, view } = await load(
          `${attribute}="fake.html"`,
          '<h1>HI {{session:name}}!</h1><p defer-load></p>',
        )
        expect(view.textContent).toContain('HI {{session:name}}!')
        expect(entered).toHaveBeenCalledTimes(1)

        commonState.dataEnabled = true
        await settle(page)

        expect(view.textContent).toContain('HI Jane!')
        expect(view.querySelectorAll('h1')).toHaveLength(1)
        expect(view.querySelector('[defer-load]')).toBeNull()
        expect(entered).toHaveBeenCalledTimes(1)

        // Later navigation still enters
        routingState.router!.goToRoute('/bye')
        await settle(page)
        routingState.router!.goToRoute('/test')
        await settle(page)
        expect(entered).toHaveBeenCalledTimes(2)
        page.root?.remove()
      },
    )

    it('keeps remote content without tokens', async () => {
      const { page, view } = await load(
        'src="fake.html"',
        '<h1>HI!</h1>',
      )
      const heading = view.querySelector('h1')

      commonState.dataEnabled = true
      await settle(page)

      expect(view.querySelector('h1')).toBe(heading)
      expect(page.win.fetch).toHaveBeenCalledTimes(1)
      page.root?.remove()
    })
  })

  it('does not enter again when data changes', async () => {
    const entered = jest.fn()
    actionBus.on('test', entered)
    const page = await newSpecPage({
      components: [ViewRouter, View, ActionActivator, Action],
      url: 'http://test/test',
      html: `
      <n-views>
        <n-view path="/test" resolve-tokens>
          <n-action-activator activate="on-enter">
            <n-action topic="test" command="enter"></n-action>
          </n-action-activator>
        </n-view>
      </n-views>`,
    })
    await page.waitForChanges()
    expect(entered).toHaveBeenCalledTimes(1)

    eventBus.emit(DATA_EVENTS.DataChanged, {})
    await page.waitForChanges()
    await page.waitForChanges()

    expect(entered).toHaveBeenCalledTimes(1)
    page.root?.remove()
  })
})
