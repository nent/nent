Wrap the primary content of a standalone remote HTML page in `<n-content>` so `<n-view>`, `<n-view-prompt>`, or `<n-content-include>` can prioritize and extract just the main content during SPA navigation while preserving a complete HTML document for direct loads and SEO.

#### `/index.html`

```html
<html>
  <head>
    <title>My Site</title>
  </head>
  <body>
    <header>
      <nav>
        <a href="/">Home</a>
        <a href="/about">About</a>
      </nav>
    </header>
    <main>
      <n-views>
        <n-view path="/" page-title="Home">
          <h1>Welcome</h1>
        </n-view>
        <n-view
          path="/about"
          page-title="About Us"
          src="/about/index.html"
        ></n-view>
      </n-views>
    </main>
  </body>
</html>
```

#### `/about/index.html`

```html
<html>
  <head>
    <title>About Us</title>
  </head>
  <body>
    <header>
      <nav>...</nav>
    </header>
    <main>
      <n-content>
        <section>
          <h1>About Us</h1>
          <p>Only the inner content of n-content is injected into the view.</p>
        </section>
      </n-content>
    </main>
  </body>
</html>
```
