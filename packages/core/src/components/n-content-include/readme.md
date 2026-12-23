# N-CONTENT-INCLUDE

`<n-content-include>` fetches remote HTML fragments—or HTML fields extracted from a JSON API response—and renders them directly into the page. Use it to share headers, footers, navigation bars, banners, or modular page sections across static HTML files without a build-time templating engine.

## Key Concepts

- **Light DOM injection & styling**: Fetched markup is inserted inside a `<div class="remote-content">` child so your page's stylesheets apply naturally. While no content is loaded, the host element is marked `hidden`.
- **Routing & element enhancement**: When [`<n-views>`](/components/n-views) is active, internal anchor links inside the included HTML are automatically captured for SPA navigation. When [`<n-elements>`](/components/n-elements) is enabled, declarative attributes such as `n-show-when`, `n-hide-when`, `n-class-when`, and `n-value-from` inside the included HTML are resolved automatically.
- **Deferred & conditional fetching**: Add `defer-load` to skip fetching until the attribute is removed (parent [`<n-view>`](/components/n-view) and [`<n-view-prompt>`](/components/n-view-prompt) elements clear `defer-load` automatically when their route activates). Use `when` with a [data predicate](/data) to fetch only when a condition is met.
- **Data tokens & reactivity**: Tokens in `src` (such as `/partials/{{session:locale}}/banner.html`) are resolved automatically when [`<n-data>`](/components/n-data) is present. Add `resolve-tokens` to also interpolate tokens inside the fetched HTML and re-render whenever data or routes change.
- **Extracting HTML from JSON**: Set `json` to a [JSONata](https://try.jsonata.org) expression to pull an HTML string out of a JSON payload. JSONata is loaded on demand from jsDelivr CDN (or your own `jsonata-src`).

## Related

- [`<n-content-markdown>`](/components/n-content-markdown) — Fetch and render remote or inline Markdown.
- [`<n-content-template>`](/components/n-content-template) — Bind JSON or GraphQL data to an HTML `<template>`.
- [`<n-view>`](/components/n-view) — Route-scoped views that automatically activate deferred children.
- [Content Guide](/content) & [Data Guide](/data)

<!-- Auto Generated Below -->


## Overview

This element fetches remote HTML and renders it safely and directly
into the page when and where you tell it to, as soon as it renders.

## Usage

### Basic

Use `<n-content-include>` to compose pages from shared HTML partials—such as a global header, promotional banner, and footer—so updates propagate everywhere from a single file.

```html
<body>
  <header>
    <n-content-include src="/partials/site-header.html"></n-content-include>
  </header>

  <main>
    <n-content-include
      src="/partials/promo-banner.html"
      mode="same-origin"
    ></n-content-include>
    <h1>Documentation</h1>
    <p>Welcome to the guide.</p>
  </main>

  <footer>
    <n-content-include src="/partials/site-footer.html"></n-content-include>
  </footer>
</body>
```


### Cdn-versions

When using the `json` attribute to extract an HTML string from a JSON API response via JSONata, `<n-content-include>` inherits `jsonata-version` (default `'2.3.3'`) and `jsonata-src` from [`<n-data>`](/components/n-data). Override either attribute per element to pin a CDN version or load a self-hosted copy.

```html
<!-- Pin a specific JSONata CDN version for this element -->
<n-content-include
  src="/api/page.json"
  json="data.bodyHtml"
  jsonata-version="2.3.3"
></n-content-include>

<!-- Load a self-hosted JSONata script (overrides jsonata-version and <n-data>) -->
<n-content-include
  src="/api/page.json"
  json="data.bodyHtml"
  jsonata-src="/vendor/jsonata/jsonata.min.js"
></n-content-include>
```


### Conditional-deferred

Delay fetching below-the-fold or route-specific fragments with `defer-load`, or gate rendering behind a [`<n-data>`](/components/n-data) predicate using `when`.

#### Lazy-Loading Inside a Route View

When placed inside an [`<n-view>`](/components/n-view) or [`<n-view-prompt>`](/components/n-view-prompt), `defer-load` is removed automatically as soon as the route becomes active.

```html
<n-views>
  <n-view path="/pricing" page-title="Pricing">
    <n-content-include
      src="/partials/pricing-table.html"
      defer-load
    ></n-content-include>
  </n-view>
</n-views>
```

#### Conditional Loading with `when`

Combine `when` with a data provider predicate so the remote fragment is only fetched and rendered when the condition evaluates to `true`.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<n-content-include
  src="/partials/member-dashboard.html"
  when="{{session:authenticated}} == true"
></n-content-include>
```

#### Programmatic Trigger

Remove `defer-load` from JavaScript to load an include on demand (for example, when expanding a section):

```html
<n-content-include
  id="details-panel"
  src="/partials/product-specs.html"
  defer-load
></n-content-include>

<script>
  document
    .querySelector('#details-panel')
    .removeAttribute('defer-load')
</script>
```


### Dynamic-tokens

Use data tokens inside `src` to load locale-, user-, or tier-specific partials dynamically, and add `resolve-tokens` to interpolate tokens inside the fetched HTML and re-render whenever session data changes.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<!-- Fetch only once a plan tier exists, and resolve tokens inside the partial -->
<n-content-include
  src="/partials/plans/{{session:tier}}.html"
  when="{{session:tier}}"
  resolve-tokens
></n-content-include>
```

#### `/partials/plans/pro.html`

```html
<section class="plan-summary">
  <h2>Welcome, {{session:name?Valued Customer}}</h2>
  <p>Your active tier is <strong>{{session:tier}}</strong>.</p>
</section>
```



## Properties

| Property           | Attribute         | Description                                                                                                                                                                     | Type                                                 | Default     |
| ------------------ | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ----------- |
| `deferLoad`        | `defer-load`      | If set, disables auto-rendering of this instance. To fetch the contents change to false or remove attribute.                                                                    | `boolean`                                            | `false`     |
| `json`             | `json`            | The JSONata expression to select the HTML from a json response. see <https://try.jsonata.org> for more info.                                                                    | `string \| undefined`                                | `undefined` |
| `jsonataSrc`       | `jsonata-src`     | Custom script URL for `jsonata` when using the `json` filter. Overrides `jsonata-version` and `<n-data jsonata-src>`. Useful for self-hosting or custom CDN/bundle paths.       | `string \| undefined`                                | `undefined` |
| `jsonataVersion`   | `jsonata-version` | The version of `jsonata` to load at runtime from jsDelivr CDN when using the `json` filter. Falls back to `<n-data jsonata-version>` or `'2.3.3'`. Overridden by `jsonata-src`. | `string \| undefined`                                | `undefined` |
| `mode`             | `mode`            | Cross Origin Mode                                                                                                                                                               | `"cors" \| "navigate" \| "no-cors" \| "same-origin"` | `'cors'`    |
| `resolveTokens`    | `resolve-tokens`  | Before rendering HTML, replace any data-tokens with their resolved values. This also commands this element to re-render its HTML for data-changes. This can affect performance. | `boolean`                                            | `false`     |
| `src` _(required)_ | `src`             | Remote Template URL                                                                                                                                                             | `string`                                             | `undefined` |
| `when`             | `when`            | A data-token predicate to advise this element when to render (useful if used in a dynamic route or if tokens are used in the 'src' attribute)                                   | `string \| undefined`                                | `undefined` |


----------------------------------------------

NENT v0.10.11 - Copyright 2022 [all rights reserved]
