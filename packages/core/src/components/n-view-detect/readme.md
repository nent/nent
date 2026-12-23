# N-VIEW-DETECT

The `<n-view-detect>` element conditionally renders one of two named slots—`slot="active"` or `slot="inactive"`—depending on whether the current router URL matches a target `route` or `route-match` regular expression. Use it inside persistent layout chrome (headers, banners, sidebars, footers) to adapt UI elements to the active route without duplicating markup across every [`<n-view>`](/components/n-view).

## Key Concepts

- **Named slots only (`active` and `inactive`)**: `<n-view-detect>` renders `<slot name="active">` when matched and `<slot name="inactive">` when unmatched—there is no unnamed default slot. You can omit either slot when you only want content to appear in one state (for example, showing a banner only on matched routes, or hiding a CTA on a specific route).
- **Prefix vs. exact matching**: `exact` defaults to `false`, meaning `route="/docs"` matches `/docs` as well as nested child paths like `/docs/routing`. Add the `exact` attribute when you want to match only the exact path.
- **Regex matching & `strict`**: Supply `route-match` with a regular expression string to match multiple paths or dynamic patterns; when `route-match` is set, it takes precedence over `route`. By default `strict` is `true` (case-sensitive and trailing-slash sensitive); set `strict="false"` for case-insensitive matching.
- **Relative route resolution**: When placed inside an `<n-view>` or [`<n-view-prompt>`](/components/n-view-prompt), a relative `route` value resolves against that parent route's path.

## Related Elements

- [`<n-views>`](/components/n-views), [`<n-view>`](/components/n-view), [`<n-view-link>`](/components/n-view-link), and [`<n-elements>`](/components/n-elements).
- See the [Routing](/routing) documentation for more layout and navigation patterns.

<!-- Auto Generated Below -->


## Overview

Conditionally renders slotted content based on whether the active route matches.

## Usage

### Basic

Add `exact` to match only a specific route (excluding child routes), swapping between `slot="active"` and `slot="inactive"` content in a persistent header.

```html
<n-views>
  <header>
    <n-view-detect route="/settings" exact>
      <span slot="active" class="badge">Viewing Settings</span>
      <n-view-link slot="inactive" path="/settings">Open Settings</n-view-link>
    </n-view-detect>
  </header>

  <n-view path="/" page-title="Home" exact>
    <h1>Home</h1>
  </n-view>
  <n-view path="/settings" page-title="Settings">
    <h1>Settings</h1>
  </n-view>
</n-views>
```


### Conditional-layout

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


### Prefix-matching

Because `exact` defaults to `false`, omitting it (or setting `exact="false"`) matches the route and all of its nested child routes—useful for keeping section indicators or contextual links active across an entire subsection.

```html
<n-views>
  <header>
    <n-view-detect route="/docs">
      <div slot="active" class="section-bar">
        <strong>Documentation</strong>
        <n-view-link path="/docs/api">API Reference</n-view-link>
      </div>
      <div slot="inactive" class="section-bar">
        <n-view-link path="/docs">Browse Documentation</n-view-link>
      </div>
    </n-view-detect>
  </header>

  <n-view path="/" page-title="Home" exact>
    <h1>Home</h1>
  </n-view>
  <n-view path="/docs" page-title="Docs">
    <section slot="content"><h1>Docs Home</h1></section>
    <n-view path="/docs/api" page-title="API Reference">
      <h1>API Reference</h1>
    </n-view>
  </n-view>
</n-views>
```


### Regex-routes

Use `route-match` with a regular expression to match multiple routes or path patterns in a single `<n-view-detect>`. Set `strict="false"` when you want case-insensitive matching.

```html
<n-views>
  <header>
    <n-view-detect
      route="/"
      route-match="^/(checkout|cart|billing)(/.*)?$"
      strict="false"
    >
      <p slot="active" class="trust-badge">
        256-bit Encrypted Checkout &mdash; Need help? Call 555-0199.
      </p>
      <n-view-link slot="inactive" path="/cart">View Cart</n-view-link>
    </n-view-detect>
  </header>

  <n-view path="/" page-title="Store" exact><h1>Storefront</h1></n-view>
  <n-view path="/cart" page-title="Cart"><h1>Your Cart</h1></n-view>
  <n-view path="/checkout" page-title="Checkout"><h1>Checkout</h1></n-view>
  <n-view path="/billing/confirm" page-title="Confirm"><h1>Confirm Order</h1></n-view>
</n-views>
```



## Properties

| Property             | Attribute     | Description                                                                       | Type                                                    | Default     |
| -------------------- | ------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------- | ----------- |
| `exact`              | `exact`       | Only match when the active route matches `route` exactly, excluding child routes. | `boolean`                                               | `false`     |
| `route` _(required)_ | `route`       | The route path that activates the `active` slot when matched.                     | `string`                                                | `undefined` |
| `routeMatch`         | `route-match` | Optional regular expression pattern to match against the active route.            | `(string \| RegExp)[] \| RegExp \| string \| undefined` | `undefined` |
| `strict`             | `strict`      | Match strictly, including trailing slashes and case sensitivity.                  | `boolean`                                               | `true`      |


## Slots

| Slot         | Description                                             |
| ------------ | ------------------------------------------------------- |
| `"active"`   | Content displayed when the active route matches.        |
| `"inactive"` | Content displayed when the active route does not match. |


----------------------------------------------

NENT v0.10.11 - Copyright 2022 [all rights reserved]
