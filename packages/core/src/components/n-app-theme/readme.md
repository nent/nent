# N-APP-THEME

The `<n-app-theme>` element detects the user's light/dark color-scheme preference, toggles a dark-mode CSS class on a target element (defaulting to `body`), and optionally renders a reactive sun/moon SVG icon reflecting the active theme.

## How It Works

- **System Detection & Persistence**: When no user override is stored yet, `<n-app-theme>` reads `window.matchMedia('(prefers-color-scheme: dark)')` and listens for live OS theme changes. When used inside [`<n-app>`](/components/n-app), any explicit theme selection (via [`<n-app-theme-switch>`](/components/n-app-theme-switch) or the `app:set-dark-mode` action) is persisted in `localStorage` under the `darkMode` key and automatically synchronized across open browser tabs.
- **Target Element & Class**: By default, `<n-app-theme>` adds or removes the `dark` class on `<body>`. Use `target-element` (such as `html` or `#app-shell`) and `dark-class` to match your design system or CSS framework (for example, Tailwind's `html.dark`).
- **Inline Theme Icon (`display` & `switch`)**: Adding `display` renders an inline `<svg class="themeIcon">` showing a moon in dark mode and a sun in light mode. Add `switch` alongside `display` to invert the icon so it previews the theme that will be activated next—ideal inside a theme toggle button.
- **Multiple Instances**: You can include one invisible `<n-app-theme>` near the top of `<n-app>` to manage the document class, and additional `<n-app-theme display>` instances anywhere in your markup to show synchronized theme icons.

**Related:** [`<n-app-theme-switch>`](/components/n-app-theme-switch) · [`<n-app>`](/components/n-app) · [App Actions](/components/n-app/actions) · [`<n-action>`](/components/n-action)

<!-- Auto Generated Below -->


## Overview

This element detects the user's preferred light or dark color scheme,
toggles a dark-mode CSS class on the configured target element, and
optionally renders a sun/moon SVG icon reflecting the active theme.

## Usage

### Actions and Switch

Pair `<n-app-theme>` with `<n-app-theme-switch>` for a quick toggle, or build explicit Light / Dark / System theme controls using `<n-action topic="app" command="set-dark-mode">`. Pass boolean `value` inside `<script type="application/json">` so `false` is parsed as a boolean rather than a string, and omit `value` to clear the saved override and return to the system preference.

```html
<n-app>
  <n-app-theme></n-app-theme>

  <div role="group" aria-label="Theme controls">
    <n-action-activator target-event="click">
      <n-action topic="app" command="set-dark-mode">
        <script type="application/json">{ "value": false }</script>
      </n-action>
      <button type="button">Light</button>
    </n-action-activator>

    <n-action-activator target-event="click">
      <n-action topic="app" command="set-dark-mode">
        <script type="application/json">{ "value": true }</script>
      </n-action>
      <button type="button">Dark</button>
    </n-action-activator>

    <n-action-activator target-event="click">
      <n-action topic="app" command="set-dark-mode"></n-action>
      <button type="button">System</button>
    </n-action-activator>
  </div>

  <p>
    <label for="quick-dark-toggle">Quick Toggle</label>
    <n-app-theme-switch input-id="quick-dark-toggle"></n-app-theme-switch>
  </p>
</n-app>
```


### Basic

Add `<n-app-theme>` near the top of `<n-app>` to automatically detect `prefers-color-scheme: dark` and toggle the `dark` class on `<body>`. Define CSS custom properties on `:root` and override them under `body.dark` for zero-JavaScript theming.

```html
<style>
  :root {
    --bg: #ffffff;
    --fg: #0f172a;
    --surface: #f1f5f9;
  }

  body.dark {
    --bg: #0f172a;
    --fg: #f8fafc;
    --surface: #1e293b;
  }

  body {
    background: var(--bg);
    color: var(--fg);
  }
</style>

<n-app app-title="My App">
  <n-app-theme></n-app-theme>

  <main>
    <h1>Automatic Dark Mode</h1>
    <p>Follows your OS color scheme automatically.</p>
  </main>
</n-app>
```


### Custom Class

Use `target-element` and `dark-class` to apply a custom class name to `<html>` (handy for Tailwind CSS `darkMode: 'class'` or custom themes) or to a specific scoped container element instead of `<body>`.

```html
<style>
  :root {
    --page-bg: #fafaf9;
    --page-text: #1c1917;
    --accent: #2563eb;
  }

  html.midnight {
    --page-bg: #090d16;
    --page-text: #e2e8f0;
    --accent: #60a5fa;
  }

  body {
    background: var(--page-bg);
    color: var(--page-text);
  }
</style>

<n-app app-title="My App">
  <n-app-theme
    target-element="html"
    dark-class="midnight"
  ></n-app-theme>

  <main>
    <h1>Midnight Theme</h1>
  </main>
</n-app>
```


### Status Icon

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



## Properties

| Property        | Attribute        | Description                                                                                        | Type      | Default  |
| --------------- | ---------------- | -------------------------------------------------------------------------------------------------- | --------- | -------- |
| `darkClass`     | `dark-class`     | CSS class name added to the target element when dark mode is active.                               | `string`  | `'dark'` |
| `display`       | `display`        | Render a sun or moon SVG icon reflecting the current theme state.                                  | `boolean` | `false`  |
| `switch`        | `switch`         | When `display` is enabled, invert the icon to show the theme that will be activated when switched. | `boolean` | `false`  |
| `targetElement` | `target-element` | CSS selector (or `'body'`) for the element decorated with the dark-mode class.                     | `string`  | `'body'` |


----------------------------------------------

NENT v0.10.11 - Copyright 2022 [all rights reserved]
