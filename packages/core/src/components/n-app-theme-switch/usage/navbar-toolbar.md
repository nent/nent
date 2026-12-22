Combine `<n-app-theme-switch>` with `<n-app-theme display switch>` inside a site header or toolbar for a zero-dependency SVG icon toggle that automatically renders a moon in light mode and a sun in dark mode alongside `<n-app-share>` and navigation links.

```html
<style>
  .site-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.75rem 1.25rem;
    border-bottom: 1px solid var(--border-color, #e2e8f0);
  }

  .toolbar-actions {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .toolbar-theme-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 8px;
    cursor: pointer;
  }

  .toolbar-theme-btn input {
    display: none;
  }

  .toolbar-theme-btn svg.themeIcon {
    width: 20px;
    height: 20px;
    fill: currentColor;
  }
</style>

<n-app app-title="Acme Docs">
  <n-app-theme></n-app-theme>

  <header class="site-toolbar">
    <a href="/">Acme Docs</a>
    <div class="toolbar-actions">
      <n-app-share headline="Acme Docs" title="Share">
        <span>Share</span>
      </n-app-share>
      <n-app-theme-switch
        class="toolbar-theme-btn"
        input-id="navbar-theme-switch"
        title="Toggle Theme"
        aria-label="Toggle Theme"
      >
        <n-app-theme display switch></n-app-theme>
      </n-app-theme-switch>
    </div>
  </header>
</n-app>
```
