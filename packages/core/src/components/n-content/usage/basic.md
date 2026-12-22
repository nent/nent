Wrap the primary content of a standalone HTML page in `<n-content>` when loading routes via [`<n-view>`](/components/n-view). Direct requests to `/about/index.html` receive a complete document for SEO, while SPA navigation loads the route content inside the app shell.

#### `/index.html`

```html
<!doctype html>
<html lang="en">
  <head>
    <title>Acme Docs</title>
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
        <n-view path="/" page-title="Home" exact>
          <h1>Welcome to Acme</h1>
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
<!doctype html>
<html lang="en">
  <head>
    <title>About Us — Acme Docs</title>
  </head>
  <body>
    <header>
      <nav>...</nav>
    </header>
    <main>
      <n-content>
        <section>
          <h1>About Us</h1>
          <p>We build fast, HTML-first web applications.</p>
        </section>
      </n-content>
    </main>
  </body>
</html>
```
