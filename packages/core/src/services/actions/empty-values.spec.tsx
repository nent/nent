jest.mock('../../services/data/evaluate.worker')
jest.mock('../../services/data/jsonata.worker')

import { newSpecPage } from '@stencil/core/testing'
import { Action } from '../../components/n-action/action'
import { ActionActivator } from '../../components/n-action-activator/action-activator'
import { SessionService } from '../../components/n-data-session/services/session'
import { StorageService } from '../../components/n-data-storage/services/storage'
import { actionBus, eventBus } from './index'

describe('empty input values', () => {
  afterEach(() => {
    actionBus.removeAllListeners()
    eventBus.removeAllListeners()
  })

  it('sends an empty string for a cleared input, not null', async () => {
    const page = await newSpecPage({
      components: [Action, ActionActivator],
      html: `<n-action-activator>
        <n-action topic="session" command="set-data">
          <input id="search" type="text" value="" />
        </n-action>
        <button>Go</button>
      </n-action-activator>`,
    })
    let data: any
    actionBus.on('session', e => {
      data = e.data
    })
    page.body.querySelector('input')!.value = ''
    await page.body
      .querySelector('n-action-activator')!
      .activateActions()

    expect(data.search).toBe('')
    page.body.querySelector('n-action-activator')!.remove()
  })

  it('still listens after it is removed and added again', async () => {
    const page = await newSpecPage({
      components: [Action, ActionActivator],
      html: `<div><n-action-activator>
        <n-action topic="session" command="set-data"></n-action>
        <button>Go</button>
      </n-action-activator></div>`,
    })
    let count = 0
    actionBus.on('session', () => count++)
    const activator = page.body.querySelector('n-action-activator')!
    const parent = activator.parentElement!
    activator.remove()
    parent.append(activator)
    await page.waitForChanges()
    page.body.querySelector('button')!.click()
    await new Promise(resolve => setTimeout(resolve, 50))

    expect(count).toBe(1)
    activator.remove()
  })

  it.each([
    ['session', SessionService, 'sessionStorage'],
    ['storage', StorageService, 'localStorage'],
  ])(
    '%s: removes null instead of storing it as text',
    async (name, Service: any, store) => {
      const items = new Map<string, string>()
      const win: any = {
        [store as string]: {
          getItem: (k: string) => items.get(k) ?? null,
          setItem: (k: string, v: any) => items.set(k, `${v}`),
          removeItem: (k: string) => items.delete(k),
        },
      }
      const service = new Service(win, eventBus, name, 'x:')
      await service.set('a', 'b')
      expect(items.get('x:a')).toBe('b')
      await service.set('a', null)
      expect(items.has('x:a')).toBe(false)
      expect(await service.get('a')).toBeNull()
    },
  )
})
