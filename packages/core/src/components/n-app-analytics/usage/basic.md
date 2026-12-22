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
