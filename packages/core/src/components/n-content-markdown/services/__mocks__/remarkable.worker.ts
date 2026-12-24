/* istanbul ignore file */

import { Remarkable } from 'remarkable'
import { linkify } from 'remarkable/linkify'
export async function renderMarkdown(
  content: string,
  _scriptSrc?: string,
  liveExamples: boolean = false,
): Promise<string | undefined> {
  const markdown = new Remarkable({
    html: true,
    typographer: true,
    breaks: true,
  })
  markdown.use(linkify, {})
  var defaultLinkOpen = markdown.renderer.rules.link_open
  markdown.renderer.rules.link_open = (
    tokens: any,
    idx: number,
    options: any,
  ) => {
    if (tokens[idx].href.startsWith('http'))
      options.linkTarget = '_blank'
    else options.linkTarget = ''
    return defaultLinkOpen(tokens, idx, options)
  }
  const defaultFence = markdown.renderer.rules.fence
  markdown.renderer.rules.fence = (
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

  return markdown.render(content, { liveExamples })
}
