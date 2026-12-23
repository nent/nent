export const DEFAULT_EXPR_EVAL_VERSION = '3.0.3'
export const DEFAULT_JSONATA_VERSION = '2.3.3'
export const DEFAULT_REMARKABLE_VERSION = '2.0.1'
export const DEFAULT_HOWLER_VERSION = '2.2.4'
export const DEFAULT_VIDEOJS_VERSION = '10.10.0'
export const DEFAULT_MERMAID_VERSION = '11.17.2'

const CDN_BASE_URL = 'https://cdn.jsdelivr.net/npm'
const SAFE_VERSION_RE = /^[0-9A-Za-z._-]+$/

/**
 * Resolves a runtime script URL for a CDN-loaded dependency.
 * Returns `customSrc` (trimmed) when provided; otherwise builds a pinned
 * jsDelivr URL after validating `version` against safe characters.
 */
export function resolveCdnScriptSrc(
  pkg: string,
  version: string,
  filePath: string,
  customSrc?: string,
): string {
  const trimmedCustom = customSrc?.trim()
  if (trimmedCustom) return trimmedCustom

  const trimmedVersion = (version ?? '').trim()
  if (!SAFE_VERSION_RE.test(trimmedVersion)) {
    throw new Error(
      `Invalid CDN version "${version}" for package "${pkg}". Versions must match ${SAFE_VERSION_RE.source}.`,
    )
  }

  return `${CDN_BASE_URL}/${pkg}@${trimmedVersion}/${filePath}`
}

export function getExprEvalSrc(
  src?: string,
  version: string = DEFAULT_EXPR_EVAL_VERSION,
): string {
  return resolveCdnScriptSrc(
    'expr-eval-fork',
    version,
    'dist/bundle.min.js',
    src,
  )
}

export function getJsonataSrc(
  src?: string,
  version: string = DEFAULT_JSONATA_VERSION,
): string {
  return resolveCdnScriptSrc(
    'jsonata',
    version,
    'jsonata.min.js',
    src,
  )
}

export function getRemarkableSrc(
  src?: string,
  version: string = DEFAULT_REMARKABLE_VERSION,
): string {
  return resolveCdnScriptSrc(
    'remarkable',
    version,
    'dist/remarkable.min.js',
    src,
  )
}

export function getHowlerSrc(
  src?: string,
  version: string = DEFAULT_HOWLER_VERSION,
): string {
  return resolveCdnScriptSrc(
    'howler',
    version,
    'dist/howler.core.min.js',
    src,
  )
}

export function getMermaidSrc(
  src?: string,
  version: string = DEFAULT_MERMAID_VERSION,
): string {
  return resolveCdnScriptSrc(
    'mermaid',
    version,
    'dist/mermaid.min.js',
    src,
  )
}

export function getVideojsSrc(
  src?: string,
  version: string = DEFAULT_VIDEOJS_VERSION,
  preset: string = 'video',
): string {
  const trimmedCustom = src?.trim()
  if (trimmedCustom) return trimmedCustom

  const trimmedPreset = (preset ?? 'video').trim()
  if (!SAFE_VERSION_RE.test(trimmedPreset)) {
    throw new Error(
      `Invalid Video.js preset "${preset}". Presets must match ${SAFE_VERSION_RE.source}.`,
    )
  }

  return resolveCdnScriptSrc(
    '@videojs/cdn',
    version,
    `${trimmedPreset}.js`,
  )
}
