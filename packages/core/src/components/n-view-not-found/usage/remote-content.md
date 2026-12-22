Keep your 404 markup in an external HTML partial by nesting `<n-content-include>` inside `<n-view-not-found>`. Combine with `<n-data>` and `resolve-tokens` if you want the remote partial to interpolate route or app tokens.

```html
<n-data></n-data>

<n-views transition="fade-in">
  <n-view path="/" page-title="Home" exact>
    <h1>Home</h1>
  </n-view>

  <n-view path="/docs" page-title="Docs">
    <h1>Documentation</h1>
  </n-view>

  <n-view-not-found page-title="404 Not Found" scroll-top-offset="64">
    <n-content-include
      src="/partials/404.html"
      mode="same-origin"
      resolve-tokens
    ></n-content-include>
  </n-view-not-found>
</n-views>
```
