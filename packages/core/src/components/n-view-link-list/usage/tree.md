Use `mode="tree"` to automatically render a full hierarchical navigation menu of all registered routes and their nested child routes—without hardcoding links.

```html
<n-views>
  <aside id="site-drawer">
    <n-view-link-list
      mode="tree"
      exclude-root
      list-class="nav-tree"
      item-class="nav-tree-item"
      link-class="nav-tree-link"
      active-class="active">
    </n-view-link-list>
  </aside>

  <n-view path="/" page-title="Home" exact></n-view>
  <n-view path="/guide" page-title="Guide">
    <n-view path="/guide/install" page-title="Install"></n-view>
    <n-view path="/guide/usage" page-title="Usage"></n-view>
  </n-view>
</n-views>
```
