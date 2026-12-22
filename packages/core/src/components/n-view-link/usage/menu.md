When used in a navigation menu or tab bar, `<n-view-link>` automatically applies `active-class` (defaulting to `active`) whenever its `path` matches the current route. Add `exact` on root links so they are not marked active on child routes.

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
  >
    Contact
  </n-view-link>
</nav>
```
