Add `exact` to match only a specific route (excluding child routes), swapping between `slot="active"` and `slot="inactive"` content in a persistent header.

```html
<n-views>
  <header>
    <n-view-detect route="/settings" exact>
      <span slot="active" class="badge">Viewing Settings</span>
      <n-view-link slot="inactive" path="/settings">Open Settings</n-view-link>
    </n-view-detect>
  </header>

  <n-view path="/" page-title="Home" exact>
    <h1>Home</h1>
  </n-view>
  <n-view path="/settings" page-title="Settings">
    <h1>Settings</h1>
  </n-view>
</n-views>
```
