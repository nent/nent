# N-CONTENT-REPEAT

`<n-content-repeat>` renders a child `<template>` once for every item in a collection. Feed it an inline JSON array, a [`<n-data>`](/components/n-data) provider expression, a `<script type="application/json">` block, or a remote JSON endpoint, and optionally filter, sort, or reshape the items with a [JSONata](https://try.jsonata.org) query.

## Key Concepts

- **Item token context (`{{data:...}}`)**: Inside the child `<template>`, each array entry is exposed through the `data` provider:
  - **Primitive arrays** (e.g., `["one", "two"]`): use `{{data:item}}` to render the current value.
  - **Object arrays** (e.g., `[{ "name": "Ada", "profile": { "role": "Admin" } }]`): access fields by key (`{{data:name}}`), nested dot-notation (`{{data:profile.role}}`), or fallback defaults (`{{data:nickname?Guest}}`).
  - **Global providers**: mix item tokens with any registered data provider token (such as `{{session:currency}}` or `{{storage:locale}}`) inside the same template.
- **Three item sources**: Provide data via the `items` attribute (a JSON array string or a data token like `{{storage:cart}}`), a child `<script type="application/json">` tag, or the `items-src` URL.
- **JSONata filtering & reactivity**: The `filter` attribute accepts any JSONata expression (and can itself contain data tokens, such as `*[category='{{session:category}}']`) to filter, sort, or project items before rendering. Output is cached in `<div class="data-content">` after the first render unless `no-cache` is set—add `no-cache` whenever you want the list to re-render on data or route changes.
- **Deferred rendering & integration**: Use `defer-load` (cleared automatically by parent [`<n-view>`](/components/n-view) routes) or `when` predicates to delay rendering, and enable `debug` to log parsing and render steps. Rendered items automatically capture internal [`<n-views>`](/components/n-views) links and resolve [`<n-elements>`](/components/n-elements) attributes.

## Related

- [`<n-content-template>`](/components/n-content-template) — Render a single object or scalar value into a template.
- [`<n-data>`](/components/n-data) — Enables data providers, token resolution, and global JSONata configuration.
- [Content Guide](/content) & [Data Guide](/data)

<!-- Auto Generated Below -->


## Overview

This tag renders a template for each item in the configured array.
The item template uses value expressions to insert data from any
data provider as well as the item in the array.

## Usage

### Attributes

Pass a JSON array string directly to the `items` attribute, or bind it to a [`<n-data>`](/components/n-data) provider token. Add `no-cache` when binding to dynamic provider state so the list re-renders whenever the stored array changes.

#### Inline Primitive Array

Use `{{data:item}}` inside `<template>` when iterating over primitive strings or numbers:

```html live
<n-content-repeat items='["HTML", "CSS", "Web Components"]'>
  <template>
    <span class="badge bg-primary me-1">{{data:item}}</span>
  </template>
</n-content-repeat>
```

#### Dynamic Array from a Data Provider

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>

<n-content-repeat
  items="{{storage:cart-items}}"
  when="{{storage:cart-items}}"
  no-cache
>
  <template>
    <li class="cart-row">
      <span>{{data:productName}}</span>
      <strong>${{data:price?0.00}}</strong>
    </li>
  </template>
</n-content-repeat>
```


### CDN Versions

When using the `filter` attribute to query or transform items with JSONata, `<n-content-repeat>` inherits `jsonata-version` (default `'2.3.3'`) and `jsonata-src` from [`<n-data>`](/components/n-data). Override either attribute per element to pin a CDN version or load a self-hosted build.

```html
<!-- Pin a specific JSONata CDN version for this element -->
<n-content-repeat
  items-src="/data/orders.json"
  filter="[Account.Order.Product.SKU]"
  jsonata-version="2.3.3"
>
  <template>
    <div>{{data:item}}</div>
  </template>
</n-content-repeat>

<!-- Load a self-hosted JSONata script (overrides jsonata-version and <n-data>) -->
<n-content-repeat
  items-src="/data/orders.json"
  filter="[Account.Order.Product.SKU]"
  jsonata-src="/vendor/jsonata/jsonata.min.js"
>
  <template>
    <div>{{data:item}}</div>
  </template>
</n-content-repeat>
```


### Filtering JSONata

Use the `filter` attribute with a [JSONata](https://try.jsonata.org) query to filter, sort, and reshape a JSON API response before rendering each item. Because `filter` also resolves [`<n-data>`](/components/n-data) tokens, you can drive live filtering from session or storage state when paired with `no-cache`.

#### Filtering, Sorting, and Projecting from a JSON API

```html
<n-content-repeat
  items-src="/api/catalog.json"
  filter="products[inStock = true]^(price).{ 'title': name, 'cost': price, 'category': category }"
>
  <template>
    <article class="product-card">
      <h3>{{data:title}}</h3>
      <span class="category">{{data:category}}</span>
      <strong class="price">${{data:cost}}</strong>
    </article>
  </template>
</n-content-repeat>
```

#### Dynamic Filtering with Data Tokens

Include a provider token inside `filter` and add `no-cache` so changing `session:category` re-filters the list automatically:

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<n-content-repeat
  items-src="/api/catalog.json"
  filter="products[category = '{{session:category?all}}' or '{{session:category?all}}' = 'all']^(name)"
  no-cache
>
  <template>
    <div class="product-row">
      <span>{{data:name}}</span>
      <span>${{data:price}}</span>
    </div>
  </template>
</n-content-repeat>
```


### Remote

Fetch a JSON array from an API or static file using `items-src`. Combine with `defer-load` inside [`<n-view>`](/components/n-view) routes so the request only runs when the view activates, and add `cache-items` when filtering or re-rendering static datasets across reactive data updates without re-fetching.

```html
<n-content-repeat items-src="/data/team.json" defer-load cache-items>
  <template>
    <article class="member-card">
      <h3>{{data:name}}</h3>
      <p>{{data:role?Contributor}}</p>
      <a href="/team/{{data:slug}}">View Profile</a>
    </article>
  </template>
</n-content-repeat>
```


### Script

Embed an inline JSON array inside a child `<script type="application/json">` tag when you want structured, multi-field items directly in your HTML without an extra network request.

```html live
<n-content-repeat>
  <script type="application/json">
    [
      { "color": "#6d28d9", "name": "Bob", "meta": { "team": "Core" } },
      { "color": "#0d9488", "name": "Sally", "meta": { "team": "Design" } }
    ]
  </script>
  <template>
    <div style="padding: 0.45rem 0.75rem; margin-bottom: 0.4rem; border-left: 4px solid {{data:color}};">
      <strong>{{data:name}}</strong> — {{data:meta.team}}
    </div>
  </template>
</n-content-repeat>
```



## Properties

| Property         | Attribute         | Description                                                                                                                                                                          | Type                  | Default     |
| ---------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------- | ----------- |
| `cacheItems`     | `cache-items`     | Cache the parsed JSON payload from `items-src` in memory across re-renders when combined with `no-cache` (useful for live client-side filtering of a static JSON catalog).           | `boolean`             | `false`     |
| `debug`          | `debug`           | Turn on debug statements for load, update and render events.                                                                                                                         | `boolean`             | `false`     |
| `deferLoad`      | `defer-load`      | If set, disables auto-rendering of this instance. To fetch the contents change to false or remove attribute.                                                                         | `boolean`             | `false`     |
| `filter`         | `filter`          | The JSONata query to filter the json items see <https://try.jsonata.org> for more info.                                                                                              | `string`, `undefined` | `undefined` |
| `items`          | `items`           | The array-string or data expression to obtain a collection for rendering the template. {{session:cart.items}}                                                                        | `string`, `undefined` | `undefined` |
| `itemsSrc`       | `items-src`       | The URL to remote JSON collection to use for the items.                                                                                                                              | `string`, `undefined` | `undefined` |
| `jsonataSrc`     | `jsonata-src`     | Custom script URL for `jsonata` when using the `filter` attribute. Overrides `jsonata-version` and `<n-data jsonata-src>`. Useful for self-hosting or custom CDN/bundle paths.       | `string`, `undefined` | `undefined` |
| `jsonataVersion` | `jsonata-version` | The version of `jsonata` to load at runtime from jsDelivr CDN when using the `filter` attribute. Falls back to `<n-data jsonata-version>` or `'2.3.3'`. Overridden by `jsonata-src`. | `string`, `undefined` | `undefined` |
| `noCache`        | `no-cache`        | Force render with data & route changes.                                                                                                                                              | `boolean`             | `false`     |
| `when`           | `when`            | A data-token predicate to advise this element when to render (useful if used in a dynamic route or if tokens are used in the 'src' attribute)                                        | `string`, `undefined` | `undefined` |


## Slots

| Slot | Description                                                                                        |
| ---- | -------------------------------------------------------------------------------------------------- |
|      | Child `<template>` element (and optional inline JSON `<script>` element) used to render each item. |


----------------------------------------------

NENT v0.10.11 - Copyright 2022 [all rights reserved]
