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
