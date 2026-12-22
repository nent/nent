Activation occurs when the parent route becomes active and its view is displayed.

```html
<n-view-prompt path="/welcome" page-title="Welcome">
  <n-action-activator activate="on-enter">
    <n-action
      topic="data"
      command="set-data"
      data-provider="session"
      data-welcome-seen="true">
    </n-action>
  </n-action-activator>
  <h1>Welcome</h1>
</n-view-prompt>
```

> ℹ️ Note: The `on-enter` activation strategy only works when this element is a child of [`<n-view>`](/components/n-view) or [`<n-view-prompt>`](/components/n-view-prompt).
