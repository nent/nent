import { Component, Element, h, writeTask } from '@stencil/core'

type ConsoleMethod =
  | 'log'
  | 'debug'
  | 'warn'
  | 'error'
  | 'info'
  | 'dir'
  | 'table'

type LogSubscriber = (name: ConsoleMethod, args: any[]) => void

const CONSOLE_METHODS: ConsoleMethod[] = [
  'log',
  'debug',
  'warn',
  'error',
  'info',
  'dir',
  'table',
]

const subscribers = new Set<LogSubscriber>()
const originalConsole: Partial<Record<ConsoleMethod, (...args: any[]) => void>> = {}
let consolePatched = false

function ensureConsolePatched() {
  if (consolePatched || typeof window === 'undefined' || !window.console) return
  CONSOLE_METHODS.forEach(name => {
    const orig = window.console[name]
    if (typeof orig !== 'function') return
    originalConsole[name] = orig.bind(window.console)
    window.console[name] = (...args: any[]) => {
      originalConsole[name]?.(...args)
      subscribers.forEach(fn => {
        try {
          fn(name, args)
        } catch {
          // Never allow doc-log rendering issues to break app console logging
        }
      })
    }
  })
  consolePatched = true
}

function maybeRestoreConsole() {
  if (!consolePatched || subscribers.size > 0) return
  CONSOLE_METHODS.forEach(name => {
    if (originalConsole[name]) {
      window.console[name] = originalConsole[name]!
    }
  })
  consolePatched = false
}

@Component({
  tag: 'n-doc-log',
  styleUrl: 'n-doc-log.css',
  shadow: true,
})
export class DocLog {
  @Element() el!: HTMLNDocLogElement
  private subscriber?: LogSubscriber

  private appendEntry(name: ConsoleMethod, args: any[], autoScroll: boolean) {
    const log = this.el.shadowRoot?.querySelector('#log')
    const logContainer = this.el.shadowRoot?.querySelector('#container')
    if (!log || !logContainer) return

    const output = this.produceOutput(name, args)
    if (!output) return

    if (autoScroll) {
      const isScrolledToBottom =
        logContainer.scrollHeight - logContainer.clientHeight <=
        logContainer.scrollTop + 2
      log.innerHTML += output
      if (isScrolledToBottom) {
        logContainer.scrollTop =
          logContainer.scrollHeight - logContainer.clientHeight
      }
    } else {
      log.innerHTML += output
    }
  }

  private escapeHtml(value: string): string {
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
  }

  private produceOutput(name: ConsoleMethod, args: any[]) {
    let usingColors = false
    return args.reduce((output, arg, index) => {
      if (usingColors && index > 0) return output
      if (typeof arg === 'string' && arg.startsWith('%c')) {
        usingColors = true
        const segments = arg.split('%c')
        const tags = segments
          .map((s: string, i: number) =>
            s.length
              ? `<span style="${args[index + i] || ''}">${this.escapeHtml(s)}</span>`
              : '',
          )
          .join('')
        return `${output}<div class="log-${name}">${tags}</div>\n`
      }
      if (arg !== null && typeof arg === 'object') {
        const keys = Object.keys(arg)
        if (keys.length > 0) {
          return `${output}${this.json2table([arg], `log-${name}`)}`
        }
        return `${output}<div class="log-${name}">${this.escapeHtml(JSON.stringify(arg))}</div>\n`
      }
      return `${output}<div class="log-${name}">${this.escapeHtml(String(arg))}</div>\n`
    }, '')
  }

  private json2table(json: any[], classes: string) {
    const cols = Object.keys(json[0])
    let headerRow = ''
    let bodyRows = ''

    const capitalizeFirstLetter = (str: string) =>
      str.charAt(0).toUpperCase() + str.slice(1)

    cols.forEach(col => {
      headerRow += `<th>${this.escapeHtml(capitalizeFirstLetter(col))}</th>`
    })

    json.forEach((row: Record<string, any>) => {
      bodyRows += '<tr>'
      cols.forEach(colName => {
        const val = row[colName]
        const text =
          val !== null && typeof val === 'object'
            ? JSON.stringify(val)
            : String(val)
        bodyRows += `<td>${this.escapeHtml(text)}</td>`
      })
      bodyRows += '</tr>'
    })

    return `<table class="${classes}"><thead><tr>${headerRow}</tr></thead><tbody>${bodyRows}</tbody></table>`
  }

  componentDidLoad() {
    writeTask(() => {
      ensureConsolePatched()
      this.subscriber = (name, args) => {
        this.appendEntry(name, args, true)
      }
      subscribers.add(this.subscriber)
    })
  }

  render() {
    return (
      <div id="container">
        <h3>console</h3>
        <div id="log"></div>
      </div>
    )
  }

  disconnectedCallback() {
    if (this.subscriber) {
      subscribers.delete(this.subscriber)
      this.subscriber = undefined
    }
    maybeRestoreConsole()
  }
}
