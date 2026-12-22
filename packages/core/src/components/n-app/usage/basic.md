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
