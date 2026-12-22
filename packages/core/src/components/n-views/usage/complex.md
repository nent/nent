Configure a custom `root` base path, fixed-header `scroll-top-offset`, global `transition`, initial `start-path` redirect, and the built-in `not-found` fallback slot.

```html
<n-views
  root="/app"
  scroll-top-offset="64"
  transition="fade-in"
  start-path="/home"
  not-found
>
  <n-view path="/home" page-title="Home" exact>
    <h1>Home</h1>
  </n-view>

  <n-view path="/settings" page-title="Settings">
    <h1>Settings</h1>
  </n-view>

  <section slot="not-found">
    <h1>Page Not Found</h1>
    <n-view-link path="/home">Return Home</n-view-link>
  </section>
</n-views>
```
