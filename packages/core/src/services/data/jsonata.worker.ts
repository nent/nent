/* istanbul ignore file */

const DEFAULT_JSONATA_SRC =
  'https://cdn.jsdelivr.net/npm/jsonata@2.3.3/jsonata.min.js'

let loadedSrc: string | null = null

function ensureJsonata(scriptSrc: string) {
  if (
    loadedSrc !== scriptSrc ||
    typeof (self as any).jsonata !== 'function'
  ) {
    ;(self as any).importScripts(scriptSrc)
    loadedSrc = scriptSrc
  }
  return (self as any).jsonata
}

/**
 * Filters data
 * @param filterString
 * @param data
 * @param scriptSrc Optional CDN or self-hosted URL for jsonata.
 * @returns
 */
export async function filterData(
  filterString: string,
  data: any,
  scriptSrc: string = DEFAULT_JSONATA_SRC,
) {
  const jsonata = ensureJsonata(scriptSrc || DEFAULT_JSONATA_SRC)
  const filter = jsonata(filterString)
  return await filter.evaluate(data)
}
