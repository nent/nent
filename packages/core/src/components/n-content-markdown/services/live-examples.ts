function sanitizePreviewShellTags(previewBody: HTMLElement) {
  // Unwrap singleton <n-app> wrappers so inner elements still mount cleanly
  // inside an already-running NENT application.
  Array.from(previewBody.querySelectorAll('n-app')).forEach(appEl => {
    const parent = appEl.parentNode
    if (!parent) return
    while (appEl.firstChild) {
      parent.insertBefore(appEl.firstChild, appEl)
    }
    parent.removeChild(appEl)
  })

  // Remove duplicate global service tags that are already active on the page
  Array.from(
    previewBody.querySelectorAll(
      'n-data, n-data-session, n-data-storage, n-elements',
    ),
  ).forEach(el => {
    el.parentNode?.removeChild(el)
  })

  // Strip standalone <n-app-theme> tags without `display` so previews do not
  // register duplicate body class observers
  Array.from(previewBody.querySelectorAll('n-app-theme')).forEach(
    el => {
      if (!el.hasAttribute('display')) {
        el.parentNode?.removeChild(el)
      }
    },
  )
}

/**
 * Finds fenced `html live` code blocks (`pre > code.language-html.live`),
 * inserts a `.live-example` preview container directly before each `<pre>`,
 * and normalizes the `<code>` class back to `language-html` for syntax highlighting.
 */
export function prepareLiveExamples(container: HTMLElement): number {
  const liveBlocks = Array.from(
    container.querySelectorAll<HTMLElement>(
      'pre > code.language-html.live',
    ),
  )
  let count = 0

  liveBlocks.forEach(code => {
    const pre = code.parentElement
    const htmlSource = code.textContent?.trim() || ''
    if (!pre || !pre.parentNode || !htmlSource) return

    code.classList.remove('live')

    const wrapper = container.ownerDocument.createElement('div')
    wrapper.className = 'live-example'

    const header = container.ownerDocument.createElement('div')
    header.className = 'live-example-header'
    header.textContent = 'Live Preview'

    const body = container.ownerDocument.createElement('div')
    body.className = 'live-example-body'
    body.innerHTML = htmlSource
    sanitizePreviewShellTags(body)

    wrapper.appendChild(header)
    wrapper.appendChild(body)

    pre.classList.add('live-example-code')
    pre.parentNode.insertBefore(wrapper, pre)
    count++
  })

  return count
}
