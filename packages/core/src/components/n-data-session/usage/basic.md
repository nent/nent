Add `<n-data-session>` inside `<n-data>` to enable the `session` data provider backed by `sessionStorage`. Read values using `{{session:...}}` tokens and update them with `<n-action topic="session" command="set-data">`.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<!-- Read session values with data tokens -->
<n-content-template text="Hello, {{session:name?Visitor}}!"></n-content-template>

<!-- Write session values with an action -->
<n-action-activator activate="on-element-event">
  <button type="button">Set Name</button>
  <n-action
    topic="session"
    command="set-data"
    data-name="Alex">
  </n-action>
</n-action-activator>
```

Use optional `name` and `key-prefix` attributes to alias the provider or namespace keys in `sessionStorage`:

```html
<n-data>
  <n-data-session name="wizard" key-prefix="app:"></n-data-session>
</n-data>
```
