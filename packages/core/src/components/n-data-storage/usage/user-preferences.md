Save user profile fields and UI preferences across browser sessions by nesting form controls inside `<n-action-activator>` with `<n-action topic="storage" command="set-data">`, and use `<n-elements>` (`n-value-from`) to prefill inputs with previously saved values.

```html
<n-data>
  <n-data-storage key-prefix="profile:"></n-data-storage>
</n-data>
<n-elements></n-elements>

<n-action-activator activate="on-element-event">
  <label>
    Display Name:
    <input id="displayName" type="text" n-value-from="{{storage:displayName}}" />
  </label>

  <label>
    Theme:
    <select id="theme">
      <option value="light">Light</option>
      <option value="dark">Dark</option>
      <option value="system">System</option>
    </select>
  </label>

  <button type="button">Save Preferences</button>
  <n-action topic="storage" command="set-data"></n-action>
</n-action-activator>

<n-content-template
  text="Saved profile: {{storage:displayName?Guest}} — {{storage:theme?system}} theme">
</n-content-template>
```
