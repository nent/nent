# N-APP

The `<n-app>` element is the root application container for a NENT app. Wrapping your page in `<n-app>` initializes core runtime services—console logging, theme state persistence, default document metadata, `[n-cloak]` reveal styling, bidirectional DOM event delegation, and custom provider registration for UI kits.

While many NENT elements can operate standalone, placing `<n-app>` at the root enables shared app-level features such as automatic `<title>` suffixing with [`<n-views>`](/components/n-views), persisted dark-mode preferences with [`<n-app-theme>`](/components/n-app-theme), and bridging NENT's internal action and event buses with external JavaScript.

## Key Concepts

- **Document Metadata & Child Views**: [`<n-views>`](/components/n-views) reads `app-title`, `app-description`, and `app-keywords` from its closest `<n-app>`. When a child [`<n-view>`](/components/n-view) activates, `document.title` updates to `<page-title> | <app-title>` and existing `<meta name="description">` and `<meta name="keywords">` tags fall back to the `<n-app>` defaults.
- **DOM ↔ Bus Bridging**: `<n-app>` re-emits internal bus activity as `nent:events` (bubbling) and `nent:actions` (non-bubbling, cancelable) CustomEvents on the `<n-app>` element. It also listens for `nent:actions` dispatched on `document.body`, allowing external scripts to trigger any NENT action or register custom app providers.
- **App Topic & Custom Providers**: `<n-app>` registers the `app` action topic (`set-dark-mode`, `log`, `warn`, `dir`, `register-provider`). Registering a custom provider lets declarative `<n-action topic="app" command="open-modal">` elements invoke camelCase methods (`openModal`) on your own UI kit or helper object. See [App Actions](/components/n-app/actions) and [Custom Providers](/components/n-app/custom).
- **Preventing Flash of Unstyled Content (`[n-cloak]`)**: Add `[n-cloak] { display: none; }` in `<head>` and mark elements with `n-cloak`; `<n-app>` injects `[n-cloak] { display: inherit; }` once hydrated.
- **Debug Mode**: Add the `debug` attribute to enable verbose console logging across the app, routing, data, and action systems.
- **Layout Neutral**: `<n-app>` uses `display: contents`, so it has no box of its own and its children take part in the surrounding flex or grid layout. To give it a size, background, or padding, set `display: block` in your CSS.

**Related:** [`<n-views>`](/components/n-views) · [`<n-app-theme>`](/components/n-app-theme) · [`<n-app-analytics>`](/components/n-app-analytics) · [`<n-elements>`](/components/n-elements) · [Actions Guide](/actions)

<!-- Auto Generated Below -->


## Overview

This component enables app services. These are console logging,
theming and event-delegation. As well as a plugin system to
manage a UI kit to add components like Modals, Drawers,
menus, etc.

## Usage

### Basic

Wrap your application with `<n-app>` to initialize core NENT services, default page metadata, theming, data providers, and client-side routing. Pair `[n-cloak] { display: none; }` in `<head>` with the `n-cloak` attribute so content stays hidden until `<n-app>` hydrates.

```html
<head>
  <style>
    [n-cloak] { display: none; }
  </style>
</head>
<body>
  <n-app
    id="app"
    app-title="Acme Docs"
    app-description="Declarative web components for interactive HTML applications"
    app-keywords="web-components, html, nent"
  >
    <n-app-theme></n-app-theme>
    <n-data>
      <n-data-session></n-data-session>
      <n-data-storage></n-data-storage>
    </n-data>
    <n-elements></n-elements>

    <main n-cloak>
      <n-views>
        <n-view path="/" page-title="Home" exact>
          <h1>Welcome to Acme Docs</h1>
        </n-view>
      </n-views>
    </main>
  </n-app>
</body>
```


### Custom UI Provider

Register a custom app provider by dispatching a `nent:actions` event on `document.body` with `topic: 'app'` and `command: 'register-provider'`. Any kebab-case command sent to `topic="app"` (such as `open-modal` or `close-modal`) is automatically mapped to the matching camelCase method on your provider, making it easy to drive native `<dialog>` elements or third-party UI kits declaratively.

