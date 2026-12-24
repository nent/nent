jest.mock('../../services/common/logging')
jest.mock('../../services/data/evaluate.worker')

import { newSpecPage } from '@stencil/core/testing'
import { actionBus, eventBus } from '../../services/actions'
import {
  commonState,
  commonStateDispose,
} from '../../services/common'
import { dataStateDispose } from '../../services/data/state'
import { View } from '../n-view/view'
import {
  routingState,
  routingStateDispose,
} from '../n-views/services/state'
import { ViewRouter } from '../n-views/views'
import { ViewLink } from './view-link'

describe('n-view-link', () => {
  beforeEach(() => {
    commonState.dataEnabled = true
  })
  afterEach(() => {
    actionBus.removeAllListeners()
    eventBus.removeAllListeners()
    commonStateDispose()
    dataStateDispose()
    routingStateDispose()
  })
  it('renders', async () => {
    const page = await newSpecPage({
      components: [ViewLink],
      html: `<n-view-link></n-view-link>`,
    })
    expect(page.root).toEqualHtml(`
      <n-view-link>
        <a n-attached-click="">
        </a>
      </n-view-link>
    `)
    let anchor = page.body.querySelector('a')
    anchor!.click()
    page.root?.remove()
  })

  it('renders with view', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewLink],
      html: `
      <n-views>
        <n-view-link path="/foo">Go to Foo</n-view-link>
        <n-view path="/foo">
        </n-view>
      </n-views>`,
    })

    expect(page.root).toEqualHtml(`
      <n-views>
        <n-view-link path="/foo">
          <a href="/foo" n-attached-click="">
            Go to Foo
          </a>
        </n-view-link>
        <n-view path="/foo">
        <mock:shadow-root>
          <slot></slot>
          <slot name="content"></slot>
        </mock:shadow-root>
        </n-view>
      </n-views>
    `)

    let linkEl = page.body.querySelector('n-view-link')
    let anchor = page.body.querySelector('a')
    expect(anchor?.classList.contains('active')).toBe(false)

    anchor!.click()
    await page.waitForChanges()

    expect(routingState?.router!.location.pathname).toBe('/foo')

    await page.waitForChanges()

    expect(anchor?.classList.contains('active')).toBe(true)
    linkEl?.remove()

    page.root?.remove()
  })

  it('bubbles click events to ancestor elements while navigating', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewLink],
      html: `
      <n-views>
        <div id="menu">
          <n-view-link path="/bar">Go to Bar</n-view-link>
        </div>
        <n-view path="/bar"></n-view>
      </n-views>`,
    })

    let bubbled = false
    page.body
      .querySelector('#menu')
      ?.addEventListener('click', () => {
        bubbled = true
      })

    const anchor = page.body.querySelector('a')
    anchor!.click()
    await page.waitForChanges()

    expect(bubbled).toBe(true)
    expect(routingState?.router!.location.pathname).toBe('/bar')
    page.root?.remove()
  })

  it('does not navigate for key presses', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewLink],
      html: `
      <n-views>
        <n-view-link path="/foo">Go to Foo</n-view-link>
        <n-view path="/foo"></n-view>
      </n-views>`,
    })
    const anchor = page.body.querySelector('a')!
    anchor.dispatchEvent(new KeyboardEvent('keypress', { key: 's' }))
    expect(routingState.router!.location.pathname).toBe('/')

    anchor.click()
    expect(routingState.router!.location.pathname).toBe('/foo')
    page.root?.remove()
  })

  it('moves tabindex to the anchor', async () => {
    const page = await newSpecPage({
      components: [ViewLink],
      html: `<n-view-link path="/foo" tabindex="-1">Foo</n-view-link>`,
    })
    expect(page.root!.hasAttribute('tabindex')).toBe(false)
    expect(
      page.body.querySelector('a')!.getAttribute('tabindex'),
    ).toBe('-1')
    page.root?.remove()
  })
})
