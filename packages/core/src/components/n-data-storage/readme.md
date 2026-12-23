# N-DATA-STORAGE

`<n-data-storage>` registers the **Storage Data Provider** inside [`<n-data>`](/components/n-data), backed by persistent browser `localStorage`. Values stored here survive page reloads, closed tabs, and browser restarts — making it ideal for user preferences, saved profiles, onboarding completion flags, and feature settings.

## Key Concepts

- **Persistent & Cross-Tab Sync**: `StorageService` reads and writes `window.localStorage` and listens for the browser's `storage` event, automatically emitting `data-changed` when another tab updates stored keys.
- **Reading Storage Tokens**: Reference stored values anywhere tokens are supported with `{{storage:key}}`, optional fallback defaults (`{{storage:theme?light}}`), or dot/bracket paths into JSON-serialized objects (`{{storage:settings.theme}}`).
- **Writing with Actions**: Persist values declaratively using `<n-action topic="storage" command="set-data" data-...>`, or capture form controls inside `<n-action-activator>`.
- **Namespacing & Aliasing**: Use `name` to expose the provider under a custom token/topic prefix (for example `name="prefs"` -> `{{prefs:theme}}`) and `key-prefix` (for example `key-prefix="myapp:"`) to avoid `localStorage` key collisions.

> See [`<n-data>`](/components/n-data), [`<n-data-session>`](/components/n-data-session), [`<n-data-cookie>`](/components/n-data-cookie), [`<n-view-prompt>`](/components/n-view-prompt), and the [Data guide](/data) for related documentation.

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

<!-- Read persistent storage values with fallback defaults -->
<n-content-template text="Saved theme: {{storage:theme?light}}"></n-content-template>

<!-- Persist values across visits with an action -->
<n-action-activator activate="on-element-event">
  <button type="button">Save Dark Mode</button>
  <n-action
    topic="storage"
    command="set-data"
    data-theme="dark">
  </n-action>
</n-action-activator>
```

Use optional `name` and `key-prefix` attributes to alias the provider or namespace keys in `localStorage`:

```html
<n-data>
  <n-data-storage name="prefs" key-prefix="app:"></n-data-storage>
</n-data>
```


### Nested-json-settings

Store structured settings as a JSON string under a single `localStorage` key and read nested properties anywhere with dot notation (`{{storage:settings.theme?light}}`, `{{storage:settings.density?comfortable}}`).

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>

<n-action-activator activate="on-element-event">
  <button type="button">Apply Compact Dark Preset</button>
  <n-action topic="storage" command="set-data">
    <script type="application/json">
      {
        "settings": "{\"theme\":\"dark\",\"density\":\"compact\",\"notifications\":{\"email\":true}}"
      }
    </script>
  </n-action>
</n-action-activator>

<n-content-template>
  <template>
    <ul>
      <li>Theme: {{storage:settings.theme?light}}</li>
      <li>Density: {{storage:settings.density?comfortable}}</li>
      <li>Email alerts: {{storage:settings.notifications.email?false}}</li>
    </ul>
  </template>
</n-content-template>
```


### One-time-onboarding

Gate a one-time onboarding flow across visits by pairing `<n-view-prompt when="!{{storage:onboarded}}">` with `<n-action topic="storage" command="set-data" data-onboarded="true">`. Once completed, returning visitors go straight to the main view.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>

<n-views>
  <n-view path="/home">
    <n-view-prompt path="/home/welcome" when="!{{storage:onboarded}}">
      <h1>Welcome! Let's get you set up.</h1>
      <p>This one-time tour will not appear again once you finish.</p>

      <n-action-activator activate="on-element-event">
        <button type="button">Complete Onboarding</button>
        <n-action
          topic="storage"
          command="set-data"
          data-onboarded="true">
        </n-action>
        <n-action topic="navigation" command="go-next"></n-action>
      </n-action-activator>
    </n-view-prompt>

    <h2>Dashboard</h2>
    <p>Welcome back!</p>
  </n-view>
</n-views>
```


### User-preferences

Save user profile fields and UI preferences across browser sessions by nesting form controls inside `<n-action-activator>` with `<n-action topic="storage" command="set-data">`, and use `<n-elements>` (`n-value-from`) to prefill inputs with previously saved values.

```html
<n-data>
  <n-data-storage key-prefix="profile:"></n-data-storage>
</n-data>
<n-elements></n-elements>

<n-action-activator activate="on-element-event">
  <label>
    Display Name:
    <input id="displayName" type="text" n-value-from="{{storage:displayName}}" />
  </label>

  <label>
    Theme:
    <select id="theme">
      <option value="light">Light</option>
      <option value="dark">Dark</option>
      <option value="system">System</option>
    </select>
  </label>

  <button type="button">Save Preferences</button>
  <n-action topic="storage" command="set-data"></n-action>
</n-action-activator>

<n-content-template
  text="Saved profile: {{storage:displayName?Guest}} — {{storage:theme?system}} theme">
</n-content-template>
```



## Properties

| Property    | Attribute    | Description                                                      | Type                  | Default     |
| ----------- | ------------ | ---------------------------------------------------------------- | --------------------- | ----------- |
| `keyPrefix` | `key-prefix` | Optional key prefix prepended to keys stored in `localStorage`.  | `string \| undefined` | `undefined` |
| `name`      | `name`       | Provider name to use in NENT data expressions and action topics. | `string`              | `'storage'` |


----------------------------------------------

NENT v0.10.11 - Copyright 2022 [all rights reserved]