```html
<n-app id="app" app-title="My App">
  <n-action-activator target-event="click">
    <n-action
      topic="app"
      command="open-modal"
      data-modal-id="signup-modal"
      data-heading="Start your free trial"
    ></n-action>
    <button type="button">Open Signup Modal</button>
  </n-action-activator>

  <dialog id="signup-modal">
    <h2 id="modal-heading"></h2>
    <p>Create your account to continue.</p>
    <n-action-activator target-event="click">
      <n-action
        topic="app"
        command="close-modal"
        data-modal-id="signup-modal"
      ></n-action>
      <button type="button">Close</button>
    </n-action-activator>
  </dialog>
</n-app>

<script>
  const uiKitProvider = {
    openModal({ modalId, heading }) {
      const dialog = document.getElementById(modalId)
      if (!dialog) return
      if (heading) {
        dialog.querySelector('#modal-heading').textContent = heading
      }
      dialog.showModal()
    },
    closeModal({ modalId }) {
      document.getElementById(modalId)?.close()
    },
  }

  customElements.whenDefined('n-app').then(() => {
    document.body.dispatchEvent(
      new CustomEvent('nent:actions', {
        bubbles: true,
        composed: true,
        detail: {
          topic: 'app',
          command: 'register-provider',
          data: {
            name: 'ui-kit',
            provider: uiKitProvider,
          },
        },
      }),
    )
  })
</script>
```


### Debug and Metadata

Enable `debug` during development to log lifecycle, routing, data, and action messages to the browser console. Pair `app-title`, `app-description`, and `app-keywords` with `<meta>` tags in `<head>` and child `<n-view>` elements so page titles automatically suffix with ` | <app-title>` and meta tags fall back to the app defaults when a view does not override them.

```html
<head>
  <title>Acme Docs</title>
  <meta name="description" content="" />
  <meta name="keywords" content="" />
</head>
<body>
  <n-app
    app-title="Acme Docs"
    app-description="Guides and API reference for Acme."
    app-keywords="acme, docs, guides"
    debug
  >
    <n-views>
      <!-- document.title becomes "Home | Acme Docs"
           meta[name=description] falls back to app-description -->
      <n-view path="/" page-title="Home" exact>
        <h1>Home</h1>
      </n-view>

      <!-- document.title becomes "Pricing | Acme Docs"
           meta[name=description] updates to the view's page-description -->
      <n-view
        path="/pricing"
        page-title="Pricing"
        page-description="Transparent plans for teams of every size."
      >
        <h1>Pricing</h1>
      </n-view>
    </n-views>
  </n-app>
</body>
```


### DOM Event Bridging

Listen for `nent:actions` and `nent:events` directly on `<n-app>` to observe internal NENT bus traffic from external JavaScript, and dispatch `nent:actions` on `document.body` to trigger built-in NENT commands (such as navigation or storage updates) from outside scripts or third-party widgets.

```html
<n-app id="app" app-title="My App">
  <n-views>
    <n-view path="/" page-title="Home" exact>
      <h1>Home</h1>
    </n-view>
    <n-view path="/dashboard" page-title="Dashboard">
      <h1>Dashboard</h1>
    </n-view>
  </n-views>

  <button id="external-nav" type="button">Jump to Dashboard</button>
</n-app>

<script>
  const app = document.getElementById('app')

  // Observe bus events emitted by NENT systems (routes, themes, data, audio)
  app.addEventListener('nent:events', event => {
    console.log('NENT event bus emitted:', event.detail)
  })

  // Observe actions dispatched across NENT topics
  // Call event.preventDefault() if handled exclusively by an external listener
  app.addEventListener('nent:actions', event => {
    console.log('NENT action topic dispatched:', event.detail)
  })

  // Trigger a NENT navigation action from external JavaScript
  document.getElementById('external-nav').addEventListener('click', () => {
    document.body.dispatchEvent(
      new CustomEvent('nent:actions', {
        bubbles: true,
        composed: true,
        detail: {
          topic: 'navigation',
          command: 'go-to',
          data: { path: '/dashboard' },
        },
      }),
    )
  })
</script>
```



## Properties

| Property         | Attribute         | Description                                                                                              | Type                  | Default     |
| ---------------- | ----------------- | -------------------------------------------------------------------------------------------------------- | --------------------- | ----------- |
| `appDescription` | `app-description` | The default page description for the application.                                                        | `string`, `undefined` | `undefined` |
| `appKeywords`    | `app-keywords`    | The default page keywords for the application.                                                           | `string`, `undefined` | `undefined` |
| `appTitle`       | `app-title`       | The application or site title. When child views define a page title, this value is appended as a suffix. | `string`, `undefined` | `undefined` |
| `debug`          | `debug`           | Turn on debugging to log messages from the app, routing, data, and action systems.                       | `boolean`             | `false`     |


## Events

| Event          | Description                                                                                                                            | Type               |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `nent:actions` | Emitted when command actions are dispatched on the NENT action bus. External handlers that process the action should cancel the event. | `CustomEvent<any>` |
| `nent:events`  | Emitted when events occur within the NENT event bus.                                                                                   | `CustomEvent<any>` |


----------------------------------------------

NENT v0.11.0 - Copyright 2022 [all rights reserved]
