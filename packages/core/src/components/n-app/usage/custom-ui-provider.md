Register a custom app provider by dispatching a `nent:actions` event on `document.body` with `topic: 'app'` and `command: 'register-provider'`. Any kebab-case command sent to `topic="app"` (such as `open-modal` or `close-modal`) is automatically mapped to the matching camelCase method on your provider, making it easy to drive native `<dialog>` elements or third-party UI kits declaratively.

```html
<n-app id="app" app-title="My App">
  <n-action-activator target-event="click">
    <n-action
      topic="app"
      command="open-modal"
      data-modal-id="signup-modal"
      data-heading="Start your free trial"
    ></n-action>
    <button type="button">Open Signup Modal</button>
  </n-action-activator>

  <dialog id="signup-modal">
    <h2 id="modal-heading"></h2>
    <p>Create your account to continue.</p>
    <n-action-activator target-event="click">
      <n-action
        topic="app"
        command="close-modal"
        data-modal-id="signup-modal"
      ></n-action>
      <button type="button">Close</button>
    </n-action-activator>
  </dialog>
</n-app>

<script>
  const uiKitProvider = {
    openModal({ modalId, heading }) {
      const dialog = document.getElementById(modalId)
      if (!dialog) return
      if (heading) {
        dialog.querySelector('#modal-heading').textContent = heading
      }
      dialog.showModal()
    },
    closeModal({ modalId }) {
      document.getElementById(modalId)?.close()
    },
  }

  customElements.whenDefined('n-app').then(() => {
    document.body.dispatchEvent(
      new CustomEvent('nent:actions', {
        bubbles: true,
        composed: true,
        detail: {
          topic: 'app',
          command: 'register-provider',
          data: {
            name: 'ui-kit',
            provider: uiKitProvider,
          },
        },
      }),
    )
  })
</script>
```
