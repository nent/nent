# N-APP-ANALYTICS

The `<n-app-analytics>` element is a vendor-agnostic analytics bridge that translates NENT route changes, presentation timing milestones, and declarative `analytics` actions into standard DOM `CustomEvent`s. Instead of coupling your HTML markup to a specific vendor SDK, you listen once on `<n-app-analytics>` and forward events to Google Analytics, Tag Manager, Plausible, PostHog, or your own backend.

## How It Works

- **Automatic Page Views (`page-view`)**: Whenever [`<n-views>`](/components/n-views) navigates to a new route, `<n-app-analytics>` emits a `page-view` event whose `detail` is a `LocationSegments` object (`pathname`, `search`, `hash`, etc.). You can also trigger it manually via `<n-action topic="analytics" command="send-page-view">`.
- **Presentation View Timing (`view-time`)**: When paired with [`<n-presentation>`](/components/n-presentation) (using `analytics-event`) or `<n-action topic="analytics" command="send-view-time">`, `<n-app-analytics>` emits a `view-time` event with `{ event, time }` detailing elapsed and total duration.
- **Custom Events (`custom-event`)**: Any `<n-action topic="analytics" command="send-event">` dispatched on clicks, route entry, or timers emits `custom-event` with the action's payload in `event.detail`.
- **Event Bubbling & Debugging**: All three events bubble (`bubbles: true`), so you can attach listeners directly on `<n-app-analytics>` or on an ancestor element. Add `debug` to log every received analytics action to the console.

See [Analytics Actions](/components/n-app-analytics/actions) for the full `analytics` topic command reference.

**Related:** [`<n-app>`](/components/n-app) · [`<n-action>`](/components/n-action) · [`<n-action-activator>`](/components/n-action-activator) · [`<n-views>`](/components/n-views) · [`<n-presentation>`](/components/n-presentation) · [Actions Guide](/actions)

<!-- Auto Generated Below -->


## Overview

This element serves as a proxy to delegate event-based
functions to be consumed by various analytics snippets.

## Usage

### GTM

Forward NENT `page-view`, `custom-event`, and `view-time` events directly to Google Analytics 4 / Google Tag Manager (`gtag`). Because `<n-views>` handles client-side navigation, listening to `page-view` keeps SPA route transitions accurately recorded in GA4.

```html
<head>
  <!-- Google tag (gtag.js) -->
  <script
    async
    src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
  ></script>
  <script>
    window.dataLayer = window.dataLayer || []
    function gtag() {
      dataLayer.push(arguments)
    }
    gtag('js', new Date())
    gtag('config', 'G-XXXXXXXXXX', { send_page_view: false })
  </script>
</head>
<body>
  <n-app app-title="My App">
    <n-app-analytics id="analytics"></n-app-analytics>
  </n-app>

  <script>
    const analytics = document.getElementById('analytics')

    analytics.addEventListener('page-view', event => {
      gtag('event', 'page_view', {
        page_path: event.detail.pathname,
        page_title: document.title,
      })
    })

    analytics.addEventListener('custom-event', event => {
      const { name, ...params } = event.detail
      if (name) {
        gtag('event', name, params)
      }
    })

    analytics.addEventListener('view-time', event => {
      gtag('event', event.detail.event, event.detail.time)
    })
  </script>
</body>
```


### Basic

Place `<n-app-analytics>` inside `<n-app>` to automatically track SPA route changes from `<n-views>` and timing data from `<n-presentation>`. Attach DOM event listeners for `page-view`, `view-time`, and `custom-event` to inspect or forward the payloads.

