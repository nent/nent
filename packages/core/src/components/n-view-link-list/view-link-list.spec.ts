jest.mock('../../services/data/evaluate.worker')
jest.mock('../../services/common/logging')

import { newSpecPage } from '@stencil/core/testing'
import { eventBus } from '../../services/actions'
import {
  commonState,
  commonStateDispose,
} from '../../services/common'
import { dataStateDispose } from '../../services/data/state'
import { ViewLink } from '../n-view-link/view-link'
import { View } from '../n-view/view'
import { routingStateDispose } from '../n-views/services/state'
import { ViewRouter } from '../n-views/views'
import { ViewLinkList } from './view-link-list'

describe('n-view-link-list', () => {
  beforeEach(() => {
    commonState.dataEnabled = true
  })
  afterEach(() => {
    dataStateDispose()
    commonStateDispose()
    routingStateDispose()
    eventBus.removeAllListeners()
  })
  it('renders single home route', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewLinkList, ViewLink],
      html: `
      <n-views>
        <n-view-link-list></n-view-link-list>
        <n-view path="/" page-title="Home"></n-view>
      </n-views>`,
    })

    await page.waitForChanges()
    await page.waitForChanges()
    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
    <n-views style="display: block;">
      <n-view-link-list>
        <ul>
          <li>
            <n-view-link active-class="active" link-class="">
              <a class="active" href="/" n-attached-click=""  n-attached-key-press="">
                Home
              </a>
            </n-view-link>
          </li>
        </ul>
      </n-view-link-list>
      <n-view class="active exact" page-title="Home" path="/">
        <mock:shadow-root>
          <slot></slot>
          <slot name="content"></slot>
        </mock:shadow-root>
      </n-view>
    </n-views>
    `)

    page.root?.remove()
  })

  it('renders single home route, late router init', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewLinkList, ViewLink],
      html: `
      <div>
        <n-view-link-list></n-view-link-list>
        <n-views>
          <n-view path="/" page-title="Home"></n-view>
        </n-views>
      </div>
      `,
    })

    await page.waitForChanges()
    await page.waitForChanges()
    await page.waitForChanges()

    expect(page.root).toEqualHtml(`

      <n-view-link-list>
        <ul>
          <li>
            <n-view-link active-class="active" link-class="">
              <a class="active" href="/" n-attached-click=""  n-attached-key-press="">
                Home
              </a>
            </n-view-link>
          </li>
        </ul>
      </n-view-link-list>

    `)

    page.root?.remove()
  })

  it('renders multiple deep route', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewLinkList, ViewLink],
      html: `
      <n-views>
        <n-view-link-list></n-view-link-list>
        <n-view path="/home" page-title="Home">
        </n-view>
        <n-view path="/home/page1" page-title="Page 1"></n-view>
      </n-views>`,
      url: 'http://local.com/home/page1',
    })

    await page.waitForChanges()
    await page.waitForChanges()
    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
    <n-views style="display: block;">
      <n-view-link-list>
        <ul>
          <li>
            <n-view-link active-class="active" link-class="">
              <a href="/home" n-attached-click="" n-attached-key-press="">
                Home
              </a>
            </n-view-link>
          </li>
          <li>
            <n-view-link active-class="active" link-class="">
              <a class="active" href="/home/page1" n-attached-click=""  n-attached-key-press="">
                Page 1
              </a>
            </n-view-link>
          </li>
        </ul>
      </n-view-link-list>
      <n-view class="active " page-title="Home" path="/home">
        <mock:shadow-root>
          <slot></slot>
          <slot name="content"></slot>
        </mock:shadow-root>
      </n-view>
      <n-view class="active exact" page-title="Page 1" path="/home/page1">
        <mock:shadow-root>
          <slot></slot>
          <slot name="content"></slot>
        </mock:shadow-root>
      </n-view>
    </n-views>
    `)

    page.root?.remove()
  })

  it('renders sibling routes', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewLinkList, ViewLink],
      html: `
      <n-views>
        <n-view-link-list mode="siblings"></n-view-link-list>
        <n-view path="/home" page-title="Home">
        </n-view>
        <n-view path="/page1" page-title="Page 1">
        </n-view>
      </n-views>`,
      url: 'http://local.com/home',
    })

    await page.waitForChanges()
    await page.waitForChanges()
    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
    <n-views style="display: block;">
      <n-view-link-list  mode="siblings">
        <ul>
          <li>
            <n-view-link active-class="active" link-class="">
              <a class="active" href="/home" n-attached-click="" n-attached-key-press="">
                Home
              </a>
            </n-view-link>
          </li>
          <li>
            <n-view-link active-class="active" link-class="">
              <a href="/page1" n-attached-click=""  n-attached-key-press="">
                Page 1
              </a>
            </n-view-link>
          </li>
        </ul>
      </n-view-link-list>
      <n-view class="active exact" page-title="Home" path="/home">
        <mock:shadow-root>
          <slot></slot>
          <slot name="content"></slot>
        </mock:shadow-root>
      </n-view>
      <n-view page-title="Page 1" path="/page1">
        <mock:shadow-root>
          <slot></slot>
          <slot name="content"></slot>
        </mock:shadow-root>
      </n-view>
    </n-views>
    `)

    page.root?.remove()
  })

  it('renders children routes - active route', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewLinkList, ViewLink],
      html: `
      <n-views start-path="/">
        <n-view-link-list mode="children"></n-view-link-list>
        <n-view path="/" page-title="Home">
          <n-view path="/page1" page-title="Page 1">
          </n-view>
          <n-view path="/page2" page-title="Page 2">
          </n-view>
        </n-view>
      </n-views>`,
    })

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
    <n-views  start-path="/" style="display:block;">
      <n-view-link-list mode="children">
        <ul>
          <li>
            <n-view-link active-class="active" link-class="">
              <a href="/page1" n-attached-click="" n-attached-key-press="">
                Page 1
              </a>
            </n-view-link>
          </li>
          <li>
            <n-view-link active-class="active" link-class="">
              <a href="/page2" n-attached-click="" n-attached-key-press="">
                Page 2
              </a>
            </n-view-link>
          </li>
        </ul>
      </n-view-link-list>
      <n-view class="active exact" page-title="Home" path="/">
        <mock:shadow-root>
          <slot></slot>
          <slot name="content"></slot>
        </mock:shadow-root>

        <n-view page-title="Page 1" path="/page1">
          <mock:shadow-root>
            <slot></slot>
            <slot name="content"></slot>
          </mock:shadow-root>
        </n-view>
        <n-view page-title="Page 2" path="/page2">
          <mock:shadow-root>
            <slot></slot>
            <slot name="content"></slot>
          </mock:shadow-root>
        </n-view>
      </n-view>

    </n-views>
    `)

    page.root?.remove()
  })

  // it('renders children routes - inside route', async () => {
  //   const page = await newSpecPage({
  //     components: [ViewRouter, View, ViewLinkList, ViewLink],
  //     html: `
  //     <n-views>
  //       <n-view path="/" page-title="Home">
  //         <n-view-link-list mode="children">
  //         </n-view-link-list>
  //         <n-view path="/page1" page-title="Page 1">
  //         </n-view>
  //         <n-view path="/page2" page-title="Page 2">
  //         </n-view>
  //       </n-view>
  //     </n-views>`,
  //   })
  //
  //   await page.waitForChanges()
  //
  //   expect(page.root).toEqualHtml(`
  //   <n-views>
  //     <n-view class="active exact" page-title="Home" path="/">
  //       <mock:shadow-root>
  //         <slot></slot>
  //         <slot name="content"></slot>
  //       </mock:shadow-root>
  //       <n-view-link-list mode="children">
  //         <ul>
  //           <li>
  //             <n-view-link active-class="active" link-class="">
  //               <a href="/page1" n-attached-click="" n-attached-key-press="">
  //                 Page 1
  //               </a>
  //             </n-view-link>
  //           </li>
  //           <li>
  //             <n-view-link active-class="active" link-class="">
  //               <a href="/page2" n-attached-click="" n-attached-key-press="">
  //                 Page 2
  //               </a>
  //             </n-view-link>
  //           </li>
  //         </ul>
  //       </n-view-link-list>
  //       <n-view page-title="Page 1" path="/page1">
  //         <mock:shadow-root>
  //           <slot></slot>
  //           <slot name="content"></slot>
  //         </mock:shadow-root>
  //       </n-view>
  //       <n-view page-title="Page 2" path="/page2">
  //         <mock:shadow-root>
  //           <slot></slot>
  //           <slot name="content"></slot>
  //         </mock:shadow-root>
  //       </n-view>
  //     </n-view>
  //
  //   </n-views>
  //   `)
  //
  //   page.root?.remove()
  // })

  it('renders dynamic route', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewLinkList, ViewLink],
      html: `
      <n-views>
        <n-view-link-list></n-view-link-list>
        <n-view path="/home" page-title="Home">
        </n-view>
        <n-view path="/home/:item" page-title="{{route:item}}"></n-view>
      </n-views>`,
      url: 'http://local.com/home/dogs',
    })

    await page.waitForChanges()
    await page.waitForChanges()
    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
    <n-views style="display: block;">
      <n-view-link-list>
        <ul>
          <li>
            <n-view-link active-class="active" link-class="">
              <a href="/home" n-attached-click="" n-attached-key-press="">
                Home
              </a>
            </n-view-link>
          </li>
          <li>
            <n-view-link active-class="active" link-class="">
              <a class="active" href="/home/dogs" n-attached-click="" n-attached-key-press="">
                dogs
              </a>
            </n-view-link>
          </li>
        </ul>
      </n-view-link-list>
      <n-view class="active" page-title="Home" path="/home">
        <mock:shadow-root>
          <slot></slot>
          <slot name="content"></slot>
        </mock:shadow-root>
      </n-view>
      <n-view class="active exact" page-title="{{route:item}}" path="/home/:item">
        <mock:shadow-root>
          <slot></slot>
          <slot name="content"></slot>
        </mock:shadow-root>
      </n-view>
    </n-views>
    `)

    page.root?.remove()
  })

  it('renders multiple deep route with root', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewLinkList, ViewLink],
      html: `
      <n-views>
        <n-view-link-list></n-view-link-list>
        <n-view path="/" page-title="Root">
        </n-view>
        <n-view path="/home" page-title="Home">
        </n-view>
        <n-view path="/home/page1" page-title="Page 1"></n-view>
      </n-views>`,
      url: 'http://local.com/home/page1',
    })

    await page.waitForChanges()
    await page.waitForChanges()
    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
    <n-views style="display: block;">
      <n-view-link-list>
        <ul>
          <li>
            <n-view-link active-class="active" link-class="">
              <a href="/" n-attached-click="" n-attached-key-press="">
                Root
              </a>
            </n-view-link>
          </li>
          <li>
            <n-view-link active-class="active" link-class="">
              <a href="/home" n-attached-click="" n-attached-key-press="">
                Home
              </a>
            </n-view-link>
          </li>
          <li>
            <n-view-link active-class="active" link-class="">
              <a class="active" href="/home/page1" n-attached-click="" n-attached-key-press="">
                Page 1
              </a>
            </n-view-link>
          </li>
        </ul>
      </n-view-link-list>
      <n-view class="active " page-title="Root" path="/">
        <mock:shadow-root>
          <slot></slot>
          <slot name="content"></slot>
        </mock:shadow-root>
      </n-view>
      <n-view class="active " page-title="Home" path="/home">
        <mock:shadow-root>
          <slot></slot>
          <slot name="content"></slot>
        </mock:shadow-root>
      </n-view>
      <n-view class="active exact" page-title="Page 1" path="/home/page1">
        <mock:shadow-root>
          <slot></slot>
          <slot name="content"></slot>
        </mock:shadow-root>
      </n-view>
    </n-views>
    `)

    page.root?.remove()
  })

  it('renders hierarchical route tree in tree mode', async () => {
    const page = await newSpecPage({
      components: [ViewRouter, View, ViewLinkList, ViewLink],
      html: `
      <n-views>
        <n-view-link-list mode="tree" exclude-root></n-view-link-list>
        <n-view path="/" page-title="Root"></n-view>
        <n-view path="/guide" page-title="Guide">
          <n-view path="/guide/install" page-title="Install"></n-view>
          <n-view path="/guide/:dynamic" page-title="Dynamic"></n-view>
        </n-view>
        <n-view path="/about" page-title="About"></n-view>
      </n-views>`,
      url: 'http://local.com/guide/install',
    })

    await page.waitForChanges()
    await page.waitForChanges()
    await page.waitForChanges()

    const list = page.body.querySelector('n-view-link-list')!
    const links = Array.from(list.querySelectorAll('a')).map(a => ({
      href: a.getAttribute('href'),
      text: a.textContent?.trim(),
      active: a.classList.contains('active'),
    }))

    expect(links).toEqual([
      { href: '/guide', text: 'Guide', active: false },
      { href: '/guide/install', text: 'Install', active: true },
      { href: '/about', text: 'About', active: false },
    ])
    expect(list.querySelectorAll('ul ul').length).toBe(1)

    page.root?.remove()
  })
})
