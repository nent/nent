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
    markdown = instance
    loadedSrc = scriptSrc
  }
  return markdown
}

/**
 * It renders markdown to HTML
 * @param {string} content - The markdown content to render
 * @param {string} scriptSrc - Optional CDN or self-hosted URL for remarkable.
 * @returns A promise that resolves to a string or undefined.
 */
export async function renderMarkdown(
  content: string,
  scriptSrc: string = DEFAULT_REMARKABLE_SRC,
): Promise<string | undefined> {
  return getMarkdown(scriptSrc || DEFAULT_REMARKABLE_SRC).render(
    content,
  )
}
