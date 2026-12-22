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
