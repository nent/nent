Add `<n-app-theme-switch>` anywhere on the page to render a checkbox that toggles dark mode. Customize the inner checkbox with `input-class` and `input-id` so it can be styled and associated with a `<label>`.

```html
<n-app>
  <n-app-theme></n-app-theme>

  <label for="dark-mode-toggle">Dark Mode</label>
  <n-app-theme-switch
    input-id="dark-mode-toggle"
    input-class="theme-checkbox"
  ></n-app-theme-switch>
</n-app>
```
