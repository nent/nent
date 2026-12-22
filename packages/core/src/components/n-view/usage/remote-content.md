Split large applications across multiple HTML partials using `content-src` (lazy-loaded into `slot="content"` only on exact match) or `src` (lazy-loaded into the default slot, ideal when an external file also declares nested child `<n-view>` routes).

```html
<n-views>
  <nav aria-label="Primary">
    <n-view-link path="/" exact>Home</n-view-link>
    <n-view-link path="/pricing">Pricing</n-view-link>
    <n-view-link path="/guides">Guides</n-view-link>
  </nav>

  <n-view path="/" page-title="Home" exact>
    <h1>Home</h1>
  </n-view>

  <!-- Exact-match partial injected into slot="content" and removed on exit -->
  <n-view
    path="/pricing"
    page-title="Pricing"
    content-src="/partials/pricing.html"
    mode="same-origin"
  ></n-view>

  <!-- External route file that may contain shared chrome, slot="content", and child <n-view> elements -->
  <n-view
    path="/guides"
    page-title="Guides"
    src="/routes/guides-section.html"
  ></n-view>
</n-views>
```
