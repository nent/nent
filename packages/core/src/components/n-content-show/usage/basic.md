Show a section only when a value exists in a [`<n-data>`](/components/n-data) provider such as `storage` or `session`. Pair with [`<n-content-template>`](/components/n-content-template) inside to display the resolved value.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>

<!-- Visible once storage:name has a truthy value -->
<n-content-show when="{{storage:name}}">
  <div class="greeting-card">
    <n-content-template text="Welcome back, {{storage:name}}!"></n-content-template>
  </div>
</n-content-show>
```
