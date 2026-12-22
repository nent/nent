# N-VIEW

The View element is a child element for the `<n-view>` element for adding a page route. It is a container element that displays its inner HTML for a given route or sub-route. This provides a declarative mechanism for in-page content/component routing by URL.

## Extensions

* [Elements](/components/n-view/elements)
* [Data](/components/n-view/data)


> ℹ️ Note: The view element uses the display property in CSS to hide and show based on the route. It is important that any class added does not override this

### Child Views & Routing

Views can hold any HTML, including View elements. This implicitly creates child routes below the path configured for this View. This View will enforce the routing rule, by inserting its path in the child-views path property (This should be done in a way that accounts for the parent path being included in the child path attribute)

```html
<n-views>
  <n-view path='/'>
  ...
  </n-view>
  <n-view path='/about'>
    <n-view path='/location'>
    ...
    </n-view>
  </n-view>
</n-views>
```

### View Prompts

The contained HTML is parsed before rendering and special handling is given if any child elements are [`n-view-prompt`](/components/n-view-prompt) elements. Before rendering its HTML, this element iterates the collection and evaluates their conditions (_when_ attribute) looking for the first [`n-view-prompt`](/components/n-view-prompt) that should be displayed, using the order they are declared. If and when a non-visited [`n-view-prompt`](/components/n-view-prompt) is found, its route is activated and subsequently marked as visited.

[`n-view-prompt`](/components/n-view-prompt) elements each have their own **visit** strategies, but each of them need only return to their parent URL when completed. The parent performs the above evaluation until each child [`n-view-prompt`](/components/n-view-prompt) element has been visited or is excluded by its rule (_when_ attribute).

At that point, the inner HTML content is finally revealed. Using this convention, you can declaratively create a workflow of pages that must be visited to reach a destination.


<!-- Auto Generated Below -->


## Overview

The View element holds a segment of content visible only when
a URL path matches. It defines a route and its content,
providing a declarative mechanism for in-page content and
component routing by URL.

## Usage

### Basic

Define each route with `<n-view>` inside `<n-views>`. Place shared parent layout in the default slot, exact-route markup in `slot="content"`, or load remote HTML using `content-src`.

```html
<n-views>
  <n-view
    path="/"
    page-title="Home"
    page-description="Welcome page"
    transition="fade-in"
    exact
  >
    <h1>Home</h1>
    <p>Only visible on the exact root route.</p>
  </n-view>

  <n-view
    path="/docs"
    page-title="Documentation"
    scroll-top-offset="64"
  >
    <aside>
      <n-view-link path="/docs" exact>Overview</n-view-link>
      <n-view-link path="/docs/getting-started">Getting Started</n-view-link>
    </aside>

    <section slot="content">
      <h1>Documentation Overview</h1>
      <p>Displayed only when /docs matches exactly.</p>
    </section>

    <n-view
      path="/docs/getting-started"
      page-title="Getting Started"
      content-src="/partials/getting-started.html"
    ></n-view>
  </n-view>
</n-views>
```



## Properties

| Property             | Attribute           | Description                                                                                                                                                                                                 | Type                                                 | Default     |
| -------------------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ----------- |
| `contentSrc`         | `content-src`       | Remote URL for this route's exact-match HTML content, injected into the `content` slot.                                                                                                                     | `string`, `undefined`                                | `undefined` |
| `debug`              | `debug`             | Turn on debug statements for load, update and render events.                                                                                                                                                | `boolean`                                            | `false`     |
| `exact`              | `exact`             | The path for this route should only be matched when it is exact.                                                                                                                                            | `boolean`                                            | `false`     |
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
