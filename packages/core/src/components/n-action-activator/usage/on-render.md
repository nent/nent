The `on-render` activation strategy fires as soon as the `<n-action-activator>` component finishes loading. This is useful for initialization actions, analytics events, or remote template fragments.

```html
<n-action-activator activate="on-render" once>
  <n-action
    topic="data"
    command="set-data"
    data-provider="session"
    data-loaded="true">
  </n-action>
</n-action-activator>
```
