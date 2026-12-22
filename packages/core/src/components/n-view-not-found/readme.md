# N-VIEW-NOT-FOUND

The `<n-view-not-found>` element should be placed at the end of the content,
inside the n-views element. It shows up when no views
above it resolve.

## Usage

Using the `<n-view-not-found>` element.

```html
<n-views>
  ... all other views ...
  <n-view-not-found ...>
    <h2>Not Found.</h2>
  </n-view-not-found>
</n-views>
```

<!-- Auto Generated Below -->


## Overview

Fallback view placed inside `<n-views>` that displays when no sibling
`<n-view>` route matches the current URL.

## Usage

### Basic

Place `<n-view-not-found>` inside `<n-views>` after your `<n-view>` routes to display fallback content whenever no route matches the active URL.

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
    <h1>404 - Page Not Found</h1>
    <p>The page you requested could not be found.</p>
    <n-view-link path="/">Return Home</n-view-link>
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

NENT v0.10.8 - Copyright 2022 [all rights reserved]
