# N-ACTION-ACTIVATOR

This element defines how and when a group of Actions, defined with the [`n-action`](/components/n-action) element, are submitted through the [actions system](/actions).

This element should only ever contain child [`n-action`](/components/n-action) tags. The attributes defines how and when the child-actions are submitted through the [actions system](/actions).

```html
<n-action-activator
  activate='<activation-strategy>'
  ...
  supporting
  attributes
  ...
>
  <n-action ...></n-action>
  <n-action ...></n-action>
  <n-action ...></n-action>
</n-action-activator>
```

## Activation Strategies

The **activate** attribute defines the strategy for activating all child actions in the order they appear.

### `on-element-event`

The default strategy is `on-element-event` which can be used anywhere. The child-actions will fire when the target element raises the target event.

### `on-enter`

Activation occurs when the parent route is activated and the contents are displayed.

### `on-exit`

Activation occurs when the parent route is de-activated and the next route is displayed.

### `on-render`

Activation occurs when the parent element is displayed.

### `at-time`

Activation occurs when the parent route has been activated for the given time within the **time** attribute.

### `at-time-end`

Activation occurs when the presentation ends.

<!-- Auto Generated Below -->


## Overview

This element defines how or when a group of actions are
activated. The actions to activate must be included inside
this element's tags.

## Usage

### On-element-event

The default activation strategy is `on-element-event` and the default `target-event` is `click,keydown`. If no `target-element` selector is provided, `<n-action-activator>` attaches listeners to child `a`, `button`, and `input[type=button]` elements.

```html
<n-action-activator target-event="click">
  <n-action
    topic="data"
    command="set-data"
    data-provider="storage"
    data-visited="true">
  </n-action>
  <n-action
    topic="navigation"
    command="go-to"
    data-path="/next-step">
  </n-action>
  <button type="button">Continue</button>
</n-action-activator>
```

> ℹ️ Note: Any child `<input>`, `<select>`, or `<textarea>` values inside `<n-action-activator>` are validated and appended to the payload of every action it fires.


### On-enter

Activation occurs when the parent route becomes active and its view is displayed.

```html
<n-view-prompt path="/welcome" page-title="Welcome">
  <n-action-activator activate="on-enter">
    <n-action
      topic="data"
      command="set-data"
      data-provider="session"
      data-welcome-seen="true">
    </n-action>
  </n-action-activator>
  <h1>Welcome</h1>
</n-view-prompt>
```

> ℹ️ Note: The `on-enter` activation strategy only works when this element is a child of [`<n-view>`](/components/n-view) or [`<n-view-prompt>`](/components/n-view-prompt).


### On-exit

Activation occurs when the parent route is deactivated as the user navigates to another route.

```html
<n-view-prompt path="/step-1" page-title="Step 1">
  <n-action-activator activate="on-exit">
    <n-action
      topic="data"
      command="set-data"
      data-provider="session"
      data-step-1-complete="true">
    </n-action>
  </n-action-activator>
  <h1>Step 1</h1>
</n-view-prompt>
```

> ℹ️ Note: The `on-exit` activation strategy only works when this element is a child of [`<n-view>`](/components/n-view) or [`<n-view-prompt>`](/components/n-view-prompt).


### On-render

The `on-render` activation strategy fires as soon as the `<n-action-activator>` component finishes loading. This is useful for initialization actions, analytics events, or remote template fragments.

```html
<n-action-activator activate="on-render" once>
  <n-action
    topic="data"
    command="set-data"
    data-provider="session"
    data-loaded="true">
  </n-action>
</n-action-activator>
```


### Presentation-at-time

Activation occurs when the parent presentation reaches the elapsed time (in seconds) specified by the `time` attribute.

```html
<n-elements></n-elements>

<n-presentation>
  <n-presentation-timer duration="5"></n-presentation-timer>
  <div id="callout">Watch this callout animate at 3 seconds.</div>
  <n-action-activator activate="at-time" time="3">
    <n-action
      topic="elements"
      command="add-classes"
      data-selector="#callout"
      data-classes="highlight">
    </n-action>
  </n-action-activator>
</n-presentation>
```

> ℹ️ Note: The `at-time` activation strategy only works when this element is a child of [`<n-presentation>`](/components/n-presentation).


### Presentation-at-time-end

Activation occurs when the parent presentation timer or video finishes playback.

```html
<n-presentation>
  <n-video ready-event="canplay">
    <video controls>
      <source src="/media/intro.mp4" type="video/mp4" />
    </video>
  </n-video>
  <n-action-activator activate="at-time-end">
    <n-action
      topic="navigation"
      command="go-next">
    </n-action>
  </n-action-activator>
</n-presentation>
```

> ℹ️ Note: The `at-time-end` activation strategy only works when this element is a child of [`<n-presentation>`](/components/n-presentation).



## Properties

| Property        | Attribute        | Description                                                                                                                                                                                                                                                                                                                   | Type                                                                                         | Default              |
| --------------- | ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------- |
| `activate`      | `activate`       | The activation strategy to use for the contained actions.                                                                                                                                                                                                                                                                     | `"at-time"`, `"at-time-end"`, `"on-element-event"`, `"on-enter"`, `"on-exit"`, `"on-render"` | `'on-element-event'` |
| `debug`         | `debug`          | Turn on debug statements for load, update, and activation events.                                                                                                                                                                                                                                                             | `boolean`                                                                                    | `false`              |
| `once`          | `once`           | Limit activation to once. Helpful when an action has side effects if executed multiple times.  Note: the activation state is stored in memory and does not persist across page refreshes.                                                                                                                                     | `boolean`                                                                                    | `false`              |
| `targetElement` | `target-element` | The element or elements to watch for events when using the `on-element-event` activation strategy. Uses `document.querySelectorAll` to find elements matching this CSS selector.  If left blank, this element looks for child elements matching: `'a,button,input[type=button]'`  For use with `activate="on-element-event"`. | `string`, `undefined`                                                                        | `undefined`          |
| `targetEvent`   | `target-event`   | The comma-separated list of DOM event names to listen for on the target element(s).                                                                                                                                                                                                                                           | `string`                                                                                     | `'click,keydown'`    |
| `time`          | `time`           | The time, in seconds, at which the contained actions should be submitted.  For use with `activate="at-time"` only.                                                                                                                                                                                                            | `number`, `undefined`                                                                        | `undefined`          |


## Methods

### `activateActions(once?: boolean) => Promise<void>`

Manually activate all actions within this activator.

#### Parameters

| Name   | Type      | Description                                                                       |
| ------ | --------- | --------------------------------------------------------------------------------- |
| `once` | `boolean` | When `true`, prevents re-activating if this activator has already been triggered. |

#### Returns

Type: `Promise<void>`




## Slots

| Slot | Description                                                                                                                                                               |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|      | Action elements (such as `<n-action>`), optional trigger elements (such as `<button>` or `<a>`), and optional form inputs whose values are appended to activated actions. |


----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
