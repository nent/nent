Set `display` on `<n-app-theme>` to render a reactive sun/moon SVG icon (`svg.themeIcon`) reflecting the active theme. Add `switch` to invert the icon so it shows the opposite mode (for example, showing a moon while in light mode to indicate switching to dark mode).

```html live
<style>
  .theme-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.35rem 0.75rem;
    margin-right: 0.5rem;
    border-radius: 999px;
    border: 1px solid currentColor;
  }

  .theme-badge svg.themeIcon {
    fill: currentColor;
    width: 18px;
    height: 18px;
    display: block;
  }
</style>

<n-app>
  <!-- Manages the .dark class on <body> -->
  <n-app-theme></n-app-theme>

  <!-- Shows the CURRENT active theme icon (sun in light, moon in dark) -->
  <div class="theme-badge">
    <n-app-theme display></n-app-theme>
    <span>Current Theme</span>
  </div>

  <!-- Shows the NEXT theme icon (moon in light, sun in dark) -->
  <div class="theme-badge">
    <n-app-theme display switch></n-app-theme>
    <span>Switch Preview</span>
  </div>
</n-app>
```
