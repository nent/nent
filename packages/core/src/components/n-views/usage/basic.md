Wrap your persistent layout and `<n-view>` routes inside `<n-views>` to enable client-side SPA routing with automatic active link styling.

```html
<n-views>
  <header>
    <nav aria-label="Primary">
      <n-view-link path="/" exact>Home</n-view-link>
      <n-view-link path="/features">Features</n-view-link>
      <n-view-link path="/about">About</n-view-link>
    </nav>
  </header>

  <main>
    <n-view path="/" page-title="Home" exact>
      <h1>Home</h1>
      <p>Welcome to the application.</p>
    </n-view>

    <n-view path="/features" page-title="Features">
      <h1>Features</h1>
      <p>Explore what you can build with declarative HTML.</p>
    </n-view>

    <n-view path="/about" page-title="About">
      <h1>About</h1>
      <p>Learn more about our team and mission.</p>
    </n-view>
  </main>
</n-views>
```
