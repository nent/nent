Nest `<n-data-session>` inside `<n-data>` to register the tab-scoped `session` provider backed by `sessionStorage`, then read tokens and dispatch `set-data` actions to update them.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<n-content-template text="Current step: {{session:step?1}}"></n-content-template>

<n-action-activator activate="on-element-event">
  <button type="button">Advance to Step 2</button>
  <n-action
    topic="session"
    command="set-data"
    data-step="2">
  </n-action>
</n-action-activator>
```
