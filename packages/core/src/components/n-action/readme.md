# N-ACTION

The `<n-action>` element declares an action event (`topic`, `command`, and payload data) to dispatch through NENT's [Actions](/actions) messaging bus. On its own, `<n-action>` does not fire automatically—wrap it in an [`<n-action-activator>`](/components/n-action-activator) to trigger it declaratively on clicks, route lifecycle events, render, or presentation timers, or invoke its `sendAction()` method directly from JavaScript.

## Payload & Conditional Evaluation

When activated, `<n-action>` builds its payload by merging data from up to three sources in order:

1. **`data-*` attributes** on `<n-action>` (HTML `kebab-case` names such as `data-class-name` are automatically converted to `camelCase` keys like `className`).
2. **A child `<script type="application/json">` element** for typed values (booleans, numbers, arrays, or nested objects).
3. **Child `<input>`, `<select>`, and `<textarea>` elements**, keyed by `id` or `name`. Native constraint validation (`checkValidity()` / `reportValidity()`) runs first, aborting the action if any input is invalid.

When [`<n-data>`](/components/n-data) is enabled, `<n-action>` also evaluates its optional `when` predicate before firing and resolves `{{provider:key}}` tokens inside string payload values.

## Built-in NENT Topics

| Topic | Enabled By | Common Commands |
| --- | --- | --- |
| `app` | [`<n-app>`](/components/n-app) | `set-dark-mode`, `log`, `warn`, `dir`, `register-provider` |
| `navigation` | [`<n-views>`](/components/n-views) | `go-to`, `go-next`, `go-back`, `go-to-parent`, `scroll-to` |
| `elements` | [`<n-elements>`](/components/n-elements) | `toggle-class`, `add-classes`, `remove-classes`, `set-attribute`, `remove-attribute`, `call-method` |
| `data` | [`<n-data>`](/components/n-data) | `set-data`, `register-provider` |
| `storage` | [`<n-data-storage>`](/components/n-data-storage) | `set-data` |
| `session` | [`<n-data-session>`](/components/n-data-session) | `set-data` |
| `cookie` | [`<n-data-cookie>`](/components/n-data-cookie) | `set-data` |
| `analytics` | [`<n-app-analytics>`](/components/n-app-analytics) | `send-event`, `send-page-view`, `send-view-time` |
| `audio` | [`<n-audio>`](/components/n-audio) | `play`, `queue`, `load`, `start`, `pause`, `resume`, `mute`, `volume`, `seek`, `stop` |
| `video` | [`<n-video>`](/components/n-video) | `play`, `pause`, `resume`, `mute`, `set-auto-play` |

**Related:** [`<n-action-activator>`](/components/n-action-activator) · [Actions Guide](/actions) · [`<n-data>`](/components/n-data) · [`<n-elements>`](/components/n-elements)

<!-- Auto Generated Below -->


## Overview

This element declares an action event to fire through the actions messaging system.
It is typically placed as a child of an `<n-action-activator>` element.

## Usage

### Basic

Specify action arguments using `data-*` attributes on `<n-action>` inside an `<n-action-activator>`. Any `kebab-case` attribute name (for example, `data-class-name="open"`) is automatically converted to `camelCase` (`className`) in the dispatched payload.

```html
<n-action-activator target-event="click">
  <n-action
    topic="navigation"
    command="go-to"
    data-path="/getting-started"
  ></n-action>
  <button type="button">Get Started</button>
</n-action-activator>
```


### Conditional

Add a `when` predicate expression to guard an action so it only dispatches when the condition evaluates to truthy. Conditional evaluation requires `<n-data>` (and any referenced provider such as `<n-data-storage>`) to be present on the page.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>

<n-action-activator target-event="click">
  <n-action
    topic="navigation"
    command="go-to"
    when="{{storage:onboarding-complete}} == 'true'"
    data-path="/dashboard"
  ></n-action>
  <n-action
    topic="navigation"
    command="go-to"
    when="{{storage:onboarding-complete}} != 'true'"
    data-path="/onboarding"
  ></n-action>
  <button type="button">Continue</button>
