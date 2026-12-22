Because `exact` defaults to `false`, omitting it (or setting `exact="false"`) matches the route and all of its nested child routes—useful for keeping section indicators or contextual links active across an entire subsection.

```html
<n-views>
  <header>
    <n-view-detect route="/docs">
      <div slot="active" class="section-bar">
        <strong>Documentation</strong>
        <n-view-link path="/docs/api">API Reference</n-view-link>
      </div>
      <div slot="inactive" class="section-bar">
        <n-view-link path="/docs">Browse Documentation</n-view-link>
      </div>
    </n-view-detect>
  </header>

  <n-view path="/" page-title="Home" exact>
    <h1>Home</h1>
  </n-view>
  <n-view path="/docs" page-title="Docs">
    <section slot="content"><h1>Docs Home</h1></section>
    <n-view path="/docs/api" page-title="API Reference">
      <h1>API Reference</h1>
    </n-view>
  </n-view>
</n-views>
```
