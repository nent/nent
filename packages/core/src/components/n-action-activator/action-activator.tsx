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
  ActionActivationStrategy,
  IActionElement,
} from '../../services/actions'
import { debugIf, isValue, warn } from '../../services/common'

/**
 * This element defines how or when a group of actions are
 * activated. The actions to activate must be included inside
 * this element's tags.
 *
 * @system actions
 * @slot - Action elements (such as `<n-action>`), optional trigger elements (such as `<button>` or `<a>`), and optional form inputs whose values are appended to activated actions.
 */
@Component({
  tag: 'n-action-activator',
  shadow: false,
})
export class ActionActivator {
  private eventDisposers: Array<() => void> = []
  @State() actions: Array<IActionElement> = []
  @Element() el!: HTMLNActionActivatorElement
  @State() activated = false

  /**
   * The activation strategy to use for the contained actions.
   */
  @Prop() activate:
    | 'on-render'
    | 'on-element-event'
    | 'on-enter'
    | 'at-time'
    | 'at-time-end'
    | 'on-exit' = 'on-element-event'

  /**
   * The element or elements to watch for events when using the `on-element-event`
   * activation strategy. Uses `document.querySelectorAll` to find elements matching
   * this CSS selector.
   *
   * If left blank, this element looks for child elements matching:
   * `'a,button,input[type=button]'`
   *
   * For use with `activate="on-element-event"`.
   */
  @Prop() targetElement?: string

  /**
   * The comma-separated list of DOM event names to listen for on the target element(s).
   */
  @Prop() targetEvent: string = 'click,keydown'

  /**
   * The time, in seconds, at which the contained actions should be submitted.
   *
   * For use with `activate="at-time"` only.
   */
  @Prop() time?: number

  /**
   * Turn on debug statements for load, update, and activation events.
   */
  @Prop() debug: boolean = false

  /**
   * Limit activation to once. Helpful when an action has side effects
   * if executed multiple times.
   *
   * Note: the activation state is stored in memory and does not persist across page refreshes.
   */
  @Prop() once: boolean = false

  /**
   * Manually activate all actions within this activator.
   *
   * @param once When `true`, prevents re-activating if this activator has already been triggered.
   */
  @Method()
  async activateActions(once: boolean = false): Promise<void> {
    if ((once || this.once) && this.activated) return

    const values: Record<string, any> = {}

    let isValid = true
    this.childInputs.forEach((el: any, index: number) => {
      if (el.checkValidity?.call(el) === false) {
        el.reportValidity?.call(el)
        isValid = false
      } else {
        values[el.id || el.name || index] =
          el.value ||
          (el.type == 'checkbox' ? el.checked : (el.value ?? null))
      }
    })

    if (!isValid) return

    await Promise.all(
      this.childActions.map(async a => {
        const action = await a.getAction()
        if (!action) return

        const dataString = JSON.stringify(action.data)
        debugIf(
          this.debug,
          `n-action-activator: activating [${this.activate}~{topic: ${action?.topic}, command:${action?.command}, data: ${dataString}]`,
        )
        await a.sendAction(values)
      }),
    )

    this.activated = true
  }

  private get childInputs() {
    return this.el.querySelectorAll('input,select,textarea')
  }

  private get childActions(): IActionElement[] {
    const actions = Array.from(this.el.childNodes)
      .filter(n => n.nodeName.toLocaleLowerCase().includes('action'))
      .map(n => n as unknown)

    return actions as IActionElement[]
  }

  private loaded = false

  async componentDidLoad() {
    debugIf(this.debug, `n-action-activator: loading`)
    if (this.childActions.length === 0) {
      warn(`n-action-activator: no children actions detected`)
      return
    }

    this.loaded = true

    if (this.activate === ActionActivationStrategy.OnElementEvent) {
      this.listenToElements()
    } else if (this.activate === ActionActivationStrategy.OnRender) {
      await this.activateActions()
    }
  }

  connectedCallback() {
    // Cached views are removed and added again, without loading again
    if (
      this.loaded &&
      this.eventDisposers.length === 0 &&
      this.activate === ActionActivationStrategy.OnElementEvent
    ) {
      this.listenToElements()
    }
  }

  private listenToElements() {
    const elements = this.targetElement
      ? this.el.ownerDocument.querySelectorAll(this.targetElement)
      : this.el.querySelectorAll('a,button,input[type=button]')

    if (!elements || elements.length == 0) {
      warn(
        `n-action-activator: no elements found for '${this.targetElement}'`,
      )
    } else {
      debugIf(
        this.debug,
        `n-action-activator: elements found ${elements.length}`,
      )

      elements.forEach(element => {
        debugIf(
          this.debug,
          `n-action-activator: element found ${element.nodeName}`,
        )
        const events = this.targetEvent
          .split(',')
          .filter(e => isValue(e))

        events.forEach(event => {
          debugIf(
            this.debug,
            `n-action-activator: element event ${event} registered on ${element.nodeName}`,
          )
          const listener = async () => {
            debugIf(
              this.debug,
              `n-action-activator: received ${element.nodeName} ${this.targetEvent} event`,
            )
            await this.activateActions()
          }
          element.addEventListener(event, listener)
          this.eventDisposers.push(() => {
            element.removeEventListener(event, listener)
          })
        })
      })
    }
  }

  disconnectedCallback() {
    this.eventDisposers.forEach(dispose => dispose())
    this.eventDisposers = []
  }

  render() {
    return (
      <Host style={{ display: 'contents' }}>
        <slot />
      </Host>
    )
  }
}
