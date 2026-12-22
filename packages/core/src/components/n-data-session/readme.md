# N-DATA-SESSION

This element enables the **Session Data Provider**.

## Session Data Provider

This store is short-lived within the browsing session of an exact browser. This provider enables you to use session data in your HTML.

Provider Key: '**session**'

`{{session:(key)}}`

<!-- Auto Generated Below -->


## Overview

This element enables the **Session Data Provider**, backed by
short-lived browser `sessionStorage`.

## Usage

### Basic

Add `<n-data-session>` inside `<n-data>` to enable the `session` data provider backed by `sessionStorage`. Read values using `{{session:...}}` tokens and update them with `<n-action topic="session" command="set-data">`.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<!-- Read session values with data tokens -->
<n-content-template text="Hello, {{session:name}}!"></n-content-template>

<!-- Write session values with an action -->
<n-action-activator activate="on-element-event">
  <button type="button">Set Name</button>
  <n-action
    topic="session"
    command="set-data"
    data-name="Alex"
  ></n-action>
</n-action-activator>
```

Use optional `name` and `key-prefix` attributes to alias the provider or namespace keys in `sessionStorage`:

```html
<n-data>
  <n-data-session name="wizard" key-prefix="app:"></n-data-session>
</n-data>
```



## Properties

| Property    | Attribute    | Description                                                       | Type                  | Default     |
| ----------- | ------------ | ----------------------------------------------------------------- | --------------------- | ----------- |
| `keyPrefix` | `key-prefix` | Optional key prefix prepended to keys stored in `sessionStorage`. | `string`, `undefined` | `undefined` |
| `name`      | `name`       | Provider name to use in NENT data expressions and action topics.  | `string`              | `'session'` |


----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
