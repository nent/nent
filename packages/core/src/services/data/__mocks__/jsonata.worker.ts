/* istanbul ignore file */

import jsonata from 'jsonata'

export async function filterData(
  filterString: string,
  data: any,
  _scriptSrc?: string,
) {
  const filter = jsonata(filterString)
  return await filter.evaluate(data)
}
