import {
  commonState,
  escapeHtml,
  getPropertyValue,
  isJson,
  isNotValue,
  isObject,
  isString,
  isValue,
  requireValue,
  warn,
} from '../common'
import { getDataProvider } from './factory'
import { DataItemProvider } from './providers/item'

const tokenPattern =
  /\{\{([\w-]*):(\w*)((?:\[\d+\]|\.)[\w.\-\]]+)?(?:\?([\w.-]*))?\}\}/
const escapeStringsRegex = /['"]?([a-z/][\w-/?.]+)['"]?/gi

// Matches the complete open tag, so its own attributes aren't seen as content
const rawTextOpenRegex =
  /<(script|style)\b(?:"[^"]*"|'[^']*'|[^'">])*>/gi

/**
 * Entities aren't decoded inside of script & style tags, so values placed there
 * need different handling than those placed in regular markup.
 * @param {string} html - The markup containing the token
 * @param {number} index - The position of the token
 * @returns true if the position is between the open and close tags
 */
function isInRawTextElement(html: string, index: number) {
  const opened = [
    ...html.slice(0, index).matchAll(rawTextOpenRegex),
  ].pop()
  if (!opened) return false
  const close = `</${opened[1].toLowerCase()}`
  return html.toLowerCase().indexOf(close, opened.index) > index
}

/**
 * If the value is a string, and it contains a token, return true, otherwise return false.
 * @param {string} value - The string to check for tokens
 * @returns A boolean value.
 */
export function hasToken(value: string) {
  return value ? tokenPattern.test(value) : false
}

/**
 * This function replaces all tokens: (ie `{{provider:key}}`) values with the actual values
 * from the expressed provider & key. This is used by {evaluateExpression}
 * before it is sent to {evaluate} for calculation.
 *
 * @export resolveTokens
 * @param {string} textWithTokens
 * @param {boolean} [forExpression] - Quote values for use in an expression
 * @param {*} [data] - The item used to resolve `{{data:key}}` tokens
 * @param {boolean} [forHtml] - Escape values, because the result is rendered as
 * HTML. Triple-braces, `{{{provider:key}}}`, opt-out for trusted markup.
 * @return {*}  {(Promise<string|null>)}
 */
export async function resolveTokens(
  textWithTokens: string,
  forExpression: boolean = false,
  data?: any,
  forHtml: boolean = false,
): Promise<string> {
  requireValue(textWithTokens, 'valueExpression')
  if (!commonState.dataEnabled) {
    warn(`Data-services are not enabled. Tokens are not resolved.`)
    return textWithTokens
  }

  if (textWithTokens === '') {
    return textWithTokens
  }

  // If this expression doesn't match, leave it alone
  if (!hasToken(textWithTokens)) {
    return textWithTokens
  }

  const itemProvider =
    data != undefined && data != null
      ? new DataItemProvider(data)
      : null

  // Replace each match
  const tokenRegEx = new RegExp(tokenPattern.source, 'g')
  let match: RegExpExecArray | null
  let result = ''
  let position = 0

  while ((match = tokenRegEx.exec(textWithTokens))) {
    let start = match.index
    let end = start + match[0].length
    const providerKey = match[1]
    const dataKey = match[2]
    const propKey = match[3] || ''
    const defaultValue = match[4] || null

    const provider =
      providerKey.toLowerCase() === 'data' && itemProvider
        ? itemProvider
        : await getDataProvider(providerKey)

    if (provider == null && !forExpression) continue

    let value = await provider?.get(dataKey)
    if (value == undefined) value = defaultValue

    if (propKey && isValue(value)) {
      const object = isJson(value) ? JSON.parse(value!) : value
      let resolved = getPropertyValue(object, propKey, defaultValue)

      value = isString(resolved)
        ? resolved
        : isObject(resolved)
          ? JSON.stringify(resolved)
          : `${resolved}`
    }

    let replacement = isObject(value)
      ? JSON.stringify(value).split('"').join("'")
      : value?.toString() || ''
    if (forExpression && !isObject(value)) {
      if (isNotValue(value) || value === '') replacement = 'null'
      else
        replacement = replacement!.replace(escapeStringsRegex, `'$1'`)
    }

    if (forHtml) {
      const isRaw =
        textWithTokens[start - 1] === '{' && textWithTokens[end] === '}'
      if (isRaw) {
        start--
        end++
      } else if (isInRawTextElement(textWithTokens, start)) {
        // Keeps JSON valid, but prevents closing the tag
        replacement = replacement.replace(/</g, '\\u003c')
      } else {
        replacement = escapeHtml(replacement)
      }
    }

    // Values are appended, never searched, so their content can't be
    // mistaken for a token or a replacement pattern
    result += textWithTokens.slice(position, start) + replacement
    position = end
  }

  return result + textWithTokens.slice(position)
}
