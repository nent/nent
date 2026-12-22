# N-PRESENTATION-ACTION

For use in the `n-presentation` element only. Action activation occurs when the `n-presentation` element reaches a certain time.

> ℹ️ Note: This element combines the `n-action-activator` and `n-action` for convenience. It uses the activation strategy `at-time`.

<!-- Auto Generated Below -->


## Overview

This specialized action includes a `time` attribute, allowing it to be
activated directly within an `<n-presentation>` element without needing
an `<n-action-activator>` wrapper.

## Usage

### Basic

Place `<n-presentation-action>` directly inside `<n-presentation>` to fire an action at a given timestamp in seconds (`time="2"`) or when the presentation finishes (`time="end"`).

```html
<n-elements></n-elements>

<n-presentation>
  <n-video ready-event="canplay">
    <video controls>
      <source src="/media/intro.mp4" type="video/mp4" />
    </video>
  </n-video>
  <div id="animation">Highlight</div>
  <n-presentation-action
    time="2"
    topic="elements"
    command="add-classes"
    data-selector="#animation"
    data-classes="fadeIn">
  </n-presentation-action>
  <n-presentation-action
    time="end"
    topic="navigation"
    command="go-next">
  </n-presentation-action>
</n-presentation>
```



## Properties

| Property               | Attribute | Description                                                                                                            | Type                           | Default     |
| ---------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------ | ----------- |
| `command` _(required)_ | `command` | The command to execute.                                                                                                | `string`                       | `undefined` |
| `time`                 | `time`    | The elapsed time in seconds at which this action should execute, or `'end'` to execute when the presentation finishes. | `"end"`, `number`, `undefined` | `undefined` |
| `topic` _(required)_   | `topic`   | The topic this action command is targeting.                                                                            | `string`                       | `undefined` |
| `when`                 | `when`    | A predicate expression to evaluate prior to sending the action.                                                        | `string`, `undefined`          | `undefined` |


## Methods

### `getAction() => Promise<EventAction<any> | null>`

Get the underlying action event instance.

#### Returns

Type: `Promise<EventAction<any> | null>`



### `sendAction(data?: Record<string, any>) => Promise<void>`

Send this action to the action messaging system (executes at most once).

#### Parameters

| Name   | Type                               | Description                                                            |
| ------ | ---------------------------------- | ---------------------------------------------------------------------- |
| `data` | `Record<string, any>`, `undefined` | Optional key-value data merged into the action payload before sending. |

#### Returns

Type: `Promise<void>`




----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
