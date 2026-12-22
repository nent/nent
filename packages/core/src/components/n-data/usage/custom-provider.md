Register a custom JavaScript `IDataProvider` (implementing `get(key)` and an optional `changed` emitter) by dispatching a `nent:actions` `CustomEvent` with `topic: 'data'` and `command: 'register-provider'` (with `<n-app>` active), or by calling `addDataProvider()` from `@nent/core`. Use `provider-timeout` when your provider registers asynchronously.

```html
<n-app></n-app>
<n-data provider-timeout="5"></n-data>

<n-content-template text="Active plan: {{account:plan?starter}}"></n-content-template>

<script>
  const accountStore = { plan: 'pro' };
  const listeners = new Set();

  const accountProvider = {
    async get(key) {
      return accountStore[key] ?? null;
    },
    changed: {
      on(_event, fn) {
        listeners.add(fn);
        return () => listeners.delete(fn);
      },
      emit(...args) {
        listeners.forEach(fn => fn(...args));
      },
    },
  };

  document.body.dispatchEvent(
    new CustomEvent('nent:actions', {
      bubbles: true,
      composed: true,
      detail: {
        topic: 'data',
        command: 'register-provider',
        data: {
          name: 'account',
          provider: accountProvider,
        },
      },
    }),
  );
</script>
```
