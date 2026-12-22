Define each route with `<n-view>` inside `<n-views>`. Place shared parent layout in the default slot, exact-route markup in `slot="content"`, or load remote HTML using `content-src`.

```html
<n-views>
  <n-view
    path="/"
    page-title="Home"
    page-description="Welcome page"
    transition="fade-in"
    exact
  >
    <h1>Home</h1>
    <p>Only visible on the exact root route.</p>
  </n-view>

  <n-view
    path="/docs"
    page-title="Documentation"
    scroll-top-offset="64"
  >
    <aside>
      <n-view-link path="/docs" exact>Overview</n-view-link>
      <n-view-link path="/docs/getting-started">Getting Started</n-view-link>
    </aside>

    <section slot="content">
      <h1>Documentation Overview</h1>
      <p>Displayed only when /docs matches exactly.</p>
    </section>

    <n-view
      path="/docs/getting-started"
      page-title="Getting Started"
      content-src="/partials/getting-started.html"
    ></n-view>
  </n-view>
</n-views>
```
