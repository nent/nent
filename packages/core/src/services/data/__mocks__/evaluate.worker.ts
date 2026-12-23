/* istanbul ignore file */
import { Parser } from 'expr-eval-fork'
import type { ExpressionContext } from '../interfaces'

const expressionEvaluator = new Parser()

/**
 * This base expression parsing is performed by the library: expr-eval-fork
 * Documentation: https://github.com/jorenbroekema/expr-eval
 *
 * @export evaluate
 * @param {string} expression A js-based expression for value comparisons or calculations
 * @param {object} context An object holding any variables for the expression.
 */
export async function evalExpression(
  expression: string,
  context: ExpressionContext = {},
  _scriptSrc?: string,
): Promise<number | boolean | string> {
  if (expression == null) return ''
  return expressionEvaluator.evaluate(expression, context)
}
