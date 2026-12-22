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
