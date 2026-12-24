import { EventEmitter } from '../common/emitter'
export * from './elements'
export * from './interfaces'
export * from './service'

export const actionBus = new EventEmitter()
export const eventBus = new EventEmitter()
