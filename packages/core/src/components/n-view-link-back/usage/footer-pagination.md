Pair `<n-view-link-back>` with `<n-view-link-next>` in a shared layout footer inside `<n-views>` to generate automatic Previous / Next pagination across all routes.

```html
<n-views>
  <main>
    <n-view path="/docs" page-title="Documentation">
      <section slot="content">
        <h1>Documentation</h1>
      </section>
      <n-view path="/docs/install" page-title="Install">
        <h1>Install</h1>
      </n-view>
      <n-view path="/docs/routing" page-title="Routing">
        <h1>Routing</h1>
      </n-view>
      <n-view path="/docs/data" page-title="Data">
        <h1>Data</h1>
      </n-view>
    </n-view>
  </main>

  <footer style="display: flex; justify-content: space-between; margin-top: 2rem;">
    <n-view-link-back link-class="pager-link">
      <span slot="start" aria-hidden="true">&larr;</span>
    </n-view-link-back>

    <n-view-link-next link-class="pager-link">
      <span slot="end" aria-hidden="true">&rarr;</span>
    </n-view-link-next>
  </footer>
</n-views>
```
