Activation occurs when the parent route is deactivated as the user navigates to another route.

```html
<n-view-prompt path="/step-1" page-title="Step 1">
  <n-action-activator activate="on-exit">
    <n-action
      topic="data"
      command="set-data"
      data-provider="session"
      data-step-1-complete="true">
    </n-action>
  </n-action-activator>
  <h1>Step 1</h1>
</n-view-prompt>
```

> ℹ️ Note: The `on-exit` activation strategy only works when this element is a child of [`<n-view>`](/components/n-view) or [`<n-view-prompt>`](/components/n-view-prompt).
