# N-DATA-COOKIE

This element enables the **Cookie Data Provider**, after requesting consent from the user. The consent message and the accept/reject button are customizable.

## Cookie Data Provider

This store is long-lived from the same browser, but for very small data items. This provider enables you to use cookie data in your HTML.

Provider Key: '**cookie**'

`{{cookie:(key)}}`

When included on the page, this element automatically shows a banner to collect consent from the user. You MUST supply clickable elements and decorate them with **n-accept** and **n-reject** attributes, respecting the user's decision.

The element listens for their click events and acts accordingly.

```html
<n-data-cookie>
  <p>Cookies help us track your every move.</p>
  <button n-accept>Accept</button>
  <button n-reject>Decline</button>
</n-data-cookie>
```

> ℹ️ Note: The HTML inside the element is shown directly on the banner. Use it to display your terms, privacy policy and explanation for using the cookie.

Alternatively, you can skip this by including the 'skip-consent' attribute.

```html
<n-data--cookie skip-consent></n-data--cookie>
```

<!-- Auto Generated Below -->


## Overview

This element enables the **Cookie Data Provider** after requesting
consent from the user. The consent message and accept/reject controls
are customizable via slots.

## Usage

### Basic

Add `<n-data-cookie>` inside `<n-data>` to display a customizable cookie consent banner and register the `cookie` data provider once the user accepts. Use `skip-consent` if consent is managed externally.

```html
<n-data>
  <n-data-cookie>
    <p>We use cookies to remember your preferences.</p>
    <button slot="accept" type="button">Accept Cookies</button>
    <button slot="reject" type="button">Decline</button>
  </n-data-cookie>
</n-data>

<!-- Read cookie values with data tokens -->
<n-content-template text="Preferred theme: {{cookie:theme}}"></n-content-template>

<!-- Write cookie values with an action -->
<n-action-activator activate="on-element-event">
  <button type="button">Use Dark Theme</button>
  <n-action
    topic="cookie"
    command="set-data"
    data-theme="dark"
  ></n-action>
</n-action-activator>
```



## Properties

| Property      | Attribute      | Description                                                                                                       | Type      | Default    |
| ------------- | -------------- | ----------------------------------------------------------------------------------------------------------------- | --------- | ---------- |
| `name`        | `name`         | Provider name to use in NENT data expressions and action topics.                                                  | `string`  | `'cookie'` |
| `skipConsent` | `skip-consent` | When `skip-consent` is true, the consent banner is hidden and the cookie data provider is registered immediately. | `boolean` | `false`    |


## Events

| Event        | Description                                             | Type                                   |
| ------------ | ------------------------------------------------------- | -------------------------------------- |
| `didConsent` | This event is raised when the user consents to cookies. | `CustomEvent<{ consented: boolean; }>` |


## Methods

### `registerProvider() => Promise<void>`

Immediately register the cookie data provider and record consent.

#### Returns

Type: `Promise<void>`




## Slots

| Slot       | Description                                                                  |
| ---------- | ---------------------------------------------------------------------------- |
|            | Consent banner message displayed before the user accepts or rejects cookies. |
| `"accept"` | Custom content for the accept control (defaults to "Accept").                |
| `"reject"` | Custom content for the reject control (defaults to "Reject").                |


----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
