# N-VIEW-LINK

The element should be used in place of an `a` tag to navigate without refreshing the page. This element supports an active-class that will be applied when the route in `href` matches the route of the app. This is helpful for menus, bread-crumbs, and tabs.



<!-- Auto Generated Below -->


## Overview

Navigates between `<n-view>` routes without a full page reload, replacing
standard `<a>` tags for client-side routing. Applies an active CSS class
whenever the route specified in `path` matches the active application route.

Helpful for highlighting active routes in menus, breadcrumbs, and tabs.

## Usage

### Menu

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


### View

Create client-side navigation links by setting the destination route on the `path` attribute. Add `validate` to prevent navigation when inputs in the active view are invalid.

```html
<n-view-link path="/about">About Us</n-view-link>

<n-view-link path="/checkout/confirm" link-class="btn" validate>
  Continue to Confirmation
</n-view-link>
```



## Properties

| Property            | Attribute      | Description                                                                                          | Type                  | Default     |
| ------------------- | -------------- | ---------------------------------------------------------------------------------------------------- | --------------------- | ----------- |
| `activeClass`       | `active-class` | The class to add when the matching route is active in the browser                                    | `string`              | `'active'`  |
| `debug`             | `debug`        | Provide log messages for path matching.                                                              | `boolean`             | `false`     |
| `exact`             | `exact`        | Only apply the active class on an exact path match, and not on child routes.                         | `boolean`             | `false`     |
| `linkClass`         | `link-class`   | The class to add to the anchor tag.                                                                  | `string`, `undefined` | `undefined` |
| `path` _(required)_ | `path`         | The destination route for this link                                                                  | `string`              | `undefined` |
| `strict`            | `strict`       | Require a strict path match including trailing slashes and case sensitivity.                         | `boolean`             | `true`      |
| `validate`          | `validate`     | Validates any current-route inputs before navigating. Disables navigation if any inputs are invalid. | `boolean`             | `false`     |


## Slots

| Slot | Description                                                   |
| ---- | ------------------------------------------------------------- |
|      | Link text or child markup rendered inside the anchor element. |


## Dependencies

### Used by

 - [n-view-link-back](../n-view-link-back)
 - [n-view-link-list](../n-view-link-list)
 - [n-view-link-next](../n-view-link-next)

### Graph
```mermaid
graph TD;
  n-view-link-back --> n-view-link
  n-view-link-list --> n-view-link
  n-view-link-next --> n-view-link
  style n-view-link fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
