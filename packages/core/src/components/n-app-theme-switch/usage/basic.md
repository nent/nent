Add `<n-app-theme-switch>` anywhere inside `<n-app>` to render a checkbox that toggles dark mode. Set `input-id` to associate an external `<label>` and `input-class` to apply styling from your CSS framework.

```html live
<n-app>
  <n-app-theme></n-app-theme>

  <div class="d-inline-flex align-items-center gap-2">
    <n-app-theme-switch
      input-id="demo-dark-mode-toggle"
      input-class="form-check-input"
    ></n-app-theme-switch>
    <label for="demo-dark-mode-toggle">Dark Mode</label>
  </div>
</n-app>
```
