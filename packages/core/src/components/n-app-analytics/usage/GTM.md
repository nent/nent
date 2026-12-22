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
