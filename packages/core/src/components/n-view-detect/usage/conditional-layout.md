Omit `slot="inactive"` to show a banner or sidebar only on matching routes, or omit `slot="active"` to hide global marketing chrome on focused routes like login or checkout.

```html
<n-views>
  <!-- Promo banner: hidden on /pricing and /checkout, shown everywhere else -->
  <n-view-detect route="/" route-match="^/(pricing|checkout)">
    <div slot="inactive" class="promo-banner">
      Save 20% on annual plans &mdash;
      <n-view-link path="/pricing">See Pricing</n-view-link>
    </div>
  </n-view-detect>

  <div class="app-layout">
    <!-- Documentation sidebar: rendered only while browsing /docs/* -->
    <n-view-detect route="/docs">
      <aside slot="active" class="docs-sidebar" aria-label="Docs navigation">
        <n-view-link-list mode="tree" exclude-root></n-view-link-list>
      </aside>
    </n-view-detect>

    <main>
      <n-view path="/" page-title="Home" exact><h1>Home</h1></n-view>
      <n-view path="/pricing" page-title="Pricing"><h1>Pricing</h1></n-view>
      <n-view path="/docs" page-title="Docs"><h1>Docs</h1></n-view>
    </main>
  </div>
</n-views>
```
