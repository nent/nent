# N-ACTION

This element holds am action event and its data to be submitted through [Actions](/actions) bus. The parent tag defines how and when the child actions are submitted through [Actions](/actions). 

> ℹ️ This element does not activate these actions automatically. They need to be activated through script, or by wrapping them in an [`n-action-activator`](/components/n-action-activator) tag.


## Element

```html
<n-action 
  topic='<topic>'
  command='<command>'
  data-(key)='value'>
</n-action>
```

<!-- Auto Generated Below -->


## Overview

This element declares an action event to fire through the actions messaging system.
It is typically placed as a child of an `<n-action-activator>` element.

## Usage

### Basic

For most action arguments, specify key-value pairs using `data-*` attributes on the `<n-action>` element inside an `<n-action-activator>`.

```html
<n-action-activator>
  <n-action
    topic="navigation"
    command="go-to"
    data-path="/some/path">
  </n-action>
  <button type="button">Go to Page</button>
</n-action-activator>
```

> ℹ️ Note: If a listener expects a `camelCase` argument name, write it in `kebab-case` in HTML (for example, `data-class-name="active"`). It is converted to `camelCase` automatically when activated.


### Conditional

Add a `when` attribute with a predicate expression to send the action only when the condition evaluates to truthy.

```html
<n-data></n-data>

<n-action-activator>
  <n-action
    topic="navigation"
    command="go-to"
    when="{{storage:auto-navigate}}"
    data-path="/some/path">
  </n-action>
  <button type="button">Continue</button>
</n-action-activator>
```

> ℹ️ Note: Conditional expressions require data services to be enabled by adding an `<n-data>` element to the page.


### Input data

You can supply action parameters using child `<input>`, `<select>`, or `<textarea>` elements inside `<n-action>`. Each element's `name` (or `id`) becomes a key in the action payload.

```html
<n-action-activator>
  <n-action topic="data" command="set-data">
    <input type="hidden" name="provider" value="storage" />
    <input type="hidden" name="greeting" value="Hello World" />
  </n-action>
  <button type="button">Save Greeting</button>
</n-action-activator>
```


### Script data

For nested or complex data shapes, define the action payload as JSON inside a child `<script type="application/json">` element.

```html
<n-action-activator>
  <n-action topic="elements" command="set-attribute">
    <script type="application/json">
      {
        "selector": "#banner",
        "attribute": "data-status",
        "value": "ready"
      }
    </script>
  </n-action>
  <button type="button">Update Banner</button>
</n-action-activator>
```


### Tokens

When `<n-data>` is enabled, you can use token expressions in `data-*` attributes to resolve dynamic values from any registered data provider when the action runs.

```html
<n-data></n-data>

<n-action-activator>
  <n-action
    topic="navigation"
    command="go-to"
    data-path="{{storage:next-path}}">
  </n-action>
  <button type="button">Next</button>
</n-action-activator>
```



## Properties

| Property               | Attribute | Description                                                     | Type                  | Default     |
| ---------------------- | --------- | --------------------------------------------------------------- | --------------------- | ----------- |
| `command` _(required)_ | `command` | The command to execute.                                         | `string`              | `undefined` |
| `topic` _(required)_   | `topic`   | The topic this action command is targeting.                     | `string`              | `undefined` |
| `when`                 | `when`    | A predicate expression to evaluate prior to sending the action. | `string`, `undefined` | `undefined` |


## Methods

### `getAction() => Promise<EventAction<any> | null>`

Get the underlying action event instance. Used by `<n-action-activator>`.

#### Returns

Type: `Promise<EventAction<any> | null>`



### `sendAction(data?: Record<string, any>) => Promise<void>`

Send this action to the action messaging system.

#### Parameters

| Name   | Type                               | Description                                                            |
| ------ | ---------------------------------- | ---------------------------------------------------------------------- |
| `data` | `Record<string, any>`, `undefined` | Optional key-value data merged into the action payload before sending. |

#### Returns

Type: `Promise<void>`




----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
