# N-APP-THEME

The `<n-app-theme>` element checks for the preferred light/dark theme preference of the
user and sets the interface state: theme, accordingly.


<!-- Auto Generated Below -->


## Overview

This element detects the user's preferred light or dark color scheme,
toggles a dark-mode CSS class on the configured target element, and
optionally renders a sun/moon SVG icon reflecting the active theme.

## Usage

### Basic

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


### Custom-class

Use `dark-class` and `target-element` to apply a custom dark-mode CSS class to a specific element instead of `body`.

```html
<n-app>
  <n-app-theme
    target-element="html"
    dark-class="midnight"
  ></n-app-theme>
</n-app>
```



## Properties

| Property        | Attribute        | Description                                                                                        | Type      | Default  |
| --------------- | ---------------- | -------------------------------------------------------------------------------------------------- | --------- | -------- |
| `darkClass`     | `dark-class`     | CSS class name added to the target element when dark mode is active.                               | `string`  | `'dark'` |
| `display`       | `display`        | Render a sun or moon SVG icon reflecting the current theme state.                                  | `boolean` | `false`  |
| `switch`        | `switch`         | When `display` is enabled, invert the icon to show the theme that will be activated when switched. | `boolean` | `false`  |
| `targetElement` | `target-element` | CSS selector (or `'body'`) for the element decorated with the dark-mode class.                     | `string`  | `'body'` |


----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
