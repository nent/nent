Specify action arguments using `data-*` attributes on `<n-action>` inside an `<n-action-activator>`. Any `kebab-case` attribute name (for example, `data-class-name="open"`) is automatically converted to `camelCase` (`className`) in the dispatched payload.

```html
<n-action-activator target-event="click">
  <n-action
    topic="navigation"
    command="go-to"
    data-path="/getting-started"
  ></n-action>
  <button type="button">Get Started</button>
</n-action-activator>
```
