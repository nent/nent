# N-DATA-SESSION

`<n-data-session>` registers the **Session Data Provider** inside [`<n-data>`](/components/n-data), backed by browser `sessionStorage`. Data stored here lives for the duration of the current browser tab or window — ideal for multi-step wizards, temporary form state, filters, and per-session user context.

## Key Concepts

- **Reading Session Tokens**: Access any `sessionStorage` key anywhere tokens are supported using `{{session:key}}`, optional fallback defaults (`{{session:step?1}}`), or dot/bracket paths into JSON-serialized values (`{{session:user.name}}`, `{{session:cart[0].sku}}`).
- **Writing with Actions**: Update one or more keys declaratively with `<n-action topic="session" command="set-data" data-...>`, or capture live values from `<input>`, `<select>`, and `<textarea>` elements nested inside `<n-action-activator>`. Any changed key emits a `data-changed` event so dependent templates, predicates, and reactive attributes re-render automatically.
- **Custom Provider Names & Key Prefixes**: Add `name` to register under an alternate expression namespace and action topic (for example `name="checkout"` -> `{{checkout:step}}`), and `key-prefix` (for example `key-prefix="app:"`) to isolate keys inside `sessionStorage`.

> See [`<n-data>`](/components/n-data), [`<n-data-storage>`](/components/n-data-storage), [`<n-action>`](/components/n-action), [`<n-content-show>`](/components/n-content-show), and the [Data guide](/data) for related documentation.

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
<n-content-template text="Hello, {{session:name?Visitor}}!"></n-content-template>

<!-- Write session values with an action -->
<n-action-activator activate="on-element-event">
  <button type="button">Set Name</button>
  <n-action
    topic="session"
    command="set-data"
    data-name="Alex">
  </n-action>
</n-action-activator>
```

Use optional `name` and `key-prefix` attributes to alias the provider or namespace keys in `sessionStorage`:

```html
<n-data>
  <n-data-session name="wizard" key-prefix="app:"></n-data-session>
</n-data>
```


### Conditional-ui

Drive conditional UI with `<n-content-show>` and conditional workflow steps with `<n-view-prompt when="...">` from tab-scoped session data — such as requiring an access step or role selection once per browsing session.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<n-views>
  <n-view path="/workspace">
    <!-- Prompt automatically runs when session:team is not yet set -->
    <n-view-prompt path="/workspace/select-team" when="!{{session:team}}">
      <h2>Choose Your Workspace Team</h2>
      <n-action-activator activate="on-element-event">
        <button type="button">Engineering</button>
        <n-action topic="session" command="set-data" data-team="engineering"></n-action>
        <n-action topic="navigation" command="go-next"></n-action>
      </n-action-activator>
    </n-view-prompt>

    <n-content-show when="{{session:team}} == 'engineering'">
      <p>Showing Engineering sprints and release notes.</p>
    </n-content-show>
  </n-view>
</n-views>
```


### Form-capture

Nest standard form inputs (`<input>`, `<select>`, `<textarea>`) inside `<n-action-activator>` alongside `<n-action topic="session" command="set-data">` to validate and save user input directly to `sessionStorage` using each control's `id` or `name` attribute.

```html live
<n-data>
  <n-data-session></n-data-session>
</n-data>

<n-action-activator activate="on-element-event" target-element="#demoSaveProfileBtn" target-event="click">
  <n-action topic="session" command="set-data">
    <div class="d-flex flex-wrap align-items-end gap-2 mb-2">
      <div>
        <label for="demoDisplayName" class="form-label mb-1">Display Name</label>
        <input id="demoDisplayName" type="text" class="form-control form-control-sm" required placeholder="Enter your name" />
      </div>
      <div>
        <label for="demoRole" class="form-label mb-1">Role</label>
        <select id="demoRole" class="form-select form-select-sm">
          <option value="developer">Developer</option>
          <option value="designer">Designer</option>
          <option value="manager">Manager</option>
        </select>
      </div>
      <button id="demoSaveProfileBtn" type="button" class="btn btn-sm btn-primary">Save Session Profile</button>
    </div>
  </n-action>
</n-action-activator>

<p class="mb-0">
  <n-content-template
    text="Signed in as {{session:demoDisplayName?Anonymous}} ({{session:demoRole?guest}})">
  </n-content-template>
</p>
```


### Nested-json-data

When a JSON string is stored in `sessionStorage`, NENT's token resolver automatically parses it so you can read nested object properties and array items with dot and bracket notation (`{{session:user.name}}`, `{{session:user.roles[0]}}`).

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<n-action-activator activate="on-element-event">
  <button type="button">Load Demo User into Session</button>
  <n-action topic="session" command="set-data">
    <script type="application/json">
      {
        "user": "{\"name\":\"Jordan\",\"plan\":\"pro\",\"roles\":[\"editor\",\"reviewer\"]}"
      }
    </script>
  </n-action>
</n-action-activator>

<n-content-template>
  <template>
    <p>User: <strong>{{session:user.name?Guest}}</strong></p>
    <p>Plan: {{session:user.plan?free}}</p>
    <p>Primary Role: {{session:user.roles[0]?viewer}}</p>
  </template>
</n-content-template>
```



## Properties

| Property    | Attribute    | Description                                                       | Type                  | Default     |
| ----------- | ------------ | ----------------------------------------------------------------- | --------------------- | ----------- |
| `keyPrefix` | `key-prefix` | Optional key prefix prepended to keys stored in `sessionStorage`. | `string \| undefined` | `undefined` |
| `name`      | `name`       | Provider name to use in NENT data expressions and action topics.  | `string`              | `'session'` |


----------------------------------------------

NENT v0.10.11 - Copyright 2022 [all rights reserved]
