Keep shared section chrome (such as a sidebar or sub-navigation) in the default slot so it persists across child routes, while placing the parent's own landing page in `slot="content"` so it hides whenever a child route is active.

```html
<n-views>
  <n-view path="/docs" page-title="Documentation">
    <!-- Persistent chrome shown for /docs and every /docs/* child route -->
    <div class="docs-shell">
      <aside aria-label="Docs sidebar">
        <n-view-link path="/docs" exact>Overview</n-view-link>
        <n-view-link path="/docs/install">Installation</n-view-link>
        <n-view-link path="/docs/routing">Routing</n-view-link>
      </aside>

      <!-- Shown ONLY when /docs matches exactly -->
      <article slot="content">
        <h1>Documentation Overview</h1>
        <p>Select a guide from the sidebar to get started.</p>
      </article>

      <!-- Child routes render alongside the shared sidebar -->
      <n-view path="/docs/install" page-title="Installation">
        <h1>Installation</h1>
        <p>Include the NENT module script in your document head.</p>
      </n-view>

      <n-view path="/docs/routing" page-title="Routing">
        <h1>Routing</h1>
        <p>Define routes declaratively using nested views.</p>
      </n-view>
    </div>
  </n-view>
</n-views>
```
