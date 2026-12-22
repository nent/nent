When deploying an app under a subpath (such as `/docs` on a larger site), configure `root` on `<n-views>` so all child `<n-view>` routes and `<n-view-link>` destinations automatically resolve beneath that base path.

```html
<n-views root="/docs" scroll-top-offset="56" debug>
  <nav aria-label="Docs">
    <n-view-link path="/" exact>Overview</n-view-link>
    <n-view-link path="/install">Install</n-view-link>
    <n-view-link path="/api">API</n-view-link>
  </nav>

  <main>
    <!-- Matches /docs and /docs/ -->
    <n-view path="/" page-title="Docs Overview" exact>
      <h1>Documentation</h1>
      <p>Hosted under the <code>/docs</code> base path.</p>
    </n-view>

    <!-- Matches /docs/install -->
    <n-view path="/install" page-title="Installation">
      <h1>Installation</h1>
      <p>Add the script tag or install from npm.</p>
    </n-view>

    <!-- Matches /docs/api -->
    <n-view path="/api" page-title="API Reference">
      <h1>API Reference</h1>
    </n-view>
  </main>
</n-views>
```
