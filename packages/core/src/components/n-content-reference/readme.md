# N-CONTENT-REFERENCE

`<n-content-reference>` declaratively loads external stylesheets (`style-src`) and scripts (`script-src`) once per document, automatically deduplicating URLs across views and HTML fragments. Use it to co-locate third-party CSS and JavaScript dependencies (such as PrismJS, icon fonts, or charting libraries) with the views or partials that actually need them instead of loading every asset upfront in `<head>`.

## Key Concepts

- **Automatic deduplication**: URLs are tracked atomically in shared content state, so placing the same `<n-content-reference>` inside multiple views, fragments, or concurrent components injects only a single `<link>` or `<script>` tag.
- **View-scoped lazy loading**: Combine `defer-load` with [`<n-view>`](/components/n-view) or [`<n-view-prompt>`](/components/n-view-prompt) so heavy third-party assets are fetched only when a user navigates to that route, keeping initial page load fast and `<head>` clean.
- **Stylesheet-first ordering & placement**: When both `style-src` and `script-src` are configured, the stylesheet is awaited before the script is injected. Tags are appended to `document.head` by default, or inside `<n-content-reference>` when `inline` is set.
- **ES modules & load events**: Use `module` (`type="module"`) or `no-module` (`nomodule`) for modern/legacy script loading. Listen to the bubbling `referenced` event (`{ type, loaded }`) to react when each asset finishes loading or exceeds `timeout` (default `1000` ms).

## Related

- [`<n-content-markdown>`](/components/n-content-markdown) — Automatically uses PrismJS when loaded via `<n-content-reference>`.
- [`<n-view>`](/components/n-view) & [`<n-view-prompt>`](/components/n-view-prompt) — Automatically clear `defer-load` when a route activates.
- [Content Guide](/content)

<!-- Auto Generated Below -->


## Overview

This element adds a single, deduplicated reference to external script and CSS
resources. It can be placed inside HTML fragments or views to ensure a dependency
is loaded once without creating duplicate `<script>` or `<link>` elements.

## Usage

### Basic

Declare paired stylesheet and script dependencies inside any page or HTML fragment. `<n-content-reference>` loads the stylesheet first, then the script, and guarantees each URL is only injected once per document.

```html
<!-- Load a library's CSS and JS together -->
<n-content-reference
  style-src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/themes/prism.min.css"
  script-src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/prism.min.js"
  timeout="3000"
></n-content-reference>

<!-- Load an ES module script with a legacy fallback -->
<n-content-reference
  script-src="/assets/widget.mjs"
  module
></n-content-reference>
<n-content-reference
  script-src="/assets/widget.legacy.js"
  no-module
></n-content-reference>
```

Listen to the `referenced` event if you need to initialize a widget once its script finishes loading:

```html
<n-content-reference
  id="widget-ref"
  script-src="/assets/widget.js"
  timeout="3000"
></n-content-reference>

<script>
  document
    .querySelector('#widget-ref')
    .addEventListener('referenced', event => {
      if (event.detail.type === 'script' && event.detail.loaded) {
        window.MyWidget?.init()
      }
    })
</script>
```


### Inline

Set `inline` when you want the generated `<link>` or `<script>` element appended directly inside `<n-content-reference>` instead of `document.head` (for example, to preserve stylesheet cascade order relative to nearby markup).

```html
<html>
  <head></head>
  <body>
    <section class="pricing-widget">
      <n-content-reference
        style-src="/assets/pricing.css"
        inline
      ></n-content-reference>
    </section>
  </body>
</html>
```

**Rendered DOM**:

```html
<html>
  <head></head>
  <body>
    <section class="pricing-widget">
      <n-content-reference style-src="/assets/pricing.css" inline>
        <link rel="stylesheet" href="/assets/pricing.css" />
      </n-content-reference>
    </section>
  </body>
</html>
```


### Lazy Loading

Place `<n-content-reference defer-load>` inside [`<n-view>`](/components/n-view) routes to lazy-load heavy third-party libraries (such as charts, syntax highlighters, or icon fonts) only when a visitor navigates to the view that uses them—without bloating the global `<head>` upfront.

