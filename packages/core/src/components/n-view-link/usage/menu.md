Use `<n-view-link>` in a navigation bar or tab strip to highlight the active section automatically. Add `exact` to the root `/` link so it is only active on the home route, while section links like `/products` remain active across nested child routes (such as `/products/pro`).

```html
<nav aria-label="Primary">
  <n-view-link
    path="/"
    link-class="nav-link"
    active-class="is-active"
    exact
  >
    Home
  </n-view-link>

  <!-- Prefix match: stays active on /products and /products/* -->
  <n-view-link
    path="/products"
    link-class="nav-link"
    active-class="is-active"
  >
    Products
  </n-view-link>

  <n-view-link
    path="/contact"
    link-class="nav-link"
    active-class="is-active"
    exact
  >
    Contact
  </n-view-link>
</nav>
```
