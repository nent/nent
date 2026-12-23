# N-VIEW-NOT-FOUND

The `<n-view-not-found>` element renders fallback 404 content inside [`<n-views>`](/components/n-views) whenever no [`<n-view>`](/components/n-view) or [`<n-view-prompt>`](/components/n-view-prompt) matches the active URL exactly.

## How It Works

Place `<n-view-not-found>` inside `<n-views>` alongside (typically after) your route definitions:

- **Automatic visibility**: Subscribes to router lifecycle events and toggles the `hidden` attribute automatically whenever `hasExactRoute()` changes.
- **SEO & scroll handling**: When displayed, `<n-view-not-found>` updates `document.title` using `page-title` (defaulting to `'Not Found'`), sets `<meta name="robots" content="nofollow">`, applies the configured `transition` (inheriting from `<n-views>` if omitted), and scrolls to `scroll-top-offset`.
- **When to choose `<n-view-not-found>` vs. `<n-views not-found>`**: Use `<n-view-not-found>` when you want automatic 404 document metadata (`page-title` and `robots="nofollow"`), scroll reset, and CSS transitions. Use `<n-views not-found>` with `slot="not-found"` if you only need a minimal inline container.
- **Remote 404 markup**: `<n-view-not-found>` renders its default slot directly—if you keep your 404 page in a separate HTML partial, nest [`<n-content-include>`](/components/n-content-include) inside `<n-view-not-found>`.

## Related Elements

- [`<n-views>`](/components/n-views), [`<n-view>`](/components/n-view), [`<n-view-link>`](/components/n-view-link), [`<n-view-link-list>`](/components/n-view-link-list), and [`<n-content-include>`](/components/n-content-include).
- See the [Routing](/routing) guide for full router configuration details.

<!-- Auto Generated Below -->


## Overview

Fallback view placed inside `<n-views>` that displays when no sibling
`<n-view>` route matches the current URL.

## Usage

### Basic

Place `<n-view-not-found>` inside `<n-views>` after your `<n-view>` routes to display an inline 404 page whenever no route matches the active URL.

```html
<n-views>
  <n-view path="/" page-title="Home" exact>
    <h1>Home</h1>
  </n-view>

  <n-view path="/about" page-title="About">
    <h1>About</h1>
  </n-view>

  <n-view-not-found
    page-title="Page Not Found"
    transition="fade-in"
    scroll-top-offset="64"
  >
    <section class="error-page">
      <h1>404 &mdash; Page Not Found</h1>
      <p>The page you requested could not be found.</p>
      <n-view-link path="/" link-class="btn">Return Home</n-view-link>
    </section>
  </n-view-not-found>
</n-views>
```


### Recovery Navigation

Help visitors recover from broken links by combining `<n-view-link>`, a browser-history back button via `<n-action-activator>`, and a full site directory rendered with `<n-view-link-list mode="tree">`.

```html
<n-views>
  <n-view path="/" page-title="Home" exact>
    <h1>Home</h1>
  </n-view>
  <n-view path="/guides" page-title="Guides">
    <n-view path="/guides/start" page-title="Quick Start"></n-view>
    <n-view path="/guides/faq" page-title="FAQ"></n-view>
  </n-view>

  <n-view-not-found page-title="We Couldn't Find That Page">
    <section class="not-found">
      <h1>Page Not Found</h1>
      <p>That link may have moved or expired. Try one of these options:</p>

      <div class="actions">
        <n-action-activator activate="on-element-event">
          <button type="button">Go Back</button>
          <n-action topic="navigation" command="back"></n-action>
        </n-action-activator>

        <n-view-link path="/" link-class="btn-primary">Go Home</n-view-link>
      </div>

      <h2>Explore Available Pages</h2>
      <n-view-link-list mode="tree" exclude-root></n-view-link-list>
    </section>
  </n-view-not-found>
</n-views>
```


### Remote Content

Keep your 404 markup in an external HTML partial by nesting `<n-content-include>` inside `<n-view-not-found>`. Combine with `<n-data>` and `resolve-tokens` if you want the remote partial to interpolate route or app tokens.

```html
<n-data></n-data>

<n-views transition="fade-in">
  <n-view path="/" page-title="Home" exact>
    <h1>Home</h1>
  </n-view>

  <n-view path="/docs" page-title="Docs">
    <h1>Documentation</h1>
  </n-view>

  <n-view-not-found page-title="404 Not Found" scroll-top-offset="64">
    <n-content-include
      src="/partials/404.html"
      mode="same-origin"
      resolve-tokens
    ></n-content-include>
  </n-view-not-found>
</n-views>
```



## Properties

| Property          | Attribute           | Description                                                                                                      | Type                  | Default       |
| ----------------- | ------------------- | ---------------------------------------------------------------------------------------------------------------- | --------------------- | ------------- |
| `pageTitle`       | `page-title`        | The title for this fallback view. Prefixed before the app title configured on `<n-app>` (or the document title). | `string`              | `'Not Found'` |
| `scrollTopOffset` | `scroll-top-offset` | Header height or offset for scroll-top on this view.                                                             | `number`              | `0`           |
| `transition`      | `transition`        | Navigation transition between routes. This is a CSS animation class.                                             | `string`, `undefined` | `undefined`   |


## Slots

| Slot | Description                                       |
| ---- | ------------------------------------------------- |
|      | Fallback content displayed when no route matches. |


----------------------------------------------

NENT v0.10.11 - Copyright 2022 [all rights reserved]
