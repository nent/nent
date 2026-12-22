Add a `when` attribute with a predicate expression to send the action only when the condition evaluates to truthy.

```html
<n-data></n-data>

<n-action-activator>
  <n-action
    topic="navigation"
    command="go-to"
    when="{{storage:auto-navigate}}"
    data-path="/some/path">
  </n-action>
  <button type="button">Continue</button>
</n-action-activator>
```

> ℹ️ Note: Conditional expressions require data services to be enabled by adding an `<n-data>` element to the page.
