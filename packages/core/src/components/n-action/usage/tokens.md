With `<n-data>` enabled, embed `{{provider:key}}` tokens inside `data-*` attributes (or child input values) to resolve dynamic values from storage, session, cookie, or route providers right before the action fires.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>

<n-action-activator target-event="click">
  <n-action
    topic="navigation"
    command="go-to"
    data-path="/projects/{{storage:last-project}}"
  ></n-action>
  <button type="button">Resume Last Project</button>
</n-action-activator>
```
