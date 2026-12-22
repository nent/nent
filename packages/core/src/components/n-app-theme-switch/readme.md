# N-APP-THEME-SWITCH

The `<n-app-theme-switch>` element displays a checkbox to control the dark-theme setting applied to the interface.

Default: user-preference

<!-- Auto Generated Below -->


## Overview

This element renders a checkbox input that toggles the
application's dark-theme state managed by `<n-app-theme>`.

Default: follows the user's system preference.

## Usage

### Basic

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



## Properties

| Property     | Attribute     | Description                                                     | Type                  | Default       |
| ------------ | ------------- | --------------------------------------------------------------- | --------------------- | ------------- |
| `inputClass` | `input-class` | CSS class name(s) applied to the inner checkbox input element.  | `string`, `undefined` | `undefined`   |
| `inputId`    | `input-id`    | The `id` attribute applied to the inner checkbox input element. | `string`, `undefined` | `'dark-mode'` |


----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