```html
<n-app app-title="My App">
  <n-app-analytics id="analytics" debug></n-app-analytics>

  <n-views>
    <n-view path="/" page-title="Home" exact>
      <n-presentation analytics-event="hero_intro">
        <n-presentation-timer duration="10"></n-presentation-timer>
        <h1>Welcome</h1>
      </n-presentation>
    </n-view>
    <n-view path="/pricing" page-title="Pricing">
      <h1>Pricing</h1>
    </n-view>
  </n-views>
</n-app>

<script>
  const analytics = document.getElementById('analytics')

  analytics.addEventListener('page-view', event => {
    console.log('Page view:', event.detail.pathname, event.detail.search)
  })

  analytics.addEventListener('view-time', event => {
    console.log('View time:', event.detail.event, event.detail.time)
  })

  analytics.addEventListener('custom-event', event => {
    console.log('Custom event:', event.detail)
  })
</script>
```


### Custom Backend

Connect `<n-app-analytics>` to a self-hosted or first-party analytics endpoint using `navigator.sendBeacon()` (with a `fetch(..., { keepalive: true })` fallback) so events deliver reliably even during page unload.

```html
<n-app app-title="My App">
  <n-app-analytics id="analytics"></n-app-analytics>
</n-app>

<script>
  const analytics = document.getElementById('analytics')
  const endpoint = '/api/telemetry'

  function sendTelemetry(type, payload) {
    const body = JSON.stringify({
      type,
      payload,
      url: window.location.href,
      timestamp: Date.now(),
    })

    if (navigator.sendBeacon) {
      const blob = new Blob([body], { type: 'application/json' })
      navigator.sendBeacon(endpoint, blob)
    } else {
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        keepalive: true,
      })
    }
  }

  analytics.addEventListener('page-view', event => {
    sendTelemetry('page_view', {
      pathname: event.detail.pathname,
      search: event.detail.search,
    })
  })

  analytics.addEventListener('view-time', event => {
    sendTelemetry('view_time', event.detail)
  })

  analytics.addEventListener('custom-event', event => {
    sendTelemetry('custom_event', event.detail)
  })
</script>
```


### Custom Events

Trigger custom analytics events declaratively without writing click handlers by pairing `<n-action-activator>` with `<n-action topic="analytics" command="send-event">`. All `data-*` attributes (or child `<script type="application/json">` fields) are delivered in the `custom-event` detail object.

```html
<n-app app-title="My App">
  <n-app-analytics id="analytics"></n-app-analytics>

  <n-views>
    <n-view path="/pricing" page-title="Pricing">
      <!-- Track funnel entry automatically when the route becomes active -->
      <n-action-activator activate="on-enter">
        <n-action
          topic="analytics"
          command="send-event"
          data-name="view_pricing"
          data-category="funnel"
        ></n-action>
      </n-action-activator>

      <h1>Choose a Plan</h1>

      <!-- Track CTA clicks alongside navigation or other actions -->
      <n-action-activator target-event="click">
        <n-action
          topic="analytics"
          command="send-event"
          data-name="select_plan"
          data-plan="pro"
          data-billing="annual"
        ></n-action>
        <n-action
          topic="navigation"
          command="go-to"
          data-path="/checkout"
        ></n-action>
        <button type="button">Start Pro Plan</button>
      </n-action-activator>
    </n-view>
  </n-views>
</n-app>
```



## Properties

| Property | Attribute | Description                                                                | Type      | Default |
| -------- | --------- | -------------------------------------------------------------------------- | --------- | ------- |
| `debug`  | `debug`   | Turn on debugging to log analytics listener activity and received actions. | `boolean` | `false` |


## Events

| Event          | Description                                                                     | Type                            |
| -------------- | ------------------------------------------------------------------------------- | ------------------------------- |
| `custom-event` | Emitted when an analytics `send-event` action is received.                      | `CustomEvent<any>`              |
| `page-view`    | Emitted when the active route changes or a `send-page-view` action is received. | `CustomEvent<LocationSegments>` |
| `view-time`    | Emitted when a `send-view-time` action is received with timing details.         | `CustomEvent<ViewTime>`         |


----------------------------------------------

NENT v0.10.11 - Copyright 2022 [all rights reserved]
