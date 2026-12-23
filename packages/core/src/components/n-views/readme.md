# N-VIEWS

The `<n-views>` element is the root router container for NENT's declarative view engine. Place persistent global layout markup (headers, navigation bars, sidebars, footers) alongside [`<n-view>`](/components/n-view) route elements inside `<n-views>` to enable client-side navigation without full page reloads.

## How It Works

When `<n-views>` mounts, it initializes a single `RouterService` instance backed by the browser History API and coordinates all nested routing components:

- **Global defaults**: Configure `transition` (CSS animation class) and `scroll-top-offset` (in pixels, ideal for sticky headers) once on `<n-views>`, and individual `<n-view>` routes inherit them automatically unless overridden.
- **Metadata integration**: Reads `app-title`, `app-description`, and `app-keywords` from an enclosing [`<n-app>`](/components/n-app) element (or falls back to `document.title`) to compose per-route `<title>` and `<meta>` tags.
- **Not-found handling**: Enable the `not-found` boolean attribute and provide a `slot="not-found"` container for lightweight 404 fallback content, or place [`<n-view-not-found>`](/components/n-view-not-found) inside `<n-views>` when you also need automatic 404 `page-title`, `robots="nofollow"`, and scroll-to-top handling.
- **Initial redirect**: Set `start-path` (with optional `start-delay` in seconds) to redirect visitors who land on the root path to an initial route after an intro or splash state.
- **Subpath hosting**: Set `root` (for example, `root="/docs"`) when hosting the app under a subdirectory so all child route paths and [`<n-view-link>`](/components/n-view-link) targets resolve relative to that base path.
- **Layout neutral**: `<n-views>` uses `display: contents`, so its children take part in the surrounding flex or grid layout. To give it a size, background, or padding, set `display: block` in your CSS.

## Extensions & Related Elements

- **Extensions**: [Actions](/components/n-views/actions) (`navigation` topic: `go-to`, `go-next`, `go-back`, `go-to-parent`, `back`, `scroll-to`), [Data Providers](/components/n-views/provider) (`route`, `query`, and `visits` tokens when [`<n-data>`](/components/n-data) is active), and [Elements](/components/n-views/elements) (`n-cloak`, `n-hide`).
- **Related components**: [`<n-view>`](/components/n-view), [`<n-view-prompt>`](/components/n-view-prompt), [`<n-view-not-found>`](/components/n-view-not-found), [`<n-view-link>`](/components/n-view-link), [`<n-view-link-list>`](/components/n-view-link-list), and [`<n-view-detect>`](/components/n-view-detect).
- **Guides**: See the [Routing](/routing), [Actions](/actions), and [Data](/data) documentation for end-to-end architecture patterns.

<!-- Auto Generated Below -->


## Overview

The root router container for the view engine and its child routes.
Place global layout markup alongside `<n-view>` elements inside this container.

## Usage

### Basic

Wrap your persistent layout and `<n-view>` routes inside `<n-views>` to enable client-side SPA routing with automatic active link styling.

```html
<n-views>
  <header>
    <nav aria-label="Primary">
      <n-view-link path="/" exact>Home</n-view-link>
      <n-view-link path="/features">Features</n-view-link>
      <n-view-link path="/about">About</n-view-link>
    </nav>
  </header>

  <main>
    <n-view path="/" page-title="Home" exact>
      <h1>Home</h1>
      <p>Welcome to the application.</p>
    </n-view>

    <n-view path="/features" page-title="Features">
      <h1>Features</h1>
      <p>Explore what you can build with declarative HTML.</p>
    </n-view>

    <n-view path="/about" page-title="About">
      <h1>About</h1>
      <p>Learn more about our team and mission.</p>
    </n-view>
  </main>
</n-views>
```


### Complex

Build a full application shell with a sticky header by setting `scroll-top-offset` to the header height, a global `transition` animation class, and the built-in `not-found` fallback slot for unmatched URLs.

```html
<n-views
  scroll-top-offset="64"
  transition="fade-in"
  not-found
>
  <header style="position: sticky; top: 0; height: 64px;">
    <nav aria-label="Main">
      <n-view-link path="/home" exact>Home</n-view-link>
      <n-view-link path="/projects">Projects</n-view-link>
      <n-view-link path="/settings">Settings</n-view-link>
    </nav>
  </header>

  <main>
    <n-view path="/home" page-title="Home" exact>
      <h1>Dashboard</h1>
      <p>Your recent activity and shortcuts.</p>
    </n-view>

    <n-view path="/projects" page-title="Projects">
      <section slot="content">
        <h1>Projects</h1>
        <p>Select a project to inspect details.</p>
      </section>
      <n-view path="/projects/new" page-title="New Project">
        <h1>Create a Project</h1>
      </n-view>
    </n-view>

    <n-view path="/settings" page-title="Settings">
      <h1>Settings</h1>
      <p>Manage workspace preferences.</p>
    </n-view>
  </main>

  <section slot="not-found">
    <h1>Page Not Found</h1>
    <p>That route does not exist in this workspace.</p>
    <n-view-link path="/home">Return to Dashboard</n-view-link>
  </section>
</n-views>
```


### Splash Redirect

Use `start-path` and `start-delay` (in seconds) to show a brief splash view when visitors land on the root URL before automatically redirecting them to an entry route.

```html
<n-views start-path="/dashboard" start-delay="2">
  <n-view path="/" page-title="Loading" exact>
    <section class="splash">
      <h1>Acme Studio</h1>
      <p>Preparing your workspace...</p>
    </section>
  </n-view>

  <n-view path="/dashboard" page-title="Dashboard" exact>
    <h1>Welcome Back</h1>
    <p>You were redirected here automatically after the splash screen.</p>
  </n-view>

  <n-view path="/reports" page-title="Reports">
    <h1>Reports</h1>
  </n-view>
</n-views>
```


### Subpath Hosting

When deploying an app under a subpath (such as `/docs` on a larger site), configure `root` on `<n-views>` so all child `<n-view>` routes and `<n-view-link>` destinations automatically resolve beneath that base path.

```html
<n-views root="/docs" scroll-top-offset="56" debug>
  <nav aria-label="Docs">
    <n-view-link path="/" exact>Overview</n-view-link>
    <n-view-link path="/install">Install</n-view-link>
    <n-view-link path="/api">API</n-view-link>
  </nav>

  <main>
    <!-- Matches /docs and /docs/ -->
    <n-view path="/" page-title="Docs Overview" exact>
      <h1>Documentation</h1>
      <p>Hosted under the <code>/docs</code> base path.</p>
    </n-view>

    <!-- Matches /docs/install -->
    <n-view path="/install" page-title="Installation">
      <h1>Installation</h1>
      <p>Add the script tag or install from npm.</p>
    </n-view>

    <!-- Matches /docs/api -->
    <n-view path="/api" page-title="API Reference">
      <h1>API Reference</h1>
    </n-view>
  </main>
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
