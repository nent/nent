For most action arguments, specify key-value pairs using `data-*` attributes on the `<n-action>` element inside an `<n-action-activator>`.

```html
<n-action-activator>
  <n-action
    topic="navigation"
    command="go-to"
    data-path="/some/path">
  </n-action>
  <button type="button">Go to Page</button>
</n-action-activator>
```

> ℹ️ Note: If a listener expects a `camelCase` argument name, write it in `kebab-case` in HTML (for example, `data-class-name="active"`). It is converted to `camelCase` automatically when activated.
