# N-VIEW

The `<n-view>` element defines a URL route and holds the HTML or remote content displayed when that route matches. Place `<n-view>` elements inside [`<n-views>`](/components/n-views) (or nest them inside parent `<n-view>` elements) to build multi-page layouts, nested sections, and lazy-loaded views purely in HTML.

## Key Concepts

- **Default slot vs. `slot="content"`**: Markup in the default slot remains visible whenever the route or any of its nested child routes are active (the host receives the `.active` class). Markup marked with `slot="content"` (or fetched via `content-src`) is displayed only when the route matches *exactly* (`.exact`) and is hidden or removed when navigating to a child or sibling route.
- **CSS visibility**: `<n-view>` toggles visibility on its shadow `:host` via `display: none` and `display: block` using `.active` and `.exact`. Avoid applying utility classes that force `display` (such as `display: flex`) directly onto `<n-view>` itself—apply layout styles to a wrapper element inside the view instead.
- **`exact` views**: By default a view also matches every path below its own. With `exact`, it only matches its own path or an active child route, so unknown paths below it are not matched.
- **Nested child views & dynamic params**: Nesting `<n-view>` elements automatically scopes child routes beneath the parent path and enables hierarchical navigation via [`<n-view-link-list>`](/components/n-view-link-list), [`<n-view-link-next>`](/components/n-view-link-next), and [`<n-view-link-back>`](/components/n-view-link-back). Parameterized segments like `/products/:id` expose values through the `{{route:id}}` token when [`<n-data>`](/components/n-data) is enabled.
- **Remote HTML (`content-src` vs. `src`)**: Both fetch HTML lazily on route match. Use `content-src` for exact-match page content injected into `slot="content"` (unmounted on exit; combine with `no-cache` to re-fetch on subsequent visits). Use `src` to split a route's shell and nested child `<n-view>` routes into an external HTML file. Add `resolve-tokens` to interpolate data tokens inside remote HTML and re-render when data changes.
- **View prompts & lifecycle hooks**: Before revealing exact-match content, `<n-view>` evaluates any direct child [`<n-view-prompt>`](/components/n-view-prompt) elements in DOM order and redirects to the first incomplete prompt. When an exact match finishes loading, `<n-view>` removes `defer-load` from descendant elements and triggers direct child [`<n-action-activator>`](/components/n-action-activator) elements configured with `activate="on-enter"` (and `activate="on-exit"` when leaving).

## Extensions & Related Elements

- **Extensions**: [Data](/components/n-view/data) (`resolve-tokens` and tokenized URLs/metadata) and [Elements](/components/n-view/elements) (`n-show-when`, `n-hide-when`, `n-class-when`, `n-value-from`).
- **Related components**: [`<n-views>`](/components/n-views), [`<n-view-prompt>`](/components/n-view-prompt), [`<n-view-not-found>`](/components/n-view-not-found), [`<n-view-link>`](/components/n-view-link), and [`<n-view-detect>`](/components/n-view-detect).
- **Guides**: See the [Routing](/routing) and [Data](/data) documentation.

<!-- Auto Generated Below -->


## Overview

The View element holds a segment of content visible only when
a URL path matches. It defines a route and its content,
providing a declarative mechanism for in-page content and
component routing by URL.

## Usage

### Basic

Define top-level and nested child routes with `<n-view>` inside `<n-views>`. Add `exact` to the root `/` view so it does not stay active on other paths.

```html
<n-views>
  <nav aria-label="Primary">
    <n-view-link path="/" exact>Home</n-view-link>
    <n-view-link path="/company">Company</n-view-link>
  </nav>

  <n-view path="/" page-title="Home" exact>
    <h1>Welcome</h1>
    <p>Only visible on the exact root route.</p>
  </n-view>

  <n-view path="/company" page-title="Company">
    <section slot="content">
      <h1>About Our Company</h1>
      <p>Choose a section below to learn more.</p>
      <n-view-link path="/company/team">Meet the Team</n-view-link>
      <n-view-link path="/company/locations">Locations</n-view-link>
    </section>

    <n-view path="/company/team" page-title="Team">
      <h1>Our Team</h1>
      <p>Engineers and designers building declarative web apps.</p>
    </n-view>

    <n-view path="/company/locations" page-title="Locations">
      <h1>Locations</h1>
      <p>Offices in Austin, London, and Tokyo.</p>
    </n-view>
  </n-view>
</n-views>
```


