# N-DATA-STORAGE

This element enables the **Storage Data Provider**.

## Storage Data Provider

This store is short-lived within the browsing storage of an exact browser. This provider enables you to use storage data in your HTML.

Provider Key: '**storage**' (or custom)

`{{storage:(key)}}`

<!-- Auto Generated Below -->


## Overview

This element enables the **Storage Data Provider**, backed by
persistent browser `localStorage`.

## Usage

### Basic

Add `<n-data-storage>` inside `<n-data>` to enable the `storage` data provider backed by persistent `localStorage`. Read values using `{{storage:...}}` tokens and update them with `<n-action topic="storage" command="set-data">`.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>

<!-- Read persistent storage values with data tokens -->
<n-content-template text="Saved theme: {{storage:theme}}"></n-content-template>

<!-- Persist values across sessions with an action -->
<n-action-activator activate="on-element-event">
  <button type="button">Save Dark Mode</button>
  <n-action
    topic="storage"
    command="set-data"
    data-theme="dark"
  ></n-action>
</n-action-activator>
```

Use optional `name` and `key-prefix` attributes to alias the provider or namespace keys in `localStorage`:

```html
<n-data>
  <n-data-storage name="prefs" key-prefix="app:"></n-data-storage>
</n-data>
```



## Properties

| Property    | Attribute    | Description                                                      | Type                  | Default     |
| ----------- | ------------ | ---------------------------------------------------------------- | --------------------- | ----------- |
| `keyPrefix` | `key-prefix` | Optional key prefix prepended to keys stored in `localStorage`.  | `string`, `undefined` | `undefined` |
| `name`      | `name`       | Provider name to use in NENT data expressions and action topics. | `string`              | `'storage'` |


----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
