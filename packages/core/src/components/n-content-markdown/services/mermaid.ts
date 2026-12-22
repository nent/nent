import { warn } from '../../../services/common/logging'

export interface MermaidApi {
  initialize: (config: Record<string, unknown>) => void
  render: (
    id: string,
    definition: string,
  ) => Promise<
    | string
    | {
        svg: string
        bindFunctions?: (element: Element) => void
      }
  >
}

const scriptLoadPromises = new Map<string, Promise<MermaidApi | null>>()
let diagramIdCounter = 0

function getGlobalMermaid(): MermaidApi | null {
  const win = window as unknown as { mermaid?: MermaidApi }
  return win.mermaid || null
}

/**
 * Replaces fenced `mermaid` code blocks in `container` with `.mermaid`
 * placeholder elements before syntax highlighters (such as Prism) run.
 * Returns the number of mermaid blocks prepared.
 */
export function prepareMermaidBlocks(container: HTMLElement): number {
  const codeBlocks = Array.from(
    container.querySelectorAll(
      'pre > code.language-mermaid, pre > code.mermaid',
    ),
  )
  let count = 0

  codeBlocks.forEach(code => {
    const pre = code.parentElement
    const source = code.textContent?.trim() || ''
    if (!pre || !source) return

    const wrapper = document.createElement('div')
    wrapper.className = 'mermaid'
    wrapper.setAttribute('data-mermaid-source', source)
    wrapper.textContent = source
    pre.parentNode?.replaceChild(wrapper, pre)
    count++
  })

  return count
}

/**
 * Lazy-loads Mermaid from the given CDN or self-hosted script URL.
 * Only executes when a markdown document contains a `mermaid` fenced code block.
 */
export function loadMermaid(
  scriptSrc: string,
): Promise<MermaidApi | null> {
  const existing = getGlobalMermaid()
  if (existing) return Promise.resolve(existing)

  const cached = scriptLoadPromises.get(scriptSrc)
  if (cached) return cached

  if (typeof document === 'undefined' || !document.head) {
    return Promise.resolve(null)
  }

  const promise = new Promise<MermaidApi | null>(resolve => {
    const script = document.createElement('script')
    script.src = scriptSrc
    script.async = true
    script.onload = () => {
      resolve(getGlobalMermaid())
    }
    script.onerror = () => {
      scriptLoadPromises.delete(scriptSrc)
      warn(`n-content-markdown: failed to load mermaid from ${scriptSrc}`)
      resolve(null)
    }
    document.head.appendChild(script)
  })

  scriptLoadPromises.set(scriptSrc, promise)
  return promise
}

/**
 * Renders `.mermaid[data-mermaid-source]` blocks within `container` into SVG
 * using Mermaid loaded at runtime from `scriptSrc`.
 */
export async function renderMermaidDiagrams(
  container: HTMLElement,
  scriptSrc: string,
  force: boolean = false,
): Promise<void> {
  const nodes = Array.from(
    container.querySelectorAll<HTMLElement>('.mermaid[data-mermaid-source]'),
  ).filter(node => force || !node.hasAttribute('data-mermaid-rendered'))
  if (!nodes.length) return

  const mermaid = await loadMermaid(scriptSrc)
  if (!mermaid) return

  const isDark =
    document.body?.classList.contains('dark') ||
    document.documentElement?.classList.contains('dark')

  mermaid.initialize({
    startOnLoad: false,
    theme: isDark ? 'dark' : 'default',
    securityLevel: 'strict',
  })

  for (const wrapper of nodes) {
    const source = wrapper.getAttribute('data-mermaid-source')?.trim()
    if (!source) continue
    try {
      const id = `nent-mermaid-${++diagramIdCounter}`
      const result = await mermaid.render(id, source)
      if (typeof result === 'string') {
        wrapper.innerHTML = result
      } else if (result?.svg) {
        wrapper.innerHTML = result.svg
        result.bindFunctions?.(wrapper)
      }
      wrapper.setAttribute('data-mermaid-rendered', 'true')
    } catch (err) {
      warn(`n-content-markdown: failed to render mermaid diagram. ${err}`)
    }
  }
}

export function resetMermaidLoader() {
  scriptLoadPromises.clear()
}