### Dynamic Params

Define parameterized routes with `:param` segments and enable `<n-data>` to interpolate `{{route:...}}` tokens in metadata and remote HTML. Combine `resolve-tokens` and `no-cache` so navigating between different parameter values (such as `/products/101` to `/products/202`) re-fetches and re-renders fresh content.

```html
<n-data></n-data>

<n-views>
  <nav aria-label="Products">
    <n-view-link path="/products/starter">Starter Plan</n-view-link>
    <n-view-link path="/products/pro">Pro Plan</n-view-link>
  </nav>

  <n-view
    path="/products/:slug"
    page-title="Product: {{route:slug}}"
    page-description="Details for the {{route:slug}} package."
    content-src="/partials/products/{{route:slug}}.html"
    resolve-tokens
    no-cache
  ></n-view>
</n-views>
```


### Remote Content

Split large applications across multiple HTML partials using `content-src` (lazy-loaded into `slot="content"` only on exact match) or `src` (lazy-loaded into the default slot, ideal when an external file also declares nested child `<n-view>` routes).

```html
<n-views>
  <nav aria-label="Primary">
    <n-view-link path="/" exact>Home</n-view-link>
    <n-view-link path="/pricing">Pricing</n-view-link>
    <n-view-link path="/guides">Guides</n-view-link>
  </nav>

  <n-view path="/" page-title="Home" exact>
    <h1>Home</h1>
  </n-view>

  <!-- Exact-match partial injected into slot="content" and removed on exit -->
  <n-view
    path="/pricing"
    page-title="Pricing"
    content-src="/partials/pricing.html"
    mode="same-origin"
  ></n-view>

  <!-- External route file that may contain shared chrome, slot="content", and child <n-view> elements -->
  <n-view
    path="/guides"
    page-title="Guides"
    src="/routes/guides-section.html"
  ></n-view>
</n-views>
```


### SEO and Transitions

Customize document `<title>` and SEO `<meta>` tags per route with `page-title`, `page-description`, `page-keywords`, and `page-robots`, and override the router's default CSS `transition` or `scroll-top-offset` on individual views.

```html
<n-app
  app-title="Acme Docs"
  app-description="Declarative web application toolkit"
></n-app>

<n-views transition="fade-in" scroll-top-offset="64">
  <!-- Sets title to "Release Notes | Acme Docs" and updates meta description/keywords -->
  <n-view
    path="/releases"
    page-title="Release Notes"
    page-description="Latest improvements, bug fixes, and breaking changes."
    page-keywords="releases,changelog,updates"
    page-robots="all"
    transition="slide-up"
  >
    <h1>Release Notes</h1>
    <p>Everything new in the latest release.</p>
  </n-view>

  <!-- Excludes internal/preview pages from search engine indexing -->
  <n-view
    path="/preview"
    page-title="Internal Preview"
    page-robots="noindex"
    scroll-top-offset="0"
  >
    <h1>Internal Preview</h1>
    <p>This route sets meta robots to noindex.</p>
  </n-view>
</n-views>
```


### Shared Layout

Keep shared section chrome (such as a sidebar or sub-navigation) in the default slot so it persists across child routes, while placing the parent's own landing page in `slot="content"` so it hides whenever a child route is active.