```html
<n-views>
  <n-view path="/" page-title="Home" exact>
    <h1>Welcome</h1>
    <p>Zero extra third-party scripts or styles are loaded on the home page.</p>
  </n-view>

  <n-view path="/docs" page-title="Documentation">
    <!-- Loaded only when /docs activates -->
    <n-content-reference
      style-src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/themes/prism-tomorrow.min.css"
      script-src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/prism.min.js"
      timeout="3000"
      defer-load
    ></n-content-reference>
    <n-content-markdown src="/docs/intro.md" defer-load></n-content-markdown>
  </n-view>

  <n-view path="/analytics" page-title="Analytics">
    <!-- Loaded only when /analytics activates -->
    <n-content-reference
      script-src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js"
      timeout="4000"
      defer-load
    ></n-content-reference>
    <canvas id="revenue-chart"></canvas>
  </n-view>
</n-views>
```


### Scripts

Declare the same `script-src` inside every view or fragment that depends on it—`<n-content-reference>` deduplicates the URL automatically so `<head>` receives only one `<script>` tag.

```html
<html>
  <head></head>
  <body>
    <n-view path="/home">
      <n-content-reference script-src="/lib/charts.js"></n-content-reference>
    </n-view>
    <n-view path="/reports">
      <n-content-reference script-src="/lib/charts.js"></n-content-reference>
    </n-view>
  </body>
</html>
```

**Rendered DOM**:

```html
<html>
  <head>
    <script src="/lib/charts.js"></script>
  </head>
  <body>
    <n-view path="/home">
      <n-content-reference script-src="/lib/charts.js"></n-content-reference>
    </n-view>
    <n-view path="/reports">
      <n-content-reference script-src="/lib/charts.js"></n-content-reference>
    </n-view>
  </body>
</html>
```


### Styles

Load external stylesheets—such as icon fonts or feature-specific CSS—into `document.head` once without creating duplicate `<link>` elements across partials.

```html
<html>
  <head></head>
  <body>
    <n-content-reference
      style-src="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
      timeout="3000"
    ></n-content-reference>
    <i class="bi bi-check-circle"></i> Ready
  </body>
</html>
```

**Rendered DOM**:

```html
<html>
  <head>
    <link
      rel="stylesheet"
      href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
    />
  </head>
  <body>
    <n-content-reference
      style-src="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
      timeout="3000"
    ></n-content-reference>
    <i class="bi bi-check-circle"></i> Ready
  </body>
</html>
```



## Properties

| Property    | Attribute    | Description                                                                                                    | Type                  | Default     |
| ----------- | ------------ | -------------------------------------------------------------------------------------------------------------- | --------------------- | ----------- |
| `deferLoad` | `defer-load` | If set, disables auto-loading of this instance. Set to `false` or remove the attribute to load the references. | `boolean`             | `false`     |
| `inline`    | `inline`     | When true, the `<link>` and `<script>` tags are appended inside this element rather than `document.head`.      | `boolean`             | `false`     |
| `module`    | `module`     | Import the script file as an ES module (`type="module"`).                                                      | `boolean`             | `false`     |
| `noModule`  | `no-module`  | Mark the script with `nomodule` so it only runs when ES modules are not supported.                             | `boolean`             | `false`     |
| `scriptSrc` | `script-src` | The script URL to reference.                                                                                   | `string`, `undefined` | `undefined` |
| `styleSrc`  | `style-src`  | The CSS stylesheet URL to reference.                                                                           | `string`, `undefined` | `undefined` |
| `timeout`   | `timeout`    | Timeout (in milliseconds) to wait for each reference to load before resolving as not loaded.                   | `number`              | `1000`      |


## Events

| Event        | Description                                                                                                                                                                                                                                                                    | Type                                                     |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------- |
| `referenced` | Fired when each configured stylesheet or script reference finishes loading or times out. The detail includes `{ type, loaded }` where `loaded` is `true` if loaded and `false` on timeout or when omitted. A script that loads after its timeout fires this again with `true`. | `CustomEvent<{ type: ReferenceType; loaded: boolean; }>` |


## Methods

### `forceLoad() => Promise<void>`

Force the `load` event on the created script and/or link elements.
Primarily intended for testing.

#### Returns

Type: `Promise<void>`




## Dependencies

### Used by

 - [n-audio](../n-audio)
 - [n-video](../n-video)

### Graph
```mermaid
graph TD;
  n-audio --> n-content-reference
  n-video --> n-content-reference
  style n-content-reference fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

NENT v0.11.0 - Copyright 2022 [all rights reserved]
