# N-VIEW-LINK-LIST

This component automatically lists out known routes using the current-route as the main context.


This makes it easy to list child-routes programmatically, versus hard-coded links for a variety of uses.


<!-- Auto Generated Below -->


## Overview

Displays a list of navigation links for routes related to the current route.

Supported modes:
- **siblings**: All routes at the same hierarchy level (navigation menus).
- **parents**: All ancestor routes (breadcrumbs).
- **children**: All direct child routes within the current hierarchy (sub-menus).
- **tree**: Full hierarchical navigation tree of all registered routes and nested child routes.

## Usage

### Breadcrumbs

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


### Menu

Render a navigation menu of the current route's sibling routes using `mode="siblings"`.

```html
<nav aria-label="Section Navigation">
  <n-view-link-list
    mode="siblings"
    list-class="nav-list"
    item-class="nav-item"
    link-class="nav-link"
    active-class="active"
  ></n-view-link-list>
</nav>
```


### Submenu

Render a sub-menu of the current route's direct child routes using `mode="children"`.

```html
<nav aria-label="Sub-navigation">
  <n-view-link-list
    mode="children"
    list-class="submenu-list"
    item-class="submenu-item"
    link-class="submenu-link"
    active-class="active"
  ></n-view-link-list>
</nav>
```


### Tree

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



## Properties

| Property      | Attribute      | Description                                                                                                                               | Type                                              | Default     |
| ------------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- | ----------- |
| `activeClass` | `active-class` | The active-class to use with the n-view-link elements.                                                                                    | `string`, `undefined`                             | `'active'`  |
| `excludeRoot` | `exclude-root` | Specify if the '/' route should be skipped in the list.                                                                                   | `boolean`                                         | `false`     |
| `itemClass`   | `item-class`   | The list-item-class to use with the li tag                                                                                                | `string`, `undefined`                             | `''`        |
| `linkClass`   | `link-class`   | The class to add to the anchor tag.                                                                                                       | `string`, `undefined`                             | `''`        |
| `listClass`   | `list-class`   | The list-class to use with the UL tag                                                                                                     | `string`, `undefined`                             | `''`        |
| `mode`        | `mode`         | The display mode for which routes to display: `'parents'` (breadcrumbs), `'siblings'`, `'children'`, or `'tree'` (full nested hierarchy). | `"children"`, `"parents"`, `"siblings"`, `"tree"` | `'parents'` |


## Dependencies

### Depends on

- [n-view-link](../n-view-link)

### Graph
```mermaid
graph TD;
  n-view-link-list --> n-view-link
  style n-view-link-list fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
