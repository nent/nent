Render a breadcrumb trail of the current route and its parent routes using `mode="parents"`. Add `exclude-root` to omit the root `/` route from the trail.

```html
<nav aria-label="Breadcrumb">
  <n-view-link-list
    mode="parents"
    list-class="breadcrumb"
    item-class="breadcrumb-item"
    link-class="breadcrumb-link"
    active-class="active"
    exclude-root
  ></n-view-link-list>
</nav>
```
