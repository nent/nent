# N-CONTENT-REPEAT

This tag renders a template for each item in the configured array. The item template uses value expressions to insert data from any [data provider](/data/providers) as well as the item in the array.

## Element

```html
<n-content-repeat items='{{expression}}'>
  <template>
    <div>{{data}}</div>
  </template>
</n-content-repeat>
```

## Template Interpolation

This component supports HTML string interpolation within a child template tag. Each item from the configured collection will be rendered with this template.

**Data Token Format:** `{<provider>:<data-key>(?<default>)}`

**provider**: the data provider name
**data-key**: the data value key within the provider \*
**default**: optional default value if the provider's key is empty.

\* _If there are any dots in the key, the evaluator attempts to parse the base value as JSON, then uses the dot-notation to select a value from the object. For example, the expression `{{data:user.name}}` means the session value 'user' is a JSON object, parse it and replace it with the 'name' property._

> ℹ️ Note: See [data](/data) for full documentation


## Items Source

This element supports three ways to express the collection or where it comes from.

<!-- Auto Generated Below -->


## Overview

This tag renders a template for each item in the configured array.
The item template uses value expressions to insert data from any
data provider as well as the item in the array.

## Usage

### Attributes

The `items` attribute can be any JSON array string or a [data expression](/data/expressions) that resolves to a JSON array from a registered provider.

#### Items from Attribute (Simple Array)

```html
<n-content-repeat items='["one","two","three"]'>
  <template>
    <div>{{data:item}}</div>
  </template>
</n-content-repeat>
```

#### Items from Attribute (Provider Array)

```html
<n-content-repeat items="{{storage:cart-items}}">
  <template>
    <div>{{data:productName}}</div>
  </template>
</n-content-repeat>
```


### Cdn-versions

When using the `filter` attribute to query or transform items with JSONata, `<n-content-repeat>` inherits `jsonata-version` (default `'2.3.0'`) and `jsonata-src` from `<n-data>`. Override either attribute per element if needed.

```html
<!-- Pin a specific JSONata CDN version for this element -->
<n-content-repeat
  items-src="/data/orders.json"
  filter="[Account.Order.Product.SKU]"
  jsonata-version="2.3.0"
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


### Remote

Fetch an array of items from a remote JSON endpoint using `items-src`.

```html
<n-content-repeat items-src="/data/items.json">
  <template>
    <div style="color: {{data:color}};">{{data:name}}</div>
  </template>
</n-content-repeat>
```


### Script

Provide an inline JSON array inside a child `<script type="application/json">` element.

```html
<n-content-repeat>
  <script type="application/json">
    [
      { "color": "blue", "name": "Bob" },
      { "color": "red", "name": "Sally" }
    ]
  </script>
  <template>
    <div style="color: {{data:color}};">{{data:name}}</div>
  </template>
</n-content-repeat>
```



## Properties

| Property         | Attribute         | Description                                                                                                                                                                          | Type                  | Default     |
| ---------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------- | ----------- |
| `debug`          | `debug`           | Turn on debug statements for load, update and render events.                                                                                                                         | `boolean`             | `false`     |
| `deferLoad`      | `defer-load`      | If set, disables auto-rendering of this instance. To fetch the contents change to false or remove attribute.                                                                         | `boolean`             | `false`     |
| `filter`         | `filter`          | The JSONata query to filter the json items see <https://try.jsonata.org> for more info.                                                                                              | `string`, `undefined` | `undefined` |
| `items`          | `items`           | The array-string or data expression to obtain a collection for rendering the template. {{session:cart.items}}                                                                        | `string`, `undefined` | `undefined` |
| `itemsSrc`       | `items-src`       | The URL to remote JSON collection to use for the items.                                                                                                                              | `string`, `undefined` | `undefined` |
| `jsonataSrc`     | `jsonata-src`     | Custom script URL for `jsonata` when using the `filter` attribute. Overrides `jsonata-version` and `<n-data jsonata-src>`. Useful for self-hosting or custom CDN/bundle paths.       | `string`, `undefined` | `undefined` |
| `jsonataVersion` | `jsonata-version` | The version of `jsonata` to load at runtime from jsDelivr CDN when using the `filter` attribute. Falls back to `<n-data jsonata-version>` or `'2.3.0'`. Overridden by `jsonata-src`. | `string`, `undefined` | `undefined` |
| `noCache`        | `no-cache`        | Force render with data & route changes.                                                                                                                                              | `boolean`             | `false`     |
| `when`           | `when`            | A data-token predicate to advise this element when to render (useful if used in a dynamic route or if tokens are used in the 'src' attribute)                                        | `string`, `undefined` | `undefined` |


## Slots

| Slot | Description                                                                                        |
| ---- | -------------------------------------------------------------------------------------------------- |
|      | Child `<template>` element (and optional inline JSON `<script>` element) used to render each item. |


----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
