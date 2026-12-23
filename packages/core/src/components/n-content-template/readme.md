# N-CONTENT-TEMPLATE

`<n-content-template>` renders dynamic text or HTML by replacing `{{provider:key}}` tokens with live values from [`<n-data>`](/components/n-data) providers, host `data-*` attributes, inline JSON, REST endpoints, or GraphQL APIs. Whenever data or routes change, `<n-content-template>` re-renders its output automatically so your HTML stays in sync without writing boilerplate DOM update code.

## Key Concepts

- **Inline text vs. HTML template**:
  - Set the `text` attribute for lightweight inline text (rendered inside `<span class="dynamic">`).
  - Provide a child `<template>` element for structured HTML (rendered inside `<div class="dynamic">`).
- **Flexible local & remote data sources**: Tokens prefixed with `data:` read from the element's resolved data context, which supports:
  1. Host `data-*` attributes (for example, `data-greeting="Hello"` -> `{{data:greeting}}`).
  2. An inline `<script type="application/json">` block (when `graphql` is not set).
  3. A remote JSON endpoint via `src` (fetched with `GET`, or `POST` with `{ query }` from the child `<script>` when `graphql` is set), optionally transformed by a [JSONata](https://try.jsonata.org) `filter`. When `filter` returns a primitive scalar, access it with `{{data:item}}`.
  4. Any registered `<n-data>` provider (`{{session:...}}`, `{{storage:...}}`, `{{route:...}}`, etc.), with optional fallback defaults (`{{session:name?Guest}}`).
- **Deferred rendering & integration**: Use `when` and `defer-load` to control when remote requests or renders run (parent [`<n-view>`](/components/n-view) routes clear `defer-load` automatically). Rendered markup automatically resolves [`<n-elements>`](/components/n-elements) attributes and captures internal [`<n-views>`](/components/n-views) links.

## Related

- [`<n-content-repeat>`](/components/n-content-repeat) — Render a `<template>` once per item in an array.
- [`<n-content-show>`](/components/n-content-show) — Conditionally toggle visibility with a `when` predicate.
- [`<n-data>`](/components/n-data) — Enables data providers, token resolution, and default JSONata settings.
- [Content Guide](/content) & [Data Guide](/data)

<!-- Auto Generated Below -->


## Overview

Render data directly into HTML using declarative expressions.
This element renders the expression with all data-tokens
replaced with the values provided by the provider.

## Usage

### Basic

Use the `text` attribute to inject inline values from any registered [`<n-data>`](/components/n-data) provider, or nest a `<template>` element for multi-tag HTML. Host `data-*` attributes are also exposed through the `data:` token prefix.

#### Inline Text Token

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<p>
  <n-content-template text="Hello, {{session:name?Guest}}!"></n-content-template>
</p>
```

#### Child `<template>` with Host `data-*` Attributes

```html live
<n-content-template data-greeting="Welcome back" data-role="Editor">
  <template>
    <div class="profile-banner">
      <strong>{{data:greeting}}, {{storage:name?Friend}}</strong>
      <span class="badge bg-secondary ms-2">{{data:role}}</span>
    </div>
  </template>
</n-content-template>
```

> Note: HTML template interpolation is supported only inside a child `<template>` element.


### CDN Versions

When using `filter` to query or transform remote JSON with JSONata, `<n-content-template>` inherits `jsonata-version` (default `'2.3.3'`) and `jsonata-src` from [`<n-data>`](/components/n-data). Override either attribute per element to pin a CDN version or serve a self-hosted copy.

```html
<!-- Pin a specific JSONata CDN version for this element -->
<n-content-template
  src="/data/account.json"
  filter="Account.Order[0].Product[0].SKU"
  jsonata-version="2.3.3"
>
  <template>
    <b>{{data:item}}</b>
  </template>
</n-content-template>

<!-- Load a self-hosted JSONata script (overrides jsonata-version and <n-data>) -->
<n-content-template
  src="/data/account.json"
  filter="Account.Order[0].Product[0].SKU"
  jsonata-src="/vendor/jsonata/jsonata.min.js"
>
  <template>
    <b>{{data:item}}</b>
  </template>
</n-content-template>
```


### GraphQL

Add the `graphql` attribute to `POST` a GraphQL query from a child `<script>` tag to the `src` endpoint. Use `filter` with a JSONata expression to extract or aggregate fields from the GraphQL JSON response (access scalar filter results via `{{data:item}}`).

```html
<n-content-template
  graphql
  src="https://content.io/graphql"
  filter="$sum(data.cart.items.(cost*count))"
>
  <script type="application/graphql">
    query {
      cart {
        items {
          count
          cost
        }
      }
    }
  </script>
  <template>
    Total: ${{data:item}}
  </template>
</n-content-template>
```

#### Example GraphQL Response

```json
{
  "data": {
    "cart": [
      {
        "items": [
          { "count": 3, "cost": 5 },
          { "count": 3, "cost": 8 }
        ],
        "effective": "2022-06-01"
      }
    ]
  }
}
```

#### Rendered Output

The JSONata `filter` reduces the response above to `39`, which renders inside `<template>` as:

```html
Total: $39
```


### JSON

Provide structured inline JSON data via a child `<script type="application/json">` tag and bind top-level or nested properties with `{{data:...}}` tokens—including optional fallback values using `?default`.

```html live
<n-content-template>
  <script type="application/json">
    {
      "name": "Stella",
      "age": 35,
      "team": {
        "department": "Engineering"
      }
    }
  </script>
  <template>
    <article class="profile-card">
      <h4>{{data:name}} ({{data:age}})</h4>
      <p class="mb-1">Department: {{data:team.department}}</p>
      <p class="mb-0">Title: {{data:team.title?Team Member}}</p>
    </article>
  </template>
</n-content-template>
```


### Remote JSON

Fetch a JSON object from a REST endpoint with `src`, optionally reshape or aggregate the payload with a [JSONata](https://try.jsonata.org) `filter`, and gate fetching with `when` or `defer-load`.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<n-content-template
  src="/api/summary.json"
  filter="{ 'totalOrders': $count(orders), 'revenue': $sum(orders.total) }"
  when="{{session:authenticated}} == true"
  defer-load
>
  <template>
    <dl class="kpi-summary">
      <dt>Orders</dt>
      <dd>{{data:totalOrders}}</dd>
      <dt>Total Revenue</dt>
      <dd>${{data:revenue}}</dd>
    </dl>
  </template>
</n-content-template>
```



## Properties

| Property         | Attribute         | Description                                                                                                                                                                          | Type                                                 | Default     |
| ---------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------- | ----------- |
| `debug`          | `debug`           | Turn on debug statements for load, update and render events.                                                                                                                         | `boolean`                                            | `false`     |
| `deferLoad`      | `defer-load`      | If set, disables auto-rendering of this instance. To fetch the contents change to false or remove attribute.                                                                         | `boolean`                                            | `false`     |
| `filter`         | `filter`          | The JSONata query to filter the json items see <https://try.jsonata.org> for more info.                                                                                              | `string`, `undefined`                                | `undefined` |
| `graphql`        | `graphql`         | When declared, the child script tag is required and should be the query text for the request. Also, this forces the HTTP method to 'POST'.                                           | `boolean`                                            | `false`     |
| `jsonataSrc`     | `jsonata-src`     | Custom script URL for `jsonata` when using the `filter` attribute. Overrides `jsonata-version` and `<n-data jsonata-src>`. Useful for self-hosting or custom CDN/bundle paths.       | `string`, `undefined`                                | `undefined` |
| `jsonataVersion` | `jsonata-version` | The version of `jsonata` to load at runtime from jsDelivr CDN when using the `filter` attribute. Falls back to `<n-data jsonata-version>` or `'2.3.3'`. Overridden by `jsonata-src`. | `string`, `undefined`                                | `undefined` |
| `mode`           | `mode`            | Cross Origin Mode                                                                                                                                                                    | `"cors"`, `"navigate"`, `"no-cors"`, `"same-origin"` | `'cors'`    |
| `noCache`        | `no-cache`        | Force render with data & route changes.                                                                                                                                              | `boolean`                                            | `false`     |
| `src`            | `src`             | The URL to remote JSON data to bind to this template                                                                                                                                 | `string`, `undefined`                                | `undefined` |
| `text`           | `text`            | The data expression to obtain a value for rendering as inner-text for this element.                                                                                                  | `string`, `undefined`                                | `undefined` |
| `when`           | `when`            | A data-token predicate to advise this element when to render (useful if used in a dynamic route or if tokens are used in the 'src' attribute)                                        | `string`, `undefined`                                | `undefined` |


----------------------------------------------

NENT v0.10.11 - Copyright 2022 [all rights reserved]
