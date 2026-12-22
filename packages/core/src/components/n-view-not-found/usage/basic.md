Place `<n-view-not-found>` inside `<n-views>` after your `<n-view>` routes to display fallback content whenever no route matches the active URL.

```html
<n-views>
  <n-view path="/" page-title="Home" exact>
    <h1>Home</h1>
  </n-view>

  <n-view path="/about" page-title="About">
    <h1>About</h1>
  </n-view>

  <n-view-not-found
    page-title="Page Not Found"
    transition="fade-in"
    scroll-top-offset="64"
  >
    <h1>404 - Page Not Found</h1>
    <p>The page you requested could not be found.</p>
    <n-view-link path="/">Return Home</n-view-link>
  </n-view-not-found>
</n-views>
```
