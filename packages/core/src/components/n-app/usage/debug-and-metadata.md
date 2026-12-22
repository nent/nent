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
