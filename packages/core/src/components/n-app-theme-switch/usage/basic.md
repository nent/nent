Add `<n-app-theme-switch>` anywhere inside `<n-app>` to render a checkbox that toggles dark mode. Set `input-id` to associate an external `<label>` and `input-class` to apply styling from your CSS framework.

```html
<n-app>
  <n-app-theme></n-app-theme>

  <div class="theme-setting">
    <label for="dark-mode-toggle">Dark Mode</label>
    <n-app-theme-switch
      input-id="dark-mode-toggle"
      input-class="theme-checkbox"
    ></n-app-theme-switch>
  </div>
</n-app>
```
