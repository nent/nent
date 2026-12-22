# N-CONTENT-INCLUDE

This element fetches remote HTML and renders it safely and directly into the page when and where you tell it too, as soon as it renders.

<!-- Auto Generated Below -->


## Overview

This element fetches remote HTML and renders it safely and directly
into the page when and where you tell it to, as soon as it renders.

## Usage

### Basic

Fetch remote HTML and render it directly into the page.

```html
<n-content-include src="/partials/header.html"></n-content-include>
```

#### Delayed Rendering

When using this element, you may want to delay the fetch until the content is needed. The `defer-load` attribute prevents the HTML from being fetched until that attribute is removed.

```html
<n-content-include
  id="include"
  src="/partials/details.html"
  defer-load
></n-content-include>
```

You can remove the attribute programmatically to trigger the fetch:

```javascript
const include = document.querySelector('#include')
include.removeAttribute('defer-load')
```

Or include it inside an [`n-view`](/components/n-view) or [`n-view-prompt`](/components/n-view-prompt) element, which automatically removes `defer-load` from child elements when the route activates for lazy-loaded views.


### Cdn-versions

When using the `json` attribute to extract HTML from a JSON response with JSONata, `<n-content-include>` inherits `jsonata-version` (default `'2.3.0'`) and `jsonata-src` from `<n-data>`. Override either attribute per element if needed.

```html
<!-- Pin a specific JSONata CDN version for this element -->
<n-content-include
  src="/api/page.json"
  json="data.bodyHtml"
  jsonata-version="2.3.0"
></n-content-include>

<!-- Load a self-hosted JSONata script (overrides jsonata-version and <n-data>) -->
<n-content-include
  src="/api/page.json"
  json="data.bodyHtml"
  jsonata-src="/vendor/jsonata/jsonata.min.js"
></n-content-include>
```



## Properties

| Property           | Attribute         | Description                                                                                                                                                                     | Type                                                 | Default     |
| ------------------ | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ----------- |
| `deferLoad`        | `defer-load`      | If set, disables auto-rendering of this instance. To fetch the contents change to false or remove attribute.                                                                    | `boolean`                                            | `false`     |
| `json`             | `json`            | The JSONata expression to select the HTML from a json response. see <https://try.jsonata.org> for more info.                                                                    | `string`, `undefined`                                | `undefined` |
| `jsonataSrc`       | `jsonata-src`     | Custom script URL for `jsonata` when using the `json` filter. Overrides `jsonata-version` and `<n-data jsonata-src>`. Useful for self-hosting or custom CDN/bundle paths.       | `string`, `undefined`                                | `undefined` |
| `jsonataVersion`   | `jsonata-version` | The version of `jsonata` to load at runtime from jsDelivr CDN when using the `json` filter. Falls back to `<n-data jsonata-version>` or `'2.3.0'`. Overridden by `jsonata-src`. | `string`, `undefined`                                | `undefined` |
| `mode`             | `mode`            | Cross Origin Mode                                                                                                                                                               | `"cors"`, `"navigate"`, `"no-cors"`, `"same-origin"` | `'cors'`    |
| `resolveTokens`    | `resolve-tokens`  | Before rendering HTML, replace any data-tokens with their resolved values. This also commands this element to re-render its HTML for data-changes. This can affect performance. | `boolean`                                            | `false`     |
| `src` _(required)_ | `src`             | Remote Template URL                                                                                                                                                             | `string`                                             | `undefined` |
| `when`             | `when`            | A data-token predicate to advise this element when to render (useful if used in a dynamic route or if tokens are used in the 'src' attribute)                                   | `string`, `undefined`                                | `undefined` |


----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
