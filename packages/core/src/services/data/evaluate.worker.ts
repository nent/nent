/* istanbul ignore file */

import type { ExpressionContext } from './interfaces'

const DEFAULT_EXPR_EVAL_SRC =
  'https://cdn.jsdelivr.net/npm/expr-eval-fork@3.0.3/dist/bundle.min.js'

let loadedSrc: string | null = null
let expressionEvaluator: any = null

function getEvaluator(scriptSrc: string) {
  if (expressionEvaluator == null || loadedSrc !== scriptSrc) {
    ;(self as any).importScripts(scriptSrc)
    expressionEvaluator = new (self as any).exprEval.Parser({
      operators: {
        in: true,
        assignment: false,
      },
    })
    loadedSrc = scriptSrc
  }
  return expressionEvaluator
}

/**
 * This base expression parsing is performed by the library: expr-eval-fork
 * Documentation: https://github.com/jorenbroekema/expr-eval
 *
 * @export evalExpression
 * @param {string} expression A js-based expression for value comparisons or calculations
 * @param {object} context An object holding any variables for the expression.
 * @param {string} scriptSrc Optional CDN or self-hosted URL for expr-eval-fork.
 */
export async function evalExpression(
  expression: string,
  context: ExpressionContext = {},
  scriptSrc: string = DEFAULT_EXPR_EVAL_SRC,
): Promise<number | boolean | string> {
  let result: number | boolean | string = false
  try {
    result = getEvaluator(
      scriptSrc || DEFAULT_EXPR_EVAL_SRC,
    ).evaluate(expression, context)
  } catch (error) {
    console.debug(error)
  }
  return result
}
