Add `<n-data>` with one or more built-in provider elements to enable `{{provider:key?default}}` token replacement and `when` predicate evaluation across your app.

```html
<n-data>
  <n-data-session></n-data-session>
  <n-data-storage></n-data-storage>
</n-data>

<!-- Render values with optional fallback defaults -->
<n-content-template
  text="Welcome back, {{storage:displayName?Guest}} (Theme: {{storage:theme?light}})">
</n-content-template>

<!-- Conditionally render content using data predicates -->
<n-content-show when="{{session:authenticated}} == true">
  <p>You are signed in for this session.</p>
</n-content-show>
```
