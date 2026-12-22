Style the checkbox rendered by `<n-app-theme-switch>` as an accessible pill toggle switch using `input-class`, paired with an external `<label>` linked via `input-id`.

```html
<style>
  .switch-row {
    display: inline-flex;
    align-items: center;
    gap: 0.65rem;
  }

  .pill-switch {
    appearance: none;
    position: relative;
    width: 44px;
    height: 24px;
    border-radius: 999px;
    background: #cbd5e1;
    cursor: pointer;
    transition: background 0.2s ease;
  }

  .pill-switch::after {
    content: '';
    position: absolute;
    top: 3px;
    left: 3px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #ffffff;
    transition: transform 0.2s ease;
  }

  .pill-switch:checked {
    background: #2563eb;
  }

  .pill-switch:checked::after {
    transform: translateX(20px);
  }
</style>

<n-app>
  <n-app-theme></n-app-theme>

  <div class="switch-row">
    <label for="appearance-switch">Dark Appearance</label>
    <n-app-theme-switch
      input-id="appearance-switch"
      input-class="pill-switch"
    ></n-app-theme-switch>
  </div>
</n-app>
```
