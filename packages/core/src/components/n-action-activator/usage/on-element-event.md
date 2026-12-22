The default activation strategy is `on-element-event` and the default `target-event` is `click,keydown`. If no `target-element` selector is provided, `<n-action-activator>` attaches listeners to child `a`, `button`, and `input[type=button]` elements.

```html
<n-action-activator target-event="click">
  <n-action
    topic="data"
    command="set-data"
    data-provider="storage"
    data-visited="true">
  </n-action>
  <n-action
    topic="navigation"
    command="go-to"
    data-path="/next-step">
  </n-action>
  <button type="button">Continue</button>
</n-action-activator>
```

> ℹ️ Note: Any child `<input>`, `<select>`, or `<textarea>` values inside `<n-action-activator>` are validated and appended to the payload of every action it fires.
