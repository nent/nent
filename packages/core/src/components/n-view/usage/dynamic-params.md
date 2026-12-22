Define parameterized routes with `:param` segments and enable `<n-data>` to interpolate `{{route:...}}` tokens in metadata and remote HTML. Combine `resolve-tokens` and `no-cache` so navigating between different parameter values (such as `/products/101` to `/products/202`) re-fetches and re-renders fresh content.

```html
<n-data></n-data>

<n-views>
  <nav aria-label="Products">
    <n-view-link path="/products/starter">Starter Plan</n-view-link>
    <n-view-link path="/products/pro">Pro Plan</n-view-link>
  </nav>

  <n-view
    path="/products/:slug"
    page-title="Product: {{route:slug}}"
    page-description="Details for the {{route:slug}} package."
    content-src="/partials/products/{{route:slug}}.html"
    resolve-tokens
    no-cache
  ></n-view>
</n-views>
```
