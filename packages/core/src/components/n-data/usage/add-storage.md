Nest `<n-data-storage>` inside `<n-data>` to register the persistent `storage` provider backed by `localStorage` so user preferences survive browser restarts.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>

<n-content-template text="Saved theme: {{storage:theme?light}}"></n-content-template>

<n-action-activator activate="on-element-event">
  <button type="button">Switch to Dark Theme</button>
  <n-action
    topic="storage"
    command="set-data"
    data-theme="dark">
  </n-action>
</n-action-activator>
```
