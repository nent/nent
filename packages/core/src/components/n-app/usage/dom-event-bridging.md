Listen for `nent:actions` and `nent:events` directly on `<n-app>` to observe internal NENT bus traffic from external JavaScript, and dispatch `nent:actions` on `document.body` to trigger built-in NENT commands (such as navigation or storage updates) from outside scripts or third-party widgets.

```html
<n-app id="app" app-title="My App">
  <n-views>
    <n-view path="/" page-title="Home" exact>
      <h1>Home</h1>
    </n-view>
    <n-view path="/dashboard" page-title="Dashboard">
      <h1>Dashboard</h1>
    </n-view>
  </n-views>

  <button id="external-nav" type="button">Jump to Dashboard</button>
</n-app>

<script>
  const app = document.getElementById('app')

  // Observe bus events emitted by NENT systems (routes, themes, data, audio)
  app.addEventListener('nent:events', event => {
    console.log('NENT event bus emitted:', event.detail)
  })

  // Observe actions dispatched across NENT topics
  // Call event.preventDefault() if handled exclusively by an external listener
  app.addEventListener('nent:actions', event => {
    console.log('NENT action topic dispatched:', event.detail)
  })

  // Trigger a NENT navigation action from external JavaScript
  document.getElementById('external-nav').addEventListener('click', () => {
    document.body.dispatchEvent(
      new CustomEvent('nent:actions', {
        bubbles: true,
        composed: true,
        detail: {
          topic: 'navigation',
          command: 'go-to',
          data: { path: '/dashboard' },
        },
      }),
    )
  })
</script>
```
