# N-CONTENT-TEMPLATE

Render data directly into HTML using declarative expressions. This element renders the expression with all data-tokens replaced with the values provided by the provider.

## Element

```html
<n-content-template>
  <template>
    <any>{{expression}}</any>
  </template>
</n-content-template>
```

<!-- Auto Generated Below -->


## Overview

Render data directly into HTML using declarative expressions.
This element renders the expression with all data-tokens
replaced with the values provided by the provider.

## Usage

### Basic

Render a single text expression with tokens from any registered data provider using the `text` attribute.

```html
<n-content-template text="Hello, {{session:name}}!"></n-content-template>
```

#### Template Interpolation

Provide a child `<template>` element to render interpolated HTML. Tokens inside the `<template>` are resolved against registered data providers, `data-*` attributes, inline JSON, or remote `src` data.

```html
<n-content-template>
  <template>
    <h1>Hello {{session:name}}!</h1>
  </template>
</n-content-template>
```

> Note: HTML template interpolation is supported only inside a child `<template>` element.


### Cdn-versions

When using the `filter` attribute to query or transform remote JSON with JSONata, `<n-content-template>` inherits `jsonata-version` (default `'2.3.0'`) and `jsonata-src` from `<n-data>`. Override either attribute per element if needed.

```html
<!-- Pin a specific JSONata CDN version for this element -->
<n-content-template
  src="/data/account.json"
  filter="Account.Order[0].Product[0].SKU"
  jsonata-version="2.3.0"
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


### Graphql

Add the `graphql` attribute to `POST` a GraphQL query placed inside a child `<script>` tag to the `src` endpoint, optionally transforming the JSON response with a JSONata `filter`.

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
    Total: {{data:item}}
  </template>
</n-content-template>
```

#### GraphQL Response

```json
{
  "data": {
    "cart": [
      {
        "items": [
          {
            "count": 3,
            "cost": 5
          },
          {
            "count": 3,
            "cost": 8
          }
        ],
        "effective": "2022-06-01"
      }
    ]
  }
}
```

#### Filtered Result

The JSONata `filter` expression reduces the response above to `39`, which renders inside `<template>` as:

```html
Total: 39
```


### Json

Provide inline JSON data to a template using a child `<script type="application/json">` tag.

```html
<n-content-template>
  <script type="application/json">
    {
      "name": "Stella",
      "age": 35
    }
  </script>
  <template>
    <h1>{{data:name}} is {{data:age}}</h1>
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
| `jsonataVersion` | `jsonata-version` | The version of `jsonata` to load at runtime from jsDelivr CDN when using the `filter` attribute. Falls back to `<n-data jsonata-version>` or `'2.3.0'`. Overridden by `jsonata-src`. | `string`, `undefined`                                | `undefined` |
| `mode`           | `mode`            | Cross Origin Mode                                                                                                                                                                    | `"cors"`, `"navigate"`, `"no-cors"`, `"same-origin"` | `'cors'`    |
| `noCache`        | `no-cache`        | Force render with data & route changes.                                                                                                                                              | `boolean`                                            | `false`     |
| `src`            | `src`             | The URL to remote JSON data to bind to this template                                                                                                                                 | `string`, `undefined`                                | `undefined` |
| `text`           | `text`            | The data expression to obtain a value for rendering as inner-text for this element.                                                                                                  | `string`, `undefined`                                | `undefined` |
| `when`           | `when`            | A data-token predicate to advise this element when to render (useful if used in a dynamic route or if tokens are used in the 'src' attribute)                                        | `string`, `undefined`                                | `undefined` |


----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