</n-action-activator>
```


### Input data

Supply action parameters from child `<input>`, `<select>`, or `<textarea>` elements inside `<n-action>`. Each control's `id` (or `name`) becomes a key in the payload, and native HTML5 validation (`required`, `type="email"`, `minlength`, etc.) runs automatically before the action dispatches.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>

<n-action-activator target-event="click">
  <n-action topic="storage" command="set-data">
    <label for="displayName">Display Name</label>
    <input id="displayName" name="displayName" type="text" required />

    <label for="role">Role</label>
    <select id="role" name="role">
      <option value="developer">Developer</option>
      <option value="designer">Designer</option>
    </select>
  </n-action>
  <button type="button">Save Profile</button>
</n-action-activator>
```


### Programmatic

Call `sendAction(data)` directly on an `<n-action>` element when you need to trigger a declarative action from custom JavaScript logic (such as after an async API call or from a third-party widget). Any object passed to `sendAction()` is merged into the action's payload before dispatch.

```html
<n-app>
  <n-app-analytics id="analytics"></n-app-analytics>

  <n-action
    id="track-purchase"
    topic="analytics"
    command="send-event"
    data-name="purchase_complete"
    data-currency="USD"
  ></n-action>

  <button id="checkout-btn" type="button">Complete Order</button>
</n-app>

<script>
  const trackAction = document.getElementById('track-purchase')

  document.getElementById('checkout-btn').addEventListener('click', async () => {
    // Inspect the resolved action payload before sending (optional)
    const preview = await trackAction.getAction()
    console.log('Sending action:', preview)

    // Merge runtime values into the declarative action and dispatch it
    await trackAction.sendAction({
      orderId: 'ORD-9042',
      total: 49.0,
    })
  })
</script>
```


### Script data

Use a child `<script type="application/json">` element when an action requires typed values (booleans, numbers, arrays) or nested JSON payloads that cannot be expressed cleanly with string `data-*` attributes.

```html
<n-app>
  <n-app-theme></n-app-theme>
  <n-elements></n-elements>

  <n-action-activator target-event="click">
    <!-- Boolean payload: sets darkMode to false rather than the string "false" -->
    <n-action topic="app" command="set-dark-mode">
      <script type="application/json">
        {
          "value": false
        }
      </script>
    </n-action>
    <n-action topic="elements" command="set-attribute">
      <script type="application/json">
        {
          "selector": "#banner",
          "attribute": "data-theme-mode",
          "value": "light"
        }
      </script>
    </n-action>
    <button type="button">Switch to Light Mode</button>
  </n-action-activator>
</n-app>
```


### Tokens

With `<n-data>` enabled, embed `{{provider:key}}` tokens inside `data-*` attributes (or child input values) to resolve dynamic values from storage, session, cookie, or route providers right before the action fires.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>

<n-action-activator target-event="click">
  <n-action
    topic="navigation"
    command="go-to"
    data-path="/projects/{{storage:last-project}}"
  ></n-action>
  <button type="button">Resume Last Project</button>
</n-action-activator>
```



## Properties

| Property               | Attribute | Description                                                     | Type                  | Default     |
| ---------------------- | --------- | --------------------------------------------------------------- | --------------------- | ----------- |
| `command` _(required)_ | `command` | The command to execute.                                         | `string`              | `undefined` |
| `topic` _(required)_   | `topic`   | The topic this action command is targeting.                     | `string`              | `undefined` |
| `when`                 | `when`    | A predicate expression to evaluate prior to sending the action. | `string \| undefined` | `undefined` |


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
| `data` | `Record<string, any> \| undefined` | Optional key-value data merged into the action payload before sending. |

#### Returns

Type: `Promise<void>`




----------------------------------------------

NENT v0.10.11 - Copyright 2022 [all rights reserved]
