When `<n-data>` is enabled, you can use token expressions in `data-*` attributes to resolve dynamic values from any registered data provider when the action runs.

```html
<n-data></n-data>

<n-action-activator>
  <n-action
    topic="navigation"
    command="go-to"
    data-path="{{storage:next-path}}">
  </n-action>
  <button type="button">Next</button>
</n-action-activator>
```
