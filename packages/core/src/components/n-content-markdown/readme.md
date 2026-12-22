# N-CONTENT-MARKDOWN

This element converts markdown text to HTML. It can render from an inline-template or a remote source. 

## Styling

By default, there is no styling added to the rendered HTML, so it blends with your site's styles. 


<!-- Auto Generated Below -->


## Overview

This element converts markdown text to HTML. It can render
from an inline-template or from a remote source.

## Usage

### Cdn-versions

Pin the runtime jsDelivr CDN version of `remarkable` using `remarkable-version` (default `'2.0.1'`), or supply a self-hosted script URL with `remarkable-src` (which overrides `remarkable-version`).

When using the `json` attribute to extract markdown from a JSON response, `jsonata-version` (default `'2.3.0'`) and `jsonata-src` are inherited from `<n-data>` and can be overridden on this element.

#### Pinning CDN Versions

```html
<n-content-markdown
  src="/api/article.json"
  json="article.bodyMarkdown"
  remarkable-version="2.0.1"
  jsonata-version="2.3.0"
></n-content-markdown>
```

#### Custom / Self-Hosted Script URLs

```html
<n-content-markdown
  src="/api/article.json"
  json="article.bodyMarkdown"
  remarkable-src="/vendor/remarkable/remarkable.min.js"
  jsonata-src="/vendor/jsonata/jsonata.min.js"
></n-content-markdown>
```


### Data-tokens

This element can optionally resolve data tokens directly without wrapping in [`n-content-template`](/components/n-content-template). Add the `resolve-tokens` attribute to replace tokens and re-render when data changes.

```html
<!-- Do not set the `src` attribute when using inline markdown -->
<n-content-markdown resolve-tokens>
  <script type="text/markdown">
    # **This** is a value from session: {{session:name}}
  </script>
</n-content-markdown>
```


### Inline

Insert a child `<script type="text/markdown">` tag to provide inline markdown content when `src` is not set.

```html
<!-- Do not set the `src` attribute when using inline markdown -->
<n-content-markdown>
  <script type="text/markdown">
    # **This** is my [markdown](https://example.com)

    Inline HTML is sanitized by Remarkable by default.
  </script>
</n-content-markdown>
```


### Remote

Set the `src` attribute to fetch and render a remote markdown file. Updating `src` dynamically loads and renders the new markdown file.

```html
<n-content-markdown src="https://example.com/markdown.md"></n-content-markdown>
```

#### Delayed Rendering

Use `defer-load` to delay fetching the markdown file until it is needed.

```html
<n-content-markdown
  id="markdown"
  src="/docs/guide.md"
  defer-load
></n-content-markdown>
```

Remove the attribute programmatically to trigger the fetch:

```javascript
const markdown = document.querySelector('#markdown')
markdown.removeAttribute('defer-load')
```

Or include it inside an [`n-view`](/components/n-view) or [`n-view-prompt`](/components/n-view-prompt) element, which automatically removes `defer-load` on child elements when the route activates.



## Properties

| Property            | Attribute            | Description                                                                                                                                                                     | Type                                                 | Default     |
| ------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ----------- |
| `deferLoad`         | `defer-load`         | If set, disables auto-rendering of this instance. To fetch the contents change to false or remove attribute.                                                                    | `boolean`                                            | `false`     |
| `json`              | `json`               | The JSONata expression to select the markdown from a json response. see <https://try.jsonata.org> for more info.                                                                | `string`, `undefined`                                | `undefined` |
| `jsonataSrc`        | `jsonata-src`        | Custom script URL for `jsonata` when using the `json` filter. Overrides `jsonata-version` and `<n-data jsonata-src>`. Useful for self-hosting or custom CDN/bundle paths.       | `string`, `undefined`                                | `undefined` |
| `jsonataVersion`    | `jsonata-version`    | The version of `jsonata` to load at runtime from jsDelivr CDN when using the `json` filter. Falls back to `<n-data jsonata-version>` or `'2.3.0'`. Overridden by `jsonata-src`. | `string`, `undefined`                                | `undefined` |
| `mode`              | `mode`               | Cross Origin Mode                                                                                                                                                               | `"cors"`, `"navigate"`, `"no-cors"`, `"same-origin"` | `'cors'`    |
| `noCache`           | `no-cache`           | Force render with data & route changes.                                                                                                                                         | `boolean`                                            | `false`     |
| `remarkableSrc`     | `remarkable-src`     | Custom script URL for `remarkable` (overrides `remarkable-version`). Useful for self-hosting or custom CDN/bundle paths.                                                        | `string`, `undefined`                                | `undefined` |
| `remarkableVersion` | `remarkable-version` | The version of `remarkable` to load at runtime from jsDelivr CDN for rendering markdown. Overridden by `remarkable-src`.                                                        | `string`                                             | `'2.0.1'`   |
| `resolveTokens`     | `resolve-tokens`     | Before rendering HTML, replace any data-tokens with their resolved values. This also commands this element to re-render its HTML for data-changes. This can affect performance. | `boolean`                                            | `false`     |
| `src`               | `src`                | Remote Template URL                                                                                                                                                             | `string`, `undefined`                                | `undefined` |
| `when`              | `when`               | A data-token predicate to advise this element when to render (useful if used in a dynamic route or if tokens are used in the 'src' attribute)                                   | `string`, `undefined`                                | `undefined` |


----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
