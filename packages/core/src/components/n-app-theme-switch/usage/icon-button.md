Hide the inner checkbox with CSS (`display: none`) and place sun/moon icons inside `<n-app-theme-switch>` to create a clean icon toggle button. Because `<n-app-theme>` toggles `.dark` on `<body>`, CSS rules automatically swap which icon is visible.

```html
<style>
  .theme-icon-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 8px;
    cursor: pointer;
  }

  .theme-icon-btn input {
    display: none;
  }

  .theme-icon-btn .icon-sun {
    display: none;
  }

  body.dark .theme-icon-btn .icon-moon {
    display: none;
  }

  body.dark .theme-icon-btn .icon-sun {
    display: inline;
  }
</style>

<n-app>
  <n-app-theme></n-app-theme>

  <n-app-theme-switch
    class="theme-icon-btn"
    input-id="theme-icon-toggle"
    role="button"
    tabindex="0"
    title="Toggle Dark/Light Theme"
    aria-label="Toggle Dark/Light Theme"
  >
    <span class="icon-moon" aria-hidden="true">&#9790;</span>
    <span class="icon-sun" aria-hidden="true">&#9728;</span>
  </n-app-theme-switch>
</n-app>
```
