Add a `when` predicate expression to guard an action so it only dispatches when the condition evaluates to truthy. Conditional evaluation requires `<n-data>` (and any referenced provider such as `<n-data-storage>`) to be present on the page.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>

<n-action-activator target-event="click">
  <n-action
    topic="navigation"
    command="go-to"
    when="{{storage:onboarding-complete}} == 'true'"
    data-path="/dashboard"
  ></n-action>
  <n-action
    topic="navigation"
    command="go-to"
    when="{{storage:onboarding-complete}} != 'true'"
    data-path="/onboarding"
  ></n-action>
  <button type="button">Continue</button>
</n-action-activator>
```
