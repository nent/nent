# N-APP-THEME-SWITCH

The `<n-app-theme-switch>` element provides a declarative light/dark theme toggle connected to the application theme state managed by [`<n-app-theme>`](/components/n-app-theme) and persisted by [`<n-app>`](/components/n-app).

## How It Works

- **Light DOM Checkbox**: `<n-app-theme-switch>` renders a standard `<input type="checkbox">` in the light DOM (`shadow: false`) synced with `appState.darkMode`. On initial load it reflects the user's saved preference or system `prefers-color-scheme`.
- **Two Styling Patterns**:
  1. **Checkbox or Toggle Switch**: Associate an external `<label for="...">` with `input-id` and apply custom CSS classes via `input-class` to style the checkbox as a native control or pill switch.
  2. **Icon Button**: Because clicking anywhere on `<n-app-theme-switch>` toggles dark mode, you can hide the inner checkbox with CSS (`n-app-theme-switch input { display: none; }`) and place sun/moon icons—or [`<n-app-theme display switch>`](/components/n-app-theme)—inside `<n-app-theme-switch>` for a compact toolbar button.
- **Required Siblings**: Pair `<n-app-theme-switch>` with `<n-app-theme>` (to toggle the dark CSS class) inside `<n-app>` (to persist the user's choice in `localStorage` and sync across tabs).

**Related:** [`<n-app-theme>`](/components/n-app-theme) · [`<n-app>`](/components/n-app) · [App Actions](/components/n-app/actions)

<!-- Auto Generated Below -->


## Overview

This element renders a checkbox input that toggles the
application's dark-theme state managed by `<n-app-theme>`.

Default: follows the user's system preference.

## Usage

### Basic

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


### Custom Switch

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


### Icon Button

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


### Navbar Toolbar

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



## Properties

| Property     | Attribute     | Description                                                     | Type                  | Default       |
| ------------ | ------------- | --------------------------------------------------------------- | --------------------- | ------------- |
| `inputClass` | `input-class` | CSS class name(s) applied to the inner checkbox input element.  | `string`, `undefined` | `undefined`   |
| `inputId`    | `input-id`    | The `id` attribute applied to the inner checkbox input element. | `string`, `undefined` | `'dark-mode'` |


----------------------------------------------

NENT v0.10.11 - Copyright 2022 [all rights reserved]
