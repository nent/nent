# N-APP-ANALYTICS

The [`n-app-analytics`](/components/n-app-analytics) element delegates internal analytics commands to DOM events
allowing developers to connect events to any analytics provider.

## Actions

This element can respond to actions. See the  [actions](/components/n-app-analytics/actions) documentation for more information.


<!-- Auto Generated Below -->


## Overview

This element serves as a proxy to delegate event-based
functions to be consumed by various analytics snippets.

## Usage

### GTM

Forward NENT `custom-event`, `page-view`, and `view-time` events directly to Google Tag Manager / Google Analytics (`gtag`).

```html
<head>
  <!-- Global site tag (gtag.js) - Google Analytics -->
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
    gtag('config', 'G-XXXXXXXXXX')
  </script>
</head>
<body>
  <n-app app-title="My App">
    <n-app-analytics id="analytics"></n-app-analytics>
  </n-app>

  <script>
    const analytics = document.getElementById('analytics')

    analytics.addEventListener('custom-event', event => {
      Object.entries(event.detail).forEach(([name, params]) => {
        gtag('event', name, params)
      })
    })

    analytics.addEventListener('page-view', event => {
      gtag('event', 'page_view', {
        page_path: event.detail.pathname,
      })
    })

    analytics.addEventListener('view-time', event => {
      gtag('event', event.detail.event, event.detail.time)
    })
  </script>
</body>
```


### Basic

Place `<n-app-analytics>` inside your application and attach DOM event listeners for `page-view`, `custom-event`, and `view-time` to forward analytics data to any provider.

```html
<n-app app-title="My App">
  <n-app-analytics id="analytics"></n-app-analytics>

  <n-views>
    <n-view path="/" page-title="Home" exact>
      <h1>Home</h1>
    </n-view>
  </n-views>
</n-app>

<script>
  const analytics = document.getElementById('analytics')

  analytics.addEventListener('page-view', event => {
    console.log('Page view:', event.detail.pathname)
  })

  analytics.addEventListener('custom-event', event => {
    console.log('Custom event:', event.detail)
  })

  analytics.addEventListener('view-time', event => {
    console.log('View time:', event.detail.event, event.detail.time)
  })
</script>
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

NENT v0.10.8 - Copyright 2022 [all rights reserved]
