import {
  Component,
  Element,
  h,
  Host,
  Method,
  Prop,
  State,
} from '@stencil/core'
import { EventAction, IActionElement } from '../../services/actions'
import { ActionService } from '../../services/actions/service'

/**
 * This element declares an action event to fire through the actions messaging system.
 * It is typically placed as a child of an `<n-action-activator>` element.
 *
 * @system actions
 */
@Component({
  tag: 'n-action',
  shadow: false,
})
export class Action implements IActionElement {
  @Element() el!: HTMLNActionElement
  @State() public valid: boolean = true
  private actionService!: ActionService

  constructor() {
    this.actionService = new ActionService(this, 'n-action')
  }

  /**
   * The topic this action command is targeting.
   */
  @Prop() topic!: string

  /**
   * The command to execute.
   */
  @Prop() command!: string

  /**
   * A predicate expression to evaluate prior to sending the action.
   */
  @Prop() when?: string

  /**
   * Get the underlying action event instance. Used by `<n-action-activator>`.
   */
  @Method()
  getAction(): Promise<EventAction<any> | null> {
    return this.actionService.getAction()
  }

  /**
   * Send this action to the action messaging system.
   *
   * @param data Optional key-value data merged into the action payload before sending.
   */
  @Method()
  sendAction(data?: Record<string, any>) {
    return this.actionService.sendAction(data)
  }

  get childScript(): HTMLScriptElement | null {
    return this.el.querySelector('script')
  }

  get childInputs() {
    return this.el.querySelectorAll('input,select,textarea')
  }

  render() {
    return <Host></Host>
  }
}
