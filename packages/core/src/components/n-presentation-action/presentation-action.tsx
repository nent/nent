import {
  Component,
  Element,
  h,
  Host,
  Method,
  Prop,
  State,
} from '@stencil/core'
import {
  EventAction,
  IActionElement,
} from '../../services/actions/interfaces'
import { ActionService } from '../../services/actions/service'

/**
 * This specialized action includes a `time` attribute, allowing it to be
 * activated directly within an `<n-presentation>` element without needing
 * an `<n-action-activator>` wrapper.
 *
 * @system presentation
 * @system actions
 */
@Component({
  tag: 'n-presentation-action',
  shadow: false,
})
export class PresentationAction implements IActionElement {
  @State() valid: boolean = true
  @State() sent: boolean = false
  @Element() el!: HTMLNPresentationActionElement

  private actionService!: ActionService
  constructor() {
    this.actionService = new ActionService(
      this,
      'n-presentation-action',
    )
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
   * The elapsed time in seconds at which this action should execute,
   * or `'end'` to execute when the presentation finishes.
   */
  @Prop() time?: number | 'end'

  /**
   * A predicate expression to evaluate prior to sending the action.
   */
  @Prop() when?: string

  /**
   * Get the underlying action event instance.
   */
  @Method()
  getAction(): Promise<EventAction<any> | null> {
    return this.actionService.getAction()
  }

  /**
   * Send this action to the action messaging system (executes at most once).
   *
   * @param data Optional key-value data merged into the action payload before sending.
   */
  @Method()
  async sendAction(data?: Record<string, any>) {
    if (this.sent) return
    await this.actionService.sendAction(data)
    this.sent = true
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
