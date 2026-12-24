const BLOCKED_TAGS = new Set([
  'applet',
  'base',
  'embed',
  'frame',
  'frameset',
  'iframe',
  'link',
  'meta',
  'object',
])

const SAFE_DATA_SCRIPT_TYPES = new Set([
  'application/json',
  'text/markdown',
  'text/plain',
])

const URL_ATTRIBUTES = new Set([
  'action',
  'formaction',
  'href',
  'poster',
  'src',
  'xlink:href',
])

function isUnsafeUrl(value: string): boolean {
  let normalized = ''
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i)
    if (code > 0x20) {
      normalized += value[i].toLowerCase()
    }
  }
  return (
    normalized.startsWith('javascript:') ||
    normalized.startsWith('vbscript:') ||
    normalized.startsWith('data:text/html')
  )
}

function sanitizePreviewSubtree(root: ParentNode) {
  const elements = Array.from(root.querySelectorAll('*'))
  elements.forEach(el => {
    const tag = el.tagName.toLowerCase()

    if (BLOCKED_TAGS.has(tag)) {
      el.parentNode?.removeChild(el)
      return
    }

    if (tag === 'script') {
      const scriptType = (el.getAttribute('type') || '')
        .trim()
        .toLowerCase()
      if (
        el.hasAttribute('src') ||
        !SAFE_DATA_SCRIPT_TYPES.has(scriptType)
      ) {
        el.parentNode?.removeChild(el)
        return
      }
    }

    Array.from(el.attributes).forEach(attr => {
      const attrName = attr.name.toLowerCase()
      if (attrName.startsWith('on') || attrName === 'srcdoc') {
        el.removeAttribute(attr.name)
        return
      }
      if (URL_ATTRIBUTES.has(attrName) && isUnsafeUrl(attr.value)) {
        el.removeAttribute(attr.name)
      }
    })

    if (tag === 'template') {
      const tpl = el as HTMLTemplateElement
      if (tpl.content) {
        sanitizePreviewSubtree(tpl.content)
      }
    }
  })
}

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
 * Sanitizes and activates `.live-example-body` containers emitted by the
 * markdown renderer for fenced `html live` code blocks.
 *
 * Preview markup arrives inside an inert `<template class="live-example-template">`
 * so scripts, inline event handlers, and unsafe URLs are stripped from the
 * `DocumentFragment` before mounting into the live preview container.
 */
export function prepareLiveExamples(container: HTMLElement): number {
  const previewBodies = Array.from(
    container.querySelectorAll<HTMLElement>('.live-example-body'),
  )

  previewBodies.forEach(body => {
    const tpl = body.querySelector<HTMLTemplateElement>(
      'template.live-example-template',
    )
    if (tpl) {
      if (tpl.content) {
        sanitizePreviewSubtree(tpl.content)
        body.insertBefore(tpl.content, tpl)
      }
      tpl.parentNode?.removeChild(tpl)
    }
    sanitizePreviewSubtree(body)
    sanitizePreviewShellTags(body)
  })

  return previewBodies.length
}
