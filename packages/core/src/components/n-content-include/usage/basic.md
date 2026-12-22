Use `<n-content-include>` to compose pages from shared HTML partials—such as a global header, promotional banner, and footer—so updates propagate everywhere from a single file.

```html
<body>
  <header>
    <n-content-include src="/partials/site-header.html"></n-content-include>
  </header>

  <main>
    <n-content-include
      src="/partials/promo-banner.html"
      mode="same-origin"
    ></n-content-include>
    <h1>Documentation</h1>
    <p>Welcome to the guide.</p>
  </main>

  <footer>
    <n-content-include src="/partials/site-footer.html"></n-content-include>
  </footer>
</body>
```
