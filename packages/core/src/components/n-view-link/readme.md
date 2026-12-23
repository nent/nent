# N-VIEW-LINK

The `<n-view-link>` element replaces standard `<a>` tags for client-side navigation between [`<n-view>`](/components/n-view) routes without full page reloads. It renders a semantic light-DOM `<a>` element targeting the route specified in `path` and automatically applies an active CSS class (`active-class`, defaulting to `'active'`) whenever that route matches the active URL.

## Key Concepts

- **Active state & `exact` matching**: By default `exact` is `false`, so a link to `path="/products"` stays highlighted on nested child routes like `/products/42`. Add `exact` to root links (`path="/"`) or overview tabs so they only receive `active-class` on an exact match.
- **Relative & root-aware paths**: Inside an `<n-view>` or [`<n-view-prompt>`](/components/n-view-prompt), relative `path` values resolve against the enclosing view's path, and absolute paths automatically respect the `root` configured on [`<n-views>`](/components/n-views).
- **Click bubbling for ancestor `<n-action-activator>`**: `<n-view-link>` calls `preventDefault()` to avoid a browser reload while allowing the `click` event to bubble naturally up the DOM. Wrapping links inside an [`<n-action-activator>`](/components/n-action-activator) lets you pair navigation with side effects—such as automatically closing a slide-out navigation drawer via [`<n-elements>`](/components/n-elements)—without writing JavaScript.
- **Browser-native UX**: Modified clicks (`Cmd`/`Ctrl`/`Shift`/`Alt`-click) bypass client-side interception so visitors can still open links in a new tab or window.
- **Keyboard access**: The rendered `<a>` is focusable and follows the link on `Enter`. A `tabindex` set on `<n-view-link>` is moved to the anchor.
- **Optional input validation**: Add `validate` to check all inputs in the active route before navigating, preventing navigation if any field fails native Constraint Validation.

## Related Elements

- [`<n-views>`](/components/n-views), [`<n-view>`](/components/n-view), [`<n-view-link-list>`](/components/n-view-link-list), [`<n-view-link-next>`](/components/n-view-link-next), [`<n-view-link-back>`](/components/n-view-link-back), and [`<n-action-activator>`](/components/n-action-activator).
- See the [Routing](/routing) and [Actions](/actions) guides for more patterns.

<!-- Auto Generated Below -->


## Overview

Navigates between `<n-view>` routes without a full page reload, replacing
standard `<a>` tags for client-side routing. Applies an active CSS class
whenever the route specified in `path` matches the active application route.

Helpful for highlighting active routes in menus, breadcrumbs, and tabs.

## Usage

### Drawer Close

Because `<n-view-link>` allows click events to bubble up while navigating, you can place navigation links inside an `<n-action-activator>` drawer so clicking any link both switches routes and closes the drawer—with zero custom JavaScript.

```html
<n-elements></n-elements>

<n-views>
  <header>
    <n-action-activator activate="on-element-event">
      <button type="button" aria-label="Toggle menu">Menu</button>
      <n-action
        topic="elements"
        command="toggle-class"
        data-selector="#mobile-drawer"
        data-class-name="open"
      ></n-action>
    </n-action-activator>
  </header>

  <aside id="mobile-drawer" class="drawer">
    <n-action-activator
      activate="on-element-event"
      target-element="#mobile-drawer a"
      target-event="click"
    >
      <nav aria-label="Mobile">
        <n-view-link path="/" link-class="drawer-link" exact>Home</n-view-link>
        <n-view-link path="/docs" link-class="drawer-link">Docs</n-view-link>
        <n-view-link path="/pricing" link-class="drawer-link">Pricing</n-view-link>
      </nav>
      <n-action
        topic="elements"
        command="remove-classes"
        data-selector="#mobile-drawer"
        data-classes="open"
      ></n-action>
    </n-action-activator>
  </aside>

  <main>
    <n-view path="/" page-title="Home" exact><h1>Home</h1></n-view>
    <n-view path="/docs" page-title="Docs"><h1>Docs</h1></n-view>
    <n-view path="/pricing" page-title="Pricing"><h1>Pricing</h1></n-view>
  </main>
</n-views>
```


### Menu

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


### Styled Buttons

Pass CSS utility or component classes to the rendered `<a>` via `link-class`, and nest icons, labels, or badges inside the default slot to build styled button and card links.

```html
<div class="cta-group">
  <n-view-link
    path="/getting-started"
    link-class="btn btn-primary"
    title="Start the quick-start tutorial"
  >
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
      <path d="M3 2l10 6-10 6V2z" fill="currentColor" />
    </svg>
    <span>Get Started</span>
  </n-view-link>

  <n-view-link
    path="/releases"
    link-class="btn btn-outline"
    active-class="btn-active"
  >
    <span>What&rsquo;s New</span>
    <span class="badge">v1</span>
  </n-view-link>
</div>
```


### View

Set `path` to an absolute route or a relative child path inside an `<n-view>`. Add `validate` to block navigation whenever form inputs in the current route fail native HTML validation.

```html
<n-view path="/checkout" page-title="Checkout">
  <section slot="content">
    <h1>Shipping Details</h1>
    <label for="zip">Postal Code</label>
    <input id="zip" name="zip" type="text" required pattern="[0-9]{5}" />

    <!-- Relative path resolves to /checkout/confirm; blocked until #zip is valid -->
    <n-view-link path="confirm" link-class="btn-primary" validate>
      Continue to Confirmation
    </n-view-link>
  </section>

  <n-view path="/checkout/confirm" page-title="Confirm Order">
    <h1>Confirm Your Order</h1>
    <n-view-link path="/checkout">Edit Shipping Details</n-view-link>
  </n-view>
</n-view>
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
