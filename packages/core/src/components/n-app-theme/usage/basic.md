Add `<n-app-theme>` near the top of your application to automatically apply the `dark` class to `<body>` based on the user's `prefers-color-scheme` setting. Enable `display` to render a sun/moon icon, and pair it with `<n-app-theme-switch>` to let users toggle the theme manually.

```html
<n-app>
  <n-app-theme></n-app-theme>

  <header>
    <n-app-theme display switch></n-app-theme>
    <n-app-theme-switch input-id="theme-toggle"></n-app-theme-switch>
  </header>
</n-app>
```
