import {
  Component,
  Element,
  Event,
  EventEmitter,
  h,
  Host,
  Method,
  Prop,
  State,
} from '@stencil/core'
import {
  actionBus,
  EventAction,
  eventBus,
} from '../../services/actions'
import {
  addDataProvider,
  removeDataProvider,
} from '../../services/data/factory'
import { DATA_COMMANDS, SetData } from '../n-data/services/interfaces'
import { CookieConsent } from './services/interfaces'
import { CookieService } from './services/cookie'

/**
 * This element enables the **Cookie Data Provider** after requesting
 * consent from the user. The consent message and accept/reject controls
 * are customizable via slots.
 *
 * @system data
 * @extension actions
 * @extension provider
 * @slot - Consent banner message displayed before the user accepts or rejects cookies.
 * @slot accept - Custom content for the accept control (defaults to "Accept").
 * @slot reject - Custom content for the reject control (defaults to "Reject").
 */
@Component({
  tag: 'n-data-cookie',
  shadow: true,
  styles: `:host {display:block;}`,
})
export class DataCookie {
  private provider!: CookieService
  private consentKey = 'consent'
  private actionSubscription?: () => void
  @Element() el!: HTMLNDataCookieElement

  @State() hide: boolean = false

  /**
   * When `skip-consent` is true, the consent banner is hidden and the
   * cookie data provider is registered immediately.
   */
  @Prop() skipConsent: boolean = false

  /**
   * Provider name to use in NENT data expressions and action topics.
   */
  @Prop() name: string = 'cookie'

  /**
   * This event is raised when the user consents to cookies.
   */
  @Event({
    eventName: 'didConsent',
    bubbles: true,
    composed: true,
    cancelable: false,
  })
  didConsent!: EventEmitter<CookieConsent>

  /**
   * Immediately register the cookie data provider and record consent.
   */
  @Method({
    name: 'registerProvider',
  })
  public async registerProvider() {
    addDataProvider(this.name, this.provider)
    this.actionSubscription = actionBus.on(
      this.name,
      async (action: EventAction<SetData>) => {
        if (action.command == DATA_COMMANDS.SetData) {
          const { data } = action
          await Promise.all(
            Object.keys(action.data).map(key =>
              this.provider.set(key, data[key]),
            ),
          )
        }
      },
    )
    await this.provider.set(this.consentKey, true.toString())
    this.didConsent.emit({ consented: true })
    this.hide = true
  }

  async componentWillLoad() {
    this.provider = new CookieService(
      this.el.ownerDocument,
      eventBus,
      this.name,
    )

    if (this.skipConsent) {
      this.registerProvider()
      this.hide = true
      return
    }

    const consented = await this.provider.get(this.consentKey)
    if (consented != null) {
      this.hide = true
      if (consented == 'true') this.registerProvider()
    }
  }

  private async handleConsentResponse(
    ev: MouseEvent,
    consented: boolean,
  ) {
    ev.preventDefault()
    if (consented) {
      await this.registerProvider()
    } else {
      this.hide = true
    }
  }

  private handleAcceptClick = async (ev: MouseEvent) => {
    await this.handleConsentResponse(ev, true)
  }

  private handleRejectClick = async (ev: MouseEvent) => {
    await this.handleConsentResponse(ev, false)
  }

  disconnectedCallback() {
    removeDataProvider(this.name)
    this.actionSubscription?.call(this)
  }

  render() {
    return (
      <Host hidden={this.hide}>
        <slot />
        <a id="accept" onClick={this.handleAcceptClick}>
          <slot name="accept">Accept</slot>
        </a>
        <a id="reject" onClick={this.handleRejectClick}>
          <slot name="reject">Reject</slot>
        </a>
      </Host>
    )
  }
}
