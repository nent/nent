# N-VIEW-LINK-LIST

The `<n-view-link-list>` element automatically generates semantic `<ul>` / `<li>` navigation lists of [`<n-view-link>`](/components/n-view-link) items derived from your declared [`<n-view>`](/components/n-view) hierarchy. Instead of maintaining duplicated link menus by hand, declare your routes once and let `<n-view-link-list>` render breadcrumbs, section tabs, sub-menus, or a full site navigation tree.

## Display Modes

| Mode | Routes Rendered | Context Scope | Honors `exclude-root` | Dynamic `:param` Routes | Common Use Case |
| --- | --- | --- | --- | --- | --- |
| `parents` *(default)* | Ancestor trail up to the current route | Enclosing view or active route | Yes (omits leading root item) | Substitutes active `:param` values | Breadcrumbs |
| `siblings` | Routes sharing the same parent (or all top-level routes) | Enclosing view or active route | No | Substitutes active `:param` values | Top nav / section tabs |
| `children` | Direct child routes of the context route | Enclosing view or active route | No | Substitutes active `:param` values | Section sub-menus / TOC |
| `tree` | Full nested hierarchy of all registered routes and children | Entire [`<n-views>`](/components/n-views) router | Yes (omits top-level `/` route) | Automatically filtered out | Site sidebar / drawer navigation |

## Key Behaviors & Styling Tips

- **DOM ordering**: Routes in `siblings`, `children`, and `tree` modes are automatically sorted to match the exact order their `<n-view>` elements appear in the DOM, and each link uses the route's resolved `page-title` (falling back to its `path` in `tree` mode).
- **Dynamic `:param` filtering**: In `tree` mode, parameterized routes (such as `/users/:id`) are automatically omitted because they do not have a static destination URL. In `parents`, `siblings`, and `children` modes, `:param` segments are filled from the active route's matched parameters.
- **Scoped vs. global placement**: For `parents`, `siblings`, and `children`, placing `<n-view-link-list>` inside an `<n-view>` scopes the list to that view; placing it in global chrome inside `<n-views>` updates the list dynamically as routes change. `tree` mode always reflects the full router hierarchy regardless of placement.
- **Styling & pure-NENT hamburger drawers**: `<n-view-link-list>` renders in light DOM (`shadow: false`) using `list-class` (`<ul>`), `item-class` (`<li>`), `link-class` (`<a>`), and `active-class` (passed to `<n-view-link exact>`). Because `<n-view-link>` lets clicks bubble while navigating, you can build a zero-JS mobile drawer by wrapping `<n-view-link-list mode="tree">` inside an [`<n-action-activator>`](/components/n-action-activator) (`target-element="#site-drawer a"`, `target-event="click"`) that dispatches `<n-action topic="elements" command="remove-classes" data-selector="#site-drawer" data-classes="open">` alongside a hamburger toggle button using `command="toggle-class"` (requires [`<n-elements>`](/components/n-elements)).

## Related Elements

- [`<n-views>`](/components/n-views), [`<n-view>`](/components/n-view), [`<n-view-link>`](/components/n-view-link), [`<n-view-link-next>`](/components/n-view-link-next), [`<n-view-link-back>`](/components/n-view-link-back), [`<n-action-activator>`](/components/n-action-activator), and [`<n-elements>`](/components/n-elements).
- See the [Routing](/routing) and [Actions](/actions) guides for more patterns.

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
| `activeClass` | `active-class` | The active-class to use with the n-view-link elements.                                                                                    | `string \| undefined`                             | `'active'`  |
| `excludeRoot` | `exclude-root` | Specify if the '/' route should be skipped in the list.                                                                                   | `boolean`                                         | `false`     |
| `itemClass`   | `item-class`   | The list-item-class to use with the li tag                                                                                                | `string \| undefined`                             | `''`        |
| `linkClass`   | `link-class`   | The class to add to the anchor tag.                                                                                                       | `string \| undefined`                             | `''`        |
| `listClass`   | `list-class`   | The list-class to use with the UL tag                                                                                                     | `string \| undefined`                             | `''`        |
| `mode`        | `mode`         | The display mode for which routes to display: `'parents'` (breadcrumbs), `'siblings'`, `'children'`, or `'tree'` (full nested hierarchy). | `"children" \| "parents" \| "siblings" \| "tree"` | `'parents'` |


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

NENT v0.10.11 - Copyright 2022 [all rights reserved]
