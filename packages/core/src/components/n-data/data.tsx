import { Component, h, Host, Prop } from '@stencil/core'
import { actionBus, eventBus } from '../../services/actions'
import { debugIf } from '../../services/common/logging'
import { commonState } from '../../services/common/state'
import { clearDataProviders } from '../../services/data/factory'
import { dataState } from '../../services/data/state'
import { DataListener } from './services/actions'

/**
 * This element enables the Data Provider system. It hosts
 * the action-listener that registers providers.  Add this tag
 * to the page to enable token-replacement.
 *
 * @system data
 * @extension actions
 * @extension custom
 * @slot - Child data provider elements (such as `<n-data-session>`, `<n-data-storage>`, or `<n-data-cookie>`).
 */
@Component({
  tag: 'n-data',
  shadow: true,
})
export class Data {
  private listener!: DataListener

  /**
   * Turn on debugging to get helpful messages from the
   * data action systems.
   */
  @Prop() debug = false

  /**
   * The wait-time, in seconds to wait for
   * un-registered data providers found in an expression.
   * This is to accommodate a possible lag between
   * evaluation before the first predicate
   * and the registration process.
   */
  @Prop() providerTimeout?: number

  /**
   * The version of `expr-eval-fork` to load at runtime from jsDelivr CDN
   * for evaluating data expressions and predicates.
   * Defaults to `'3.0.3'`. Overridden by `expr-eval-src`.
   */
  @Prop() exprEvalVersion?: string

  /**
   * Custom script URL for `expr-eval-fork` (overrides `expr-eval-version`).
   * Useful for self-hosting or custom CDN/bundle paths.
   */
  @Prop() exprEvalSrc?: string

  /**
   * The default version of `jsonata` to load at runtime from jsDelivr CDN
   * for expression and content filtering across components.
   * Defaults to `'2.3.3'`. Overridden by `jsonata-src` or component-level
   * `jsonata-version` / `jsonata-src` attributes.
   */
  @Prop() jsonataVersion?: string

  /**
   * Custom default script URL for `jsonata` (overrides `jsonata-version`).
   * Useful for self-hosting or custom CDN/bundle paths. Can be overridden
   * per component with `jsonata-src`.
   */
  @Prop() jsonataSrc?: string

  componentWillLoad() {
    debugIf(this.debug, `n-data: registering data listener`)
    if (this.debug) dataState.debug = true

    this.listener = new DataListener()
    commonState.dataEnabled = true

    if (this.providerTimeout)
      dataState.providerTimeout = this.providerTimeout

    if (this.exprEvalVersion)
      dataState.exprEvalVersion = this.exprEvalVersion

    if (this.exprEvalSrc) dataState.exprEvalSrc = this.exprEvalSrc

    if (this.jsonataVersion)
      dataState.jsonataVersion = this.jsonataVersion

    if (this.jsonataSrc) dataState.jsonataSrc = this.jsonataSrc

    this.listener.initialize(window, actionBus, eventBus)
  }

  render() {
    return (
      <Host>
        <slot />
      </Host>
    )
  }

  disconnectedCallback() {
    this.listener.destroy()
    clearDataProviders()
  }
}
