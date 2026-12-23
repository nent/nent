# N-VIEW-LINK-BACK

The `<n-view-link-back>` element renders a client-side navigation link that automatically targets the previous view in your route hierarchy. Use it to provide predictable backward navigation in multi-step flows, documentation guides, and nested detail pages without hardcoding parent or sibling URLs.

## How It Works

- **Previous-route resolution**: Looks up the previous sibling route in DOM order; if the current route is the first sibling, it falls back to the parent [`<n-view>`](/components/n-view).
- **Scoped vs. global placement**: Inside an `<n-view>` or [`<n-view-prompt>`](/components/n-view-prompt), `<n-view-link-back>` binds to that view's route. Placed outside any view (such as in a shared header or footer inside [`<n-views>`](/components/n-views)), it listens for route changes and automatically updates to the previous route of whichever view is currently active.
- **Label priority**: Displays `text` if set, otherwise the previous route's resolved `page-title`, and finally falls back to the default slot if neither is available. Use `slot="start"` and `slot="end"` to place icons around the label.
- **Non-blocking navigation**: Unlike [`<n-view-link-next>`](/components/n-view-link-next), `<n-view-link-back>` does not run input validation before navigating, allowing visitors to step back even when a form is incomplete.
- **Root / no-previous styling**: When no previous sibling or parent route exists (such as on the first top-level route), the inner anchor renders with `href=""`. Style or hide this state cleanly in CSS using `n-view-link-back a[href=""]`.

## Related Elements

- [`<n-view-link-next>`](/components/n-view-link-next), [`<n-view-link>`](/components/n-view-link), [`<n-view-link-list>`](/components/n-view-link-list), [`<n-view>`](/components/n-view), and [`<n-views>`](/components/n-views).
- See the [Routing](/routing) guide for pagination and wizard patterns.

<!-- Auto Generated Below -->


## Overview

Renders a navigation link to the previous view in the route hierarchy.
Automatically displays the previous route's page title when neither
`text` nor default slot content is provided.

## Usage

### Auto

Omit `text` to display the previous sibling or parent route's `page-title` automatically. On the first child view, `<n-view-link-back>` links back up to the parent `<n-view>`.

```html
<n-views>
  <n-view path="/guide" page-title="Guide Overview">
    <section slot="content">
      <h1>Guide Overview</h1>
      <n-view-link path="/guide/basics">Start with Basics</n-view-link>
    </section>

    <n-view path="/guide/basics" page-title="Basics">
      <!-- First sibling: links back to "Guide Overview" -->
      <n-view-link-back link-class="back-link"></n-view-link-back>
      <h1>Basics</h1>
    </n-view>

    <n-view path="/guide/advanced" page-title="Advanced">
      <!-- Second sibling: links back to "Basics" -->
      <n-view-link-back link-class="back-link"></n-view-link-back>
      <h1>Advanced</h1>
    </n-view>
  </n-view>
</n-views>
```


### Disabled-styling

When the active route has no previous sibling or parent (for example, the first top-level route), `<n-view-link-back>` renders its inner anchor with `href=""`. Use a CSS attribute selector to visually disable or hide it cleanly.

```html
<style>
  .back-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.5rem 0.9rem;
    border: 1px solid #cbd5e1;
    border-radius: 0.375rem;
    text-decoration: none;
  }

  /* Visually disable when there is no previous route */
  n-view-link-back a[href=''] {
    opacity: 0.4;
    pointer-events: none;
    cursor: default;
  }
</style>

<n-views>
  <header>
    <n-view-link-back text="Back" link-class="back-btn">
      <span slot="start" aria-hidden="true">&larr;</span>
    </n-view-link-back>
  </header>

  <n-view path="/" page-title="Home" exact>
    <h1>Home</h1>
  </n-view>
  <n-view path="/details" page-title="Details">
    <h1>Details</h1>
  </n-view>
</n-views>
```


### Footer-pagination

Pair `<n-view-link-back>` with `<n-view-link-next>` in a shared layout footer inside `<n-views>` to generate automatic Previous / Next pagination across all routes.

```html
<n-views>
  <main>
    <n-view path="/docs" page-title="Documentation">
      <section slot="content">
        <h1>Documentation</h1>
      </section>
      <n-view path="/docs/install" page-title="Install">
        <h1>Install</h1>
      </n-view>
      <n-view path="/docs/routing" page-title="Routing">
        <h1>Routing</h1>
      </n-view>
      <n-view path="/docs/data" page-title="Data">
        <h1>Data</h1>
      </n-view>
    </n-view>
  </main>

  <footer style="display: flex; justify-content: space-between; margin-top: 2rem;">
    <n-view-link-back link-class="pager-link">
      <span slot="start" aria-hidden="true">&larr;</span>
    </n-view-link-back>

    <n-view-link-next link-class="pager-link">
      <span slot="end" aria-hidden="true">&rarr;</span>
    </n-view-link-next>
  </footer>
</n-views>
```


### Wrapped

Use `text` to set an explicit label and `slot="start"` (or `slot="end"`) to include a back arrow or icon. Default slot content is rendered as a fallback only when neither `text` nor a resolved previous route `page-title` is set.

```html
<!-- Fixed label with leading icon -->
<n-view-link-back text="Back" link-class="btn btn-secondary">
  <span slot="start" aria-hidden="true">&larr;</span>
</n-view-link-back>

<!-- Auto-titled label with SVG icon and fallback text -->
<n-view-link-back link-class="btn btn-ghost">
  <svg slot="start" aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
    <path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" stroke-width="2" />
  </svg>
  Previous
</n-view-link-back>
```



## Properties

| Property    | Attribute    | Description                                                                   | Type                  | Default     |
| ----------- | ------------ | ----------------------------------------------------------------------------- | --------------------- | ----------- |
| `linkClass` | `link-class` | CSS class name(s) applied to the inner anchor tag.                            | `string \| undefined` | `undefined` |
| `text`      | `text`       | Explicit link label text. Overrides the previous route's resolved page title. | `string \| undefined` | `undefined` |


## Slots

| Slot      | Description                                                                               |
| --------- | ----------------------------------------------------------------------------------------- |
|           | Fallback link label rendered when neither `text` nor a resolved route title is available. |
| `"end"`   | Content placed after the link label.                                                      |
| `"start"` | Content placed before the link label (for example, a back icon).                          |


## Dependencies

### Depends on

- [n-view-link](../n-view-link)

### Graph
```mermaid
graph TD;
  n-view-link-back --> n-view-link
  style n-view-link-back fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

NENT v0.10.11 - Copyright 2022 [all rights reserved]
