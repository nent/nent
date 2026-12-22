Add `<n-app-theme>` near the top of `<n-app>` to automatically detect `prefers-color-scheme: dark` and toggle the `dark` class on `<body>`. Define CSS custom properties on `:root` and override them under `body.dark` for zero-JavaScript theming.

```html
<style>
  :root {
    --bg: #ffffff;
    --fg: #0f172a;
    --surface: #f1f5f9;
  }

  body.dark {
    --bg: #0f172a;
    --fg: #f8fafc;
    --surface: #1e293b;
  }

  body {
    background: var(--bg);
    color: var(--fg);
  }
</style>

<n-app app-title="My App">
  <n-app-theme></n-app-theme>

  <main>
    <h1>Automatic Dark Mode</h1>
    <p>Follows your OS color scheme automatically.</p>
  </main>
</n-app>
```
