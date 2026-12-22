Use `<n-view-detect>` to swap between `slot="active"` and `slot="inactive"` content depending on whether the current URL matches `route` (or a regular expression via `route-match`).

```html
<n-views>
  <header>
    <n-view-detect route="/settings" exact>
      <span slot="active">Viewing Settings</span>
      <n-view-link slot="inactive" path="/settings">Open Settings</n-view-link>
    </n-view-detect>

    <n-view-detect route="/docs" route-match="^/docs/.*">
      <p slot="active">You are browsing a documentation guide.</p>
      <p slot="inactive">Explore the docs to learn more.</p>
    </n-view-detect>
  </header>

  <n-view path="/" exact>
    <h1>Home</h1>
  </n-view>
  <n-view path="/settings">
    <h1>Settings</h1>
  </n-view>
  <n-view path="/docs/intro">
    <h1>Introduction</h1>
  </n-view>
</n-views>
```
