/* istanbul ignore file */

import { hasToken, resolveTokens } from './tokens'

let evaluatePredicatePromise: Promise<
  typeof import('./expressions')['evaluatePredicate']
> | null = null

function getEvaluatePredicate() {
  if (!evaluatePredicatePromise) {
    evaluatePredicatePromise = import('./expressions').then(
      mod => mod.evaluatePredicate,
    )
  }
  return evaluatePredicatePromise
}

const REACTIVE_ATTR_SELECTOR =
  '[n-hide-when],[n-show-when],[n-class-when],[n-value-from]'

/**
 * Resolves all descendant elements carrying reactive `n-*` data attributes in a single DOM pass.
 * Lazily loads the expression evaluator only when predicate attributes are actually present.
 */
export function resolveChildElementXAttributes(element: HTMLElement) {
  const matches = element.querySelectorAll(REACTIVE_ATTR_SELECTOR)
  if (!matches.length) return

  matches.forEach(el => {
    if (el.hasAttribute('n-hide-when')) {
      void resolveXHideWhenAttribute(el)
    }
    if (el.hasAttribute('n-show-when')) {
      void resolveXShowWhenAttribute(el)
    }
    if (el.hasAttribute('n-class-when')) {
      void resolveXClassWhenAttribute(el)
    }
    if (el.hasAttribute('n-value-from')) {
      void resolveXValueFromAttribute(el)
    }
  })
}

export function resolveChildXHideWhenAttributes(element: Element) {
  element.querySelectorAll('[n-hide-when]').forEach(el => {
    void resolveXHideWhenAttribute(el)
  })
}

export async function resolveXHideWhenAttribute(element: Element) {
  const expression = element.getAttribute('n-hide-when')
  if (!expression) return
  const evaluatePredicate = await getEvaluatePredicate()
  const hide = await evaluatePredicate(expression)
  element.toggleAttribute('hidden', hide)
}

export function resolveChildXShowWhenAttributes(element: Element) {
  element.querySelectorAll('[n-show-when]').forEach(el => {
    void resolveXShowWhenAttribute(el)
  })
}

export async function resolveXShowWhenAttribute(element: Element) {
  const expression = element.getAttribute('n-show-when')
  if (!expression) return
  const evaluatePredicate = await getEvaluatePredicate()
  const show = await evaluatePredicate(expression)
  element.toggleAttribute('hidden', !show)
}

export function resolveChildXClassWhenAttributes(element: Element) {
  element.querySelectorAll('[n-class-when]').forEach(el => {
    void resolveXClassWhenAttribute(el)
  })
}

export async function resolveXClassWhenAttribute(element: Element) {
  const expression = element.getAttribute('n-class-when')
  const className = element.getAttribute('n-class')
  if (!expression || !className) return
  const evaluatePredicate = await getEvaluatePredicate()
  const when = await evaluatePredicate(expression)
  element.classList.toggle(className, when)
}

export function resolveChildXValueFromAttributes(element: Element) {
  element.querySelectorAll('[n-value-from]').forEach(el => {
    void resolveXValueFromAttribute(el)
  })
}

export async function resolveXValueFromAttribute(element: Element) {
  const expression = element.getAttribute('n-value-from')
  if (expression && hasToken(expression)) {
    const value = await resolveTokens(expression)
    if (value) {
      element.setAttribute('value', value)
    }
  }
}
