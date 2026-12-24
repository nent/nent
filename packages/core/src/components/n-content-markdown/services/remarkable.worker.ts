/* istanbul ignore file */

import type { Remarkable as RemarkableType } from 'remarkable'

const DEFAULT_REMARKABLE_SRC =
  'https://cdn.jsdelivr.net/npm/remarkable@2.0.1/dist/remarkable.min.js'

const EXTERNAL_HTTP_RE = /^https?:\/\//i

/**
 * Ensures external anchor opening tags include `rel="noopener noreferrer"`
 * without clobbering existing `rel` tokens or other attributes.
 */
function ensureExternalRel(tag: string): string {
  const relMatch = tag.match(/\brel=(["'])([^"']*)\1/i)
  if (relMatch) {
    const tokens = relMatch[2].split(/\s+/).filter(Boolean)
    const lower = new Set(tokens.map(token => token.toLowerCase()))
    if (!lower.has('noopener')) tokens.push('noopener')
    if (!lower.has('noreferrer')) tokens.push('noreferrer')
    return tag.replace(
      relMatch[0],
      `rel=${relMatch[1]}${tokens.join(' ')}${relMatch[1]}`,
    )
  }
  return tag.replace(/>$/, ' rel="noopener noreferrer">')
}

let loadedSrc: string | null = null
let markdown: RemarkableType | null = null

function getMarkdown(scriptSrc: string): RemarkableType {
  if (markdown == null || loadedSrc !== scriptSrc) {
    ;(self as any).importScripts(scriptSrc)
    const { Remarkable, linkify } = (self as any).remarkable
    const instance: RemarkableType = new Remarkable({
      html: true,
      typographer: true,
      breaks: true,
    })
    instance.use(linkify, {})
    const defaultLinkOpen = instance.renderer.rules.link_open
    instance.renderer.rules.link_open = (
      tokens,
      idx,
      options,
      env,
    ) => {
      const href = tokens[idx]?.href
      const isExternal =
        typeof href === 'string' && EXTERNAL_HTTP_RE.test(href)
      const linkOptions = isExternal
        ? { ...options, linkTarget: '_blank' }
        : options
      const rendered = defaultLinkOpen(tokens, idx, linkOptions, env)
      return isExternal ? ensureExternalRel(rendered) : rendered
    }
    const defaultFence = instance.renderer.rules.fence
    instance.renderer.rules.fence = (
      tokens: any,
      idx: number,
      options: any,
      env: any,
      selfRenderer: any,
    ) => {
      const token = tokens[idx]
      const rawParams =
        typeof token?.params === 'string' ? token.params.trim() : ''
      const parts = rawParams ? rawParams.split(' ').filter(Boolean) : []
      if (
        env?.liveExamples &&
        parts[0]?.toLowerCase() === 'html' &&
        parts.slice(1).some((p: string) => p.toLowerCase() === 'live')
      ) {
        const htmlSource =
          typeof token.content === 'string' ? token.content.trim() : ''
        if (htmlSource) {
          const prevParams = token.params
          token.params = parts
            .filter((p: string) => p.toLowerCase() !== 'live')
            .join(' ')
          const renderedCode = defaultFence(
            tokens,
            idx,
            options,
            env,
            selfRenderer,
          )
          token.params = prevParams
          const codeBlock = renderedCode.startsWith('<pre>')
            ? `<pre class="live-example-code">${renderedCode.slice(5)}`
            : renderedCode
          return (
            '<div class="live-example">' +
            '<div class="live-example-header">Live Preview</div>' +
            `<div class="live-example-body"><template class="live-example-template">${htmlSource}</template></div>` +
            '</div>' +
            codeBlock
          )
        }
      }
      return defaultFence(tokens, idx, options, env, selfRenderer)
    }
    markdown = instance
    loadedSrc = scriptSrc
  }
  return markdown
}

/**
 * It renders markdown to HTML
 * @param {string} content - The markdown content to render
 * @param {string} scriptSrc - Optional CDN or self-hosted URL for remarkable.
 * @param {boolean} liveExamples - When true, emits inert live preview templates for `html live` fences.
 * @returns A promise that resolves to a string or undefined.
 */
export async function renderMarkdown(
  content: string,
  scriptSrc: string = DEFAULT_REMARKABLE_SRC,
  liveExamples: boolean = false,
): Promise<string | undefined> {
  return getMarkdown(scriptSrc || DEFAULT_REMARKABLE_SRC).render(
    content,
    { liveExamples },
  )
}
