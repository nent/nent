# N-VIEWS

The root element is the base container for the view-engine and its child elements. This element should contain root-level HTML that is global to every view along with [`n-view`](/components/n-view) elements placed within any global HTML.


This element is the root container for all routing. It provides an entry-point for the content-routing.

For more routing information, check out the [routing](/routing) documentation. 

<!-- Auto Generated Below -->


## Overview

The root router container for the view engine and its child routes.
Place global layout markup alongside `<n-view>` elements inside this container.

## Usage

### Basic

Wrap your global layout and `<n-view>` routes inside `<n-views>` to enable client-side routing.

```html
<n-views>
  <header>
    <nav>
      <n-view-link path="/" exact>Home</n-view-link>
      <n-view-link path="/about">About</n-view-link>
    </nav>
  </header>

  <main>
    <n-view path="/" page-title="Home" exact>
      <h1>Home</h1>
      <p>Welcome to the application.</p>
    </n-view>

    <n-view path="/about" page-title="About">
      <h1>About</h1>
      <p>Learn more about us.</p>
    </n-view>
  </main>
</n-views>
```


### Complex

Configure a custom `root` base path, fixed-header `scroll-top-offset`, global `transition`, initial `start-path` redirect, and the built-in `not-found` fallback slot.

```html
<n-views
  root="/app"
  scroll-top-offset="64"
  transition="fade-in"
  start-path="/home"
  not-found
>
  <n-view path="/home" page-title="Home" exact>
    <h1>Home</h1>
  </n-view>

  <n-view path="/settings" page-title="Settings">
    <h1>Settings</h1>
  </n-view>

  <section slot="not-found">
    <h1>Page Not Found</h1>
    <n-view-link path="/home">Return Home</n-view-link>
  </section>
</n-views>
```



## Properties

| Property          | Attribute           | Description                                                                                                                  | Type                  | Default     |
| ----------------- | ------------------- | ---------------------------------------------------------------------------------------------------------------------------- | --------------------- | ----------- |
| `debug`           | `debug`             | Turn on debugging to get helpful messages from the app, routing, data and action systems.                                    | `boolean`             | `false`     |
| `notFound`        | `not-found`         | Enable the built-in not-found slot container. Provide fallback content using `slot="not-found"`.                             | `boolean`             | `false`     |
| `root`            | `root`              | This is the root path that the actual page is, if it isn't '/', then the router needs to know where to begin creating paths. | `string`              | `'/'`       |
| `scrollTopOffset` | `scroll-top-offset` | Header height or offset for scroll-top on this and all views.                                                                | `number`, `undefined` | `undefined` |
| `startDelay`      | `start-delay`       | Delay redirecting to the start path by this value in seconds.                                                                | `number`              | `0`         |
| `startPath`       | `start-path`        | This is the start path a user should land on when they first land on this app.                                               | `string`, `undefined` | `undefined` |
| `transition`      | `transition`        | Navigation transition between routes. This is a CSS animation class.                                                         | `string`, `undefined` | `undefined` |


## Slots

| Slot          | Description                                                                        |
| ------------- | ---------------------------------------------------------------------------------- |
|               | Global layout markup and child `<n-view>` route elements.                          |
| `"not-found"` | Fallback content displayed when `not-found` is enabled and no exact route matches. |


----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
