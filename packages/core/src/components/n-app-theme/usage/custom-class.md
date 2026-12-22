Use `target-element` and `dark-class` to apply a custom class name to `<html>` (handy for Tailwind CSS `darkMode: 'class'` or custom themes) or to a specific scoped container element instead of `<body>`.

```html
<style>
  :root {
    --page-bg: #fafaf9;
    --page-text: #1c1917;
    --accent: #2563eb;
  }

  html.midnight {
    --page-bg: #090d16;
    --page-text: #e2e8f0;
    --accent: #60a5fa;
  }

  body {
    background: var(--page-bg);
    color: var(--page-text);
  }
</style>

<n-app app-title="My App">
  <n-app-theme
    target-element="html"
    dark-class="midnight"
  ></n-app-theme>

  <main>
    <h1>Midnight Theme</h1>
  </main>
</n-app>
```
