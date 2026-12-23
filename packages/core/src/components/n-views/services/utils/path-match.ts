/* istanbul ignore file */

import {
  LocationSegments,
  MatchOptions,
  MatchResults,
} from '../interfaces'
import { valueEqual } from './location'
import { Key, Path, pathToRegexp } from './path-regex'

interface CompileOptions {
  end: boolean
  strict: boolean
}

let cacheCount = 0
const patternCache: Record<string, any> = {}
const cacheLimit = 10000

// Memoized function for creating the path match regex
const compilePath = (
  pattern: Path,
  options: CompileOptions,
): { re: RegExp; keys: Key[] } => {
  const cacheKey = `${options.end}${options.strict}`
  const cache =
    patternCache[cacheKey] || (patternCache[cacheKey] = {})
  const cachePattern =
    typeof pattern === 'string'
      ? `s:${pattern}`
      : pattern instanceof RegExp
      ? `r:${pattern.source}:${pattern.flags}`
      : JSON.stringify(pattern)

  if (cache[cachePattern]) {
    return cache[cachePattern]
  }

  const keys: Key[] = []
  const re = pathToRegexp(pattern, keys, options)
  const compiledPattern = { re, keys }

  if (cacheCount < cacheLimit) {
    cache[cachePattern] = compiledPattern
    cacheCount += 1
  }

  return compiledPattern
}

/**
 * Public API for matching a URL pathname to a path pattern.
 */
export function matchPath(
  location: LocationSegments,
  options: MatchOptions = {},
): MatchResults | null {
  if (typeof options === 'string') {
    options = { path: options }
  }

  const { pathname } = location

  const { path = '/', exact = false, strict = false } = options
  const { re, keys } = compilePath(path, { end: exact, strict })
  const match = re.exec(pathname)

  if (!match) {
    return null
  }

  const url = match[0]
  const isExact = pathname === url

  if (exact && !isExact) {
    return null
  }

  const params: Record<string, string> = {}
  for (let i = 0; i < keys.length; i++) {
    params[keys[i].name] = match[i + 1]
  }

  const result: MatchResults = {
    path, // The path pattern used to match
    url: path === '/' && url === '' ? '/' : url, // The matched portion of the URL
    isExact, // Whether or not we matched exactly
    params,
  }

  if (isExact && keys.length > 0) {
    Object.assign(location.params, params)
  }

  return result
}

export const matchesAreEqual = (
  a: MatchResults | null,
  b: MatchResults | null,
) => {
  if (a === null && b === null) {
    return true
  }

  if (b === null) {
    return false
  }

  return (
    a &&
    b &&
    a.path === b.path &&
    a.url === b.url &&
    valueEqual(a.params, b.params)
  )
}