```html
<n-views>
  <n-view path="/docs" page-title="Documentation">
    <!-- Persistent chrome shown for /docs and every /docs/* child route -->
    <div class="docs-shell">
      <aside aria-label="Docs sidebar">
        <n-view-link path="/docs" exact>Overview</n-view-link>
        <n-view-link path="/docs/install">Installation</n-view-link>
        <n-view-link path="/docs/routing">Routing</n-view-link>
      </aside>

      <!-- Shown ONLY when /docs matches exactly -->
      <article slot="content">
        <h1>Documentation Overview</h1>
        <p>Select a guide from the sidebar to get started.</p>
      </article>

      <!-- Child routes render alongside the shared sidebar -->
      <n-view path="/docs/install" page-title="Installation">
        <h1>Installation</h1>
        <p>Include the NENT module script in your document head.</p>
      </n-view>

      <n-view path="/docs/routing" page-title="Routing">
        <h1>Routing</h1>
        <p>Define routes declaratively using nested views.</p>
      </n-view>
    </div>
  </n-view>
</n-views>
```



## Properties

| Property             | Attribute           | Description                                                                                                                                                                                                 | Type                                                 | Default     |
| -------------------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ----------- |
| `contentSrc`         | `content-src`       | Remote URL for this route's exact-match HTML content, injected into the `content` slot.                                                                                                                     | `string`, `undefined`                                | `undefined` |
| `debug`              | `debug`             | Turn on debug statements for load, update and render events.                                                                                                                                                | `boolean`                                            | `false`     |
| `exact`              | `exact`             | The path for this route should only be matched when it is exact or when one of its child routes is active.                                                                                                  | `boolean`                                            | `false`     |
| `mode`               | `mode`              | Cross-origin fetch mode when loading remote HTML content.                                                                                                                                                   | `"cors"`, `"navigate"`, `"no-cors"`, `"same-origin"` | `'cors'`    |
| `noCache`            | `no-cache`          | Force render with data & route changes.                                                                                                                                                                     | `boolean`                                            | `false`     |
| `pageDescription`    | `page-description`  | The page description for this view.                                                                                                                                                                         | `string`                                             | `''`        |
| `pageKeywords`       | `page-keywords`     | The keywords to add to the keywords meta-tag for this view.                                                                                                                                                 | `string`                                             | `''`        |
| `pageRobots`         | `page-robots`       | The robots instruction for search indexing                                                                                                                                                                  | `"all"`, `"nofollow"`, `"noindex"`, `"none"`         | `'all'`     |
| `pageTitle`          | `page-title`        | The title for this view. Prefixed before the app title configured on `<n-app>` (or the document title).                                                                                                     | `string`                                             | `''`        |
| `path` _(required)_  | `path`              | The path for this route, including the parent's routes, excluding the router's root.                                                                                                                        | `string`                                             | `undefined` |
| `resolveTokens`      | `resolve-tokens`    | Before rendering remote HTML, replace any data tokens with their resolved values and re-render when data changes. This can affect performance.  IMPORTANT: ONLY WORKS ON REMOTE HTML                        | `boolean`                                            | `false`     |
| `route` _(required)_ | --                  | Route information                                                                                                                                                                                           | `Route`                                              | `undefined` |
| `scrollTopOffset`    | `scroll-top-offset` | Header height or offset for scroll-top on this view.                                                                                                                                                        | `number`                                             | `0`         |
| `src`                | `src`               | Remote URL for this route's HTML. HTML from this URL will not be assigned to any named slot.  You can add `slot="content"` to containers within this HTML when mixing exact-route content and child routes. | `string`, `undefined`                                | `undefined` |
| `transition`         | `transition`        | Navigation transition between routes. This is a CSS animation class.                                                                                                                                        | `string`, `undefined`                                | `undefined` |


## Methods

### `getChildren() => Promise<{ activators: HTMLNActionActivatorElement[]; views: HTMLNViewElement[]; dos: HTMLNViewPromptElement[]; }>`

Return all child elements used for processing. This function is
primarily meant for testing.

#### Returns

Type: `Promise<{ activators: HTMLNActionActivatorElement[]; views: HTMLNViewElement[]; dos: HTMLNViewPromptElement[]; }>`




## Slots

| Slot        | Description                                                                                          |
| ----------- | ---------------------------------------------------------------------------------------------------- |
|             | Rendered when this route is active, including when child routes match.                               |
| `"content"` | Rendered only when this route matches exactly. Content in this slot is removed when navigating away. |


----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
