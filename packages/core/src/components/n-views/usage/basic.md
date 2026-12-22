Wrap your global layout and `<n-view>` routes inside `<n-views>` to enable client-side routing.

```html
<n-views>
  <header>
    <nav>
      <n-view-link path="/" exact>Home</n-view-link>
      <n-view-link path="/about">About</n-view-link>
    </nav>
  </header>

  <main>
    <n-view path="/" page-title="Home" exact>
      <h1>Home</h1>
      <p>Welcome to the application.</p>
    </n-view>

    <n-view path="/about" page-title="About">
      <h1>About</h1>
      <p>Learn more about us.</p>
    </n-view>
  </main>
</n-views>
```
