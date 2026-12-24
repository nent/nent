jest.mock('../../services/common/logging')
jest.mock('../../services/data/evaluate.worker')
jest.mock('../../services/data/jsonata.worker')
jest.mock('./services/remarkable.worker')

import { newSpecPage } from '@stencil/core/testing'
import { actionBus, eventBus } from '../../services/actions'
import {
  commonState,
  commonStateDispose,
} from '../../services/common/state'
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
import { ContentMarkdown } from './content-markdown'
import * as mermaidService from './services/mermaid'
import * as remarkableWorker from './services/remarkable.worker'

describe('n-content-markdown', () => {
  let session: InMemoryProvider

  commonState.dataEnabled = true
  beforeEach(() => {
    session = new InMemoryProvider()
    addDataProvider('session', session)
    commonState.dataEnabled = true
    commonState.routingEnabled = true
    commonState.elementsEnabled = true
  })

  afterEach(() => {
    actionBus.removeAllListeners()
    eventBus.removeAllListeners()
    jest.resetAllMocks()
    clearDataProviders()
    contentStateDispose()
    dataStateDispose()
    commonStateDispose()
  })

  it('renders', async () => {
    const page = await newSpecPage({
      components: [ContentMarkdown],
      html: `<n-content-markdown></n-content-markdown>`,
      supportsShadowDom: false,
    })
    expect(page.root).toEqualHtml(`
      <n-content-markdown hidden="">
      </n-content-markdown>
    `)

    eventBus.emit(ROUTE_EVENTS.RouteChanged, {})
    eventBus.emit(DATA_EVENTS.DataChanged, {})

    page.root?.remove()
  })

  it('renders, delayed enable', async () => {
    commonState.dataEnabled = false
    commonState.routingEnabled = false

    const page = await newSpecPage({
      components: [ContentMarkdown],
      html: `<n-content-markdown></n-content-markdown>`,
      supportsShadowDom: false,
    })
    expect(page.root).toEqualHtml(`
      <n-content-markdown hidden="">
      </n-content-markdown>
    `)

    commonState.dataEnabled = true
    commonState.routingEnabled = true

    eventBus.emit(ROUTE_EVENTS.RouteChanged, {})
    eventBus.emit(DATA_EVENTS.DataChanged, {})

    page.root?.remove()
  })

  it('renders markup from inline md', async () => {
    const page = await newSpecPage({
      components: [ContentMarkdown],
    })

    page.setContent(
      `<n-content-markdown>
        <script>
          # Hello
        </script>
       </n-content-markdown>`,
    )

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-markdown>
        <script>
          # Hello
        </script>
        <div class="rendered-content">
          <h1>
          Hello
          </h1>
        </div>
      </n-content-markdown>
    `)

    page.root?.remove()
  })

  it('renders empty markup from inline md', async () => {
    const page = await newSpecPage({
      components: [ContentMarkdown],
      html: `<n-content-markdown>
      <script>
      </script>
     </n-content-markdown>`,
    })

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-markdown>
        <script>
        </script>
        <div class="rendered-content"></div>
      </n-content-markdown>
    `)

    page.root?.remove()
  })

  it('renders markup from remote', async () => {
    const page = await newSpecPage({
      components: [ContentMarkdown],
    })

    page.win.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        ok: true,
        text: () => Promise.resolve(`# HI WORLD! `),
      }),
    )

    page.setContent(
      `<n-content-markdown src="fake.md"></n-content-markdown>`,
    )

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-markdown src="fake.md">
        <div class="rendered-content">
          <h1>
          HI WORLD!
          </h1>
        </div>
      </n-content-markdown>
    `)

    page.root?.remove()
  })

  it('handles erroring markup from remote', async () => {
    const page = await newSpecPage({
      components: [ContentMarkdown],
    })

    page.win.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        ok: true,
        text: () => Promise.reject('Error!'),
      }),
    )

    page.setContent(
      `<n-content-markdown src="fake.md"></n-content-markdown>`,
    )

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-markdown hidden="" src="fake.md">
       </n-content-markdown>
    `)

    page.root?.remove()
  })

  it('handles http error in markup from remote', async () => {
    const page = await newSpecPage({
      components: [ContentMarkdown],
    })

    page.win.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        status: 400,
        text: () => Promise.resolve('Error!'),
      }),
    )

    page.setContent(
      `<n-content-markdown src="fake.md"></n-content-markdown>`,
    )

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-markdown hidden="" src="fake.md">
       </n-content-markdown>
    `)

    page.root?.remove()
  })

  it('renders markup from remote, delayed', async () => {
    const page = await newSpecPage({
      components: [ContentMarkdown],
    })

    page.win.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        ok: true,
        text: () => Promise.resolve(`# HI WORLD! `),
      }),
    )

    // @ts-ignore
    page.win.Prism = {
      highlightAllUnder: jest.fn().mockImplementation(),
    }

    page.setContent(
      `<n-content-markdown defer-load src="fake.md"></n-content-markdown>`,
    )

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-markdown defer-load hidden="" src="fake.md">
       </n-content-markdown>
    `)

    const md = page.body.querySelector('n-content-markdown')
    md?.removeAttribute('defer-load')

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-markdown src="fake.md">
        <div class="rendered-content">
          <h1>
          HI WORLD!
          </h1>
        </div>
      </n-content-markdown>
    `)

    page.root?.remove()
  })

  it('renders markup conditionally', async () => {
    const page = await newSpecPage({
      components: [ContentMarkdown],
    })

    page.win.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        ok: true,
        text: () => Promise.resolve(`# HI WORLD! `),
      }),
    )

    await page.setContent(
      `<n-content-markdown when="false" src="fake.md"></n-content-markdown>`,
    )

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-markdown when="false" hidden="" src="fake.md">
      </n-content-markdown>
    `)

    const md = page.body.querySelector('n-content-markdown')
    md?.setAttribute('when', 'true')

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-markdown when="true" src="fake.md">
        <div class="rendered-content">
          <h1>
          HI WORLD!
          </h1>
        </div>
      </n-content-markdown>
    `)

    page.root?.remove()
  })

  it('renders markup conditionally, from data expression', async () => {
    const page = await newSpecPage({
      components: [ContentMarkdown],
    })

    page.win.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        ok: true,
        text: () => Promise.resolve(`# HI WORLD! `),
      }),
    )

    await page.setContent(
      `<n-content-markdown when="{{session:render}}" src="fake.md"></n-content-markdown>`,
    )

    expect(page.root).toEqualHtml(`
      <n-content-markdown when="{{session:render}}" hidden="" src="fake.md">
      </n-content-markdown>
    `)

    await session.set('render', 'true')
    eventBus.emit(DATA_EVENTS.DataChanged, {
      provider: 'session',
    })

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-markdown when="{{session:render}}" src="fake.md">
        <div class="rendered-content">
          <h1>
          HI WORLD!
          </h1>
        </div>
      </n-content-markdown>
    `)

    page.root?.remove()
  })

  it('renders tokens from data expression', async () => {
    const page = await newSpecPage({
      components: [ContentMarkdown],
    })

    await session.set('name', 'Jane')

    await page.setContent(
      `<n-content-markdown resolve-tokens>
        <script>
          # Hello {{session:name}}
        </script>
       </n-content-markdown>`,
    )

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
     <n-content-markdown resolve-tokens>
        <script>
          # Hello {{session:name}}
        </script>
        <div class="rendered-content">
          <h1>
          Hello Jane
          </h1>
        </div>
      </n-content-markdown>
    `)

    await session.set('name', 'John')
    eventBus.emit(DATA_EVENTS.DataChanged, {
      provider: 'session',
    })

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
     <n-content-markdown resolve-tokens>
        <script>
          # Hello {{session:name}}
        </script>
        <div class="rendered-content">
          <h1>
          Hello John
          </h1>
        </div>
      </n-content-markdown>
    `)

    page.root?.remove()
  })

  it('renders tokens from data expressions in remote markdown', async () => {
    const page = await newSpecPage({
      components: [ContentMarkdown],
    })

    page.win.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        ok: true,
        text: () => Promise.resolve(`# HI {{session:name}}! `),
      }),
    )

    await session.set('name', 'Jane')

    await page.setContent(
      `<n-content-markdown resolve-tokens src="fake.md"></n-content-markdown>`,
    )

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
     <n-content-markdown resolve-tokens src="fake.md">
        <div class="rendered-content">
          <h1>
          HI Jane!
          </h1>
        </div>
      </n-content-markdown>
    `)

    await session.set('name', 'John')
    eventBus.emit(DATA_EVENTS.DataChanged, {
      provider: 'session',
    })

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
     <n-content-markdown resolve-tokens src="fake.md">
        <div class="rendered-content">
          <h1>
          HI John!
          </h1>
        </div>
      </n-content-markdown>
    `)

    page.root?.remove()
  })

  it('renders markup from JSON, using a data expression', async () => {
    const page = await newSpecPage({
      components: [ContentMarkdown],
    })

    page.win.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        ok: true,
        text: () => Promise.resolve(`{ "data": "# HI WORLD! "}`),
      }),
    )

    await page.setContent(
      `<n-content-markdown json="data" src="fake.json"></n-content-markdown>`,
    )

    expect(page.root).toEqualHtml(`
      <n-content-markdown json="data" src="fake.json">
        <div class="rendered-content">
          <h1>
          HI WORLD!
          </h1>
        </div>
      </n-content-markdown>
    `)

    page.root?.remove()
  })

  it('renders URLs as external links', async () => {
    const page = await newSpecPage({
      components: [ContentMarkdown],
      html: `
      <n-content-markdown>
        <script>https://google.com</script>
     </n-content-markdown>`,
    })

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-markdown>
        <script>https://google.com</script>
        <div class="rendered-content">
         <p>
          <a href="https://google.com" target="_blank">https://google.com</a>
         </p>
        </div>
      </n-content-markdown>
    `)

    page.root?.remove()
  })

  it('keeps data subscription active when dataEnabled turns on after mount and cleans up on disconnect', async () => {
    commonState.dataEnabled = false

    const page = await newSpecPage({
      components: [ContentMarkdown],
    })

    await session.set('name', 'Jane')

    await page.setContent(
      `<n-content-markdown resolve-tokens>
        <script>
          # Hello {{session:name}}
        </script>
       </n-content-markdown>`,
    )

    await page.waitForChanges()

    commonState.dataEnabled = true

    eventBus.emit(DATA_EVENTS.DataChanged, {
      provider: 'session',
    })

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-markdown resolve-tokens>
        <script>
          # Hello {{session:name}}
        </script>
        <div class="rendered-content">
          <h1>
          Hello Jane
          </h1>
        </div>
      </n-content-markdown>
    `)

    await session.set('name', 'John')
    eventBus.emit(DATA_EVENTS.DataChanged, {
      provider: 'session',
    })

    await page.waitForChanges()

    expect(page.root).toEqualHtml(`
      <n-content-markdown resolve-tokens>
        <script>
          # Hello {{session:name}}
        </script>
        <div class="rendered-content">
          <h1>
          Hello John
          </h1>
        </div>
      </n-content-markdown>
    `)

    expect(eventBus.events[DATA_EVENTS.DataChanged]?.length).toBe(1)

    page.root?.remove()

    expect(eventBus.events[DATA_EVENTS.DataChanged]?.length).toBe(0)
  })

  it('cleans up state subscription if disconnected before dataEnabled turns on', async () => {
    commonState.dataEnabled = false

    const page = await newSpecPage({
      components: [ContentMarkdown],
      html: `<n-content-markdown resolve-tokens>
        <script>
          # Hello {{session:name}}
        </script>
       </n-content-markdown>`,
    })

    await page.waitForChanges()

    page.root?.remove()

    commonState.dataEnabled = true

    expect(
      eventBus.events[DATA_EVENTS.DataChanged]?.length || 0,
    ).toBe(0)
  })

  it('forwards remarkable-version and remarkable-src to renderMarkdown', async () => {
    const spy = jest.spyOn(remarkableWorker, 'renderMarkdown')
    try {
      const page = await newSpecPage({
        components: [ContentMarkdown],
        html: `<n-content-markdown remarkable-version="2.0.2">
          <script># Hello</script>
        </n-content-markdown>`,
      })
      await page.waitForChanges()

      expect(spy).toHaveBeenCalledWith(
        '# Hello',
        'https://cdn.jsdelivr.net/npm/remarkable@2.0.2/dist/remarkable.min.js',
      )
      page.root?.remove()

      spy.mockClear()

      const customPage = await newSpecPage({
        components: [ContentMarkdown],
        html: `<n-content-markdown remarkable-version="2.0.2" remarkable-src="https://cdn.example.com/remarkable.min.js">
          <script># Hello</script>
        </n-content-markdown>`,
      })
      await customPage.waitForChanges()

      expect(spy).toHaveBeenCalledWith(
        '# Hello',
        'https://cdn.example.com/remarkable.min.js',
      )
      customPage.root?.remove()
    } finally {
      spy.mockRestore()
    }
  })

  it('forwards jsonata-version, jsonata-src, and dataState fallback to filterData', async () => {
    const spy = jest.spyOn(jsonataWorker, 'filterData')
    try {
      const fetchJson = () =>
        Promise.resolve({
          ok: true,
          text: () => Promise.resolve(`{ "data": "# HI" }`),
        })

      // dataState fallback
      dataState.jsonataVersion = '2.4.0'
      const page1 = await newSpecPage({
        components: [ContentMarkdown],
      })
      page1.win.fetch = jest.fn().mockImplementation(fetchJson)
      await page1.setContent(
        `<n-content-markdown json="data" src="fake1.json"></n-content-markdown>`,
      )
      expect(spy).toHaveBeenCalledWith(
        'data',
        { data: '# HI' },
        'https://cdn.jsdelivr.net/npm/jsonata@2.4.0/jsonata.min.js',
      )
      page1.root?.remove()

      // component jsonata-version overrides dataState.jsonataVersion
      spy.mockClear()
      const page2 = await newSpecPage({
        components: [ContentMarkdown],
      })
      page2.win.fetch = jest.fn().mockImplementation(fetchJson)
      await page2.setContent(
        `<n-content-markdown json="data" src="fake2.json" jsonata-version="2.1.0"></n-content-markdown>`,
      )
      expect(spy).toHaveBeenCalledWith(
        'data',
        { data: '# HI' },
        'https://cdn.jsdelivr.net/npm/jsonata@2.1.0/jsonata.min.js',
      )
      page2.root?.remove()

      // component jsonata-src overrides jsonata-version and dataState.jsonataSrc
      spy.mockClear()
      dataState.jsonataSrc = 'https://app.example.com/jsonata.min.js'
      const page3 = await newSpecPage({
        components: [ContentMarkdown],
      })
      page3.win.fetch = jest.fn().mockImplementation(fetchJson)
      await page3.setContent(
        `<n-content-markdown json="data" src="fake3.json" jsonata-version="2.1.0" jsonata-src="https://cdn.example.com/jsonata.min.js"></n-content-markdown>`,
      )
      expect(spy).toHaveBeenCalledWith(
        'data',
        { data: '# HI' },
        'https://cdn.example.com/jsonata.min.js',
      )
      page3.root?.remove()
    } finally {
      spy.mockRestore()
    }
  })

  it('prepares and renders fenced mermaid blocks lazily with mermaid-version and mermaid-src', async () => {
    const mermaidRenderMock = jest.fn().mockResolvedValue({
      svg: '<svg class="mock-mermaid"><g></g></svg>',
    })
    const mermaidInitMock = jest.fn()
    const renderSpy = jest.spyOn(
      mermaidService,
      'renderMermaidDiagrams',
    )

    try {
      const page = await newSpecPage({
        components: [ContentMarkdown],
      })
      ;(page.win as any).mermaid = {
        initialize: mermaidInitMock,
        render: mermaidRenderMock,
      }
      await page.setContent(
        `<n-content-markdown mermaid-version="11.3.0">
          <script>
            \`\`\`mermaid
            graph TD;
              a --> b
            \`\`\`
          </script>
        </n-content-markdown>`,
      )
      await page.waitForChanges()
      await Promise.resolve()

      expect(renderSpy).toHaveBeenCalledWith(
        expect.any(Object),
        'https://cdn.jsdelivr.net/npm/mermaid@11.3.0/dist/mermaid.min.js',
        false,
      )
      expect(mermaidInitMock).toHaveBeenCalled()
      expect(mermaidRenderMock).toHaveBeenCalledWith(
        expect.stringMatching(/^nent-mermaid-\d+$/),
        expect.stringContaining('a --> b'),
      )

      const mermaidDiv = page.root?.querySelector('.mermaid')
      expect(mermaidDiv).not.toBeNull()
      expect(
        mermaidDiv?.querySelector('svg.mock-mermaid'),
      ).not.toBeNull()

      page.root?.remove()
    } finally {
      renderSpy.mockRestore()
      mermaidService.resetMermaidLoader()
    }
  })

  it('does not load mermaid when markdown has no mermaid blocks', async () => {
    const renderSpy = jest.spyOn(
      mermaidService,
      'renderMermaidDiagrams',
    )
    try {
      const page = await newSpecPage({
        components: [ContentMarkdown],
        html: `<n-content-markdown>
          <script># Regular heading</script>
        </n-content-markdown>`,
      })
      await page.waitForChanges()
      await Promise.resolve()

      expect(renderSpy).not.toHaveBeenCalled()
      page.root?.remove()
    } finally {
      renderSpy.mockRestore()
    }
  })

  it('resolves tokens when data is enabled late, without a data event', async () => {
    commonState.dataEnabled = false
    await session.set('name', 'Jane')
    const page = await newSpecPage({
      components: [ContentMarkdown],
      html: `<n-content-markdown resolve-tokens>
        <script>
          # Hello {{session:name}}
        </script>
       </n-content-markdown>`,
    })
    await page.waitForChanges()

    commonState.dataEnabled = true
    await page.waitForChanges()

    expect(
      page.root!.querySelector('.rendered-content')!.textContent,
    ).toContain('Hello Jane')
    page.root?.remove()
  })

  it('evaluates its predicate when data is enabled late, without a data event', async () => {
    commonState.dataEnabled = false
    await session.set('show', 'true')
    const page = await newSpecPage({
      components: [ContentMarkdown],
      html: `<n-content-markdown when="{{session:show}} == 'true'">
        <script>
          # Hello
        </script>
       </n-content-markdown>`,
    })
    await page.waitForChanges()
    expect(page.root).toHaveAttribute('hidden')

    commonState.dataEnabled = true
    await page.waitForChanges()

    expect(page.root).not.toHaveAttribute('hidden')
    page.root?.remove()
  })

  it('renders live HTML previews above fenced html live blocks only when live-examples is enabled', async () => {
    const md = [
      '```html live',
      '<div class="demo-chip">Hello Live</div>',
      '```',
      '',
      '```html',
      '<div class="static-only">Code Only</div>',
      '```',
    ].join('\n')

    const offPage = await newSpecPage({
      components: [ContentMarkdown],
    })
    offPage.win.fetch = jest.fn().mockResolvedValue({
      ok: true,
      text: () => Promise.resolve(md),
    })
    await offPage.setContent(
      `<n-content-markdown src="demo.md"></n-content-markdown>`,
    )
    await offPage.waitForChanges()
    expect(offPage.root?.querySelector('.live-example')).toBeNull()
    offPage.root?.remove()

    const onPage = await newSpecPage({
      components: [ContentMarkdown],
    })
    onPage.win.fetch = jest.fn().mockResolvedValue({
      ok: true,
      text: () => Promise.resolve(md),
    })
    await onPage.setContent(
      `<n-content-markdown live-examples src="demo.md"></n-content-markdown>`,
    )
    await onPage.waitForChanges()

    const previews = onPage.root?.querySelectorAll('.live-example')
    expect(previews?.length).toBe(1)
    expect(
      previews?.[0]?.querySelector('.live-example-body .demo-chip')
        ?.textContent,
    ).toBe('Hello Live')
    const codeBlocks = onPage.root?.querySelectorAll('pre > code')
    expect(codeBlocks?.length).toBe(2)
    expect(codeBlocks?.[0]?.classList.contains('live')).toBe(false)
    expect(codeBlocks?.[0]?.classList.contains('language-html')).toBe(
      true,
    )
    onPage.root?.remove()
  })

  it('sanitizes executable scripts, inline event handlers, and unsafe URLs in live-examples while keeping data scripts', async () => {
    const md = [
      '```html live',
      '<n-app>',
      '  <n-data><n-data-session></n-data-session></n-data>',
      '  <script>window.__xss = true</script>',
      '  <script src="https://evil.example/payload.js"></script>',
      '  <iframe src="https://evil.example/frame"></iframe>',
      '  <img src="x" onerror="alert(1)" alt="avatar" />',
      '  <a id="unsafe-link" href="javascript:alert(1)">Bad Link</a>',
      '  <a id="data-link" href="data:text/html,<script>alert(1)</script>">Data Link</a>',
      '  <a id="safe-link" href="/components">Good Link</a>',
      '  <n-content-template>',
      '    <script type="application/json">{"role":"Admin"}</script>',
      '    <template><button onclick="alert(1)">{{data:role}}</button></template>',
      '  </n-content-template>',
      '</n-app>',
      '```',
    ].join('\n')

    const page = await newSpecPage({
      components: [ContentMarkdown],
    })
    page.win.fetch = jest.fn().mockResolvedValue({
      ok: true,
      text: () => Promise.resolve(md),
    })
    await page.setContent(
      `<n-content-markdown live-examples src="xss.md"></n-content-markdown>`,
    )
    await page.waitForChanges()

    const body = page.root?.querySelector('.live-example-body')
    expect(body).not.toBeNull()
    expect(body?.querySelector('n-app')).toBeNull()
    expect(body?.querySelector('n-data')).toBeNull()
    expect(body?.querySelector('iframe')).toBeNull()

    const scripts = body?.querySelectorAll('script')
    expect(scripts?.length).toBe(1)
    expect(scripts?.[0]?.getAttribute('type')).toBe(
      'application/json',
    )

    const img = body?.querySelector('img')
    expect(img?.hasAttribute('onerror')).toBe(false)
    expect(img?.getAttribute('alt')).toBe('avatar')

    const unsafeLink = body?.querySelector('#unsafe-link')
    expect(unsafeLink?.hasAttribute('href')).toBe(false)

    const dataLink = body?.querySelector('#data-link')
    expect(dataLink?.hasAttribute('href')).toBe(false)

    const safeLink = body?.querySelector('#safe-link')
    expect(safeLink?.getAttribute('href')).toBe('/components')

    const innerTpl = body?.querySelector(
      'n-content-template > template',
    ) as HTMLTemplateElement | null
    expect(innerTpl?.innerHTML).toBe('<button>{{data:role}}</button>')

    page.root?.remove()
  })
})
