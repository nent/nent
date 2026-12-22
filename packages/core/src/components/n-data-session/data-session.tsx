import { Component, Element, Prop } from '@stencil/core'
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
import { SessionService } from './services/session'

/**
 * This element enables the **Session Data Provider**, backed by
 * short-lived browser `sessionStorage`.
 *
 * @system data
 * @extension actions
 * @extension provider
 */
@Component({
  tag: 'n-data-session',
  shadow: true,
})
export class DataSession {
  private provider!: SessionService
  private actionSubscription?: () => void
  @Element() el!: HTMLNDataSessionElement

  /**
   * Optional key prefix prepended to keys stored in `sessionStorage`.
   */
  @Prop() keyPrefix?: string

  /**
   * Provider name to use in NENT data expressions and action topics.
   */
  @Prop() name: string = 'session'

  private registerProvider() {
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
  }

  componentWillLoad() {
    this.provider = new SessionService(
      window,
      eventBus,
      this.name,
      this.keyPrefix,
    )
    this.registerProvider()
  }

  disconnectedCallback() {
    removeDataProvider(this.name)
    this.actionSubscription?.call(this)
  }

  render() {
    return null
  }
}
