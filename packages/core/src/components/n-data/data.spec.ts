jest.mock('../../services/data/evaluate.worker')
jest.mock('../../services/common/logging')

import { newSpecPage } from '@stencil/core/testing'
import {
  commonState,
  commonStateDispose,
} from '../../services/common/state'
import {
  dataState,
  dataStateDispose,
} from '../../services/data/state'
import { Data } from './data'

describe('n-data', () => {
  afterEach(() => {
    commonStateDispose()
    dataStateDispose()
  })

  it('renders', async () => {
    const page = await newSpecPage({
      components: [Data],
      html: `<n-data></n-data>`,
    })
    expect(page.root).toEqualHtml(`
      <n-data>
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
      </n-data>
    `)

    expect(commonState.dataEnabled).toBeTruthy()

    page.root?.remove()
  })

  it('debug setting', async () => {
    const page = await newSpecPage({
      components: [Data],
      html: `<n-data debug></n-data>`,
    })
    expect(page.root).toEqualHtml(`
      <n-data debug="">
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
      </n-data>
    `)

    expect(dataState.debug).toBeTruthy()

    page.root?.remove()
  })

  it('timeout setting', async () => {
    const page = await newSpecPage({
      components: [Data],
      html: `<n-data provider-timeout="5"></n-data>`,
    })
    expect(page.root).toEqualHtml(`
      <n-data provider-timeout="5">
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
      </n-data>
    `)

    expect(dataState.providerTimeout).toBe(5)

    page.root?.remove()
  })

  it('sets runtime CDN versions and custom script URLs on dataState', async () => {
    const page = await newSpecPage({
      components: [Data],
      html: `<n-data
        expr-eval-version="2.1.0"
        expr-eval-src="https://cdn.example.com/expr-eval.min.js"
        jsonata-version="2.4.0"
        jsonata-src="https://cdn.example.com/jsonata.min.js"
      ></n-data>`,
    })

    expect(dataState.exprEvalVersion).toBe('2.1.0')
    expect(dataState.exprEvalSrc).toBe(
      'https://cdn.example.com/expr-eval.min.js',
    )
    expect(dataState.jsonataVersion).toBe('2.4.0')
    expect(dataState.jsonataSrc).toBe(
      'https://cdn.example.com/jsonata.min.js',
    )

    page.root?.remove()
  })

  it('preserves default CDN versions on dataState when props are omitted', async () => {
    const page = await newSpecPage({
      components: [Data],
      html: `<n-data></n-data>`,
    })

    expect(dataState.exprEvalVersion).toBe('3.0.3')
    expect(dataState.exprEvalSrc).toBeUndefined()
    expect(dataState.jsonataVersion).toBe('2.3.3')
    expect(dataState.jsonataSrc).toBeUndefined()

    page.root?.remove()
  })
})
