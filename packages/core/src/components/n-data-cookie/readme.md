# N-DATA-COOKIE

`<n-data-cookie>` registers the **Cookie Data Provider** (`{{cookie:key}}`) inside [`<n-data>`](/components/n-data), with a built-in, customizable user consent banner. Cookies are persisted with `SameSite=Strict` and are best suited for small, long-lived preferences or consent flags.

## Key Concepts

- **Consent-First Lifecycle**: On load, `<n-data-cookie>` checks for an existing `consent` cookie. Until the user accepts, the host element remains visible with your banner copy (default slot) and customizable `accept` and `reject` slots (which default to `"Accept"` and `"Reject"`).
  - Clicking the `accept` control calls `registerProvider()`, stores `consent=true`, emits the `didConsent` event (`{ consented: true }`), registers the provider and action listener, and hides the banner.
  - Clicking the `reject` control hides the banner without registering the cookie provider.
  - On return visits where `consent=true` is already set, the banner stays hidden and the provider registers automatically.
- **Skipping the Built-In Banner**: Add `skip-consent` when cookies are strictly necessary or when consent is managed externally — the banner stays hidden and the provider registers immediately. You can also call `registerProvider()` programmatically after an external consent dialog completes.
- **Reading & Writing Cookies**: Read values anywhere with `{{cookie:key}}` (or with fallback defaults like `{{cookie:theme?light}}`). Write one or more cookie key-value pairs declaratively using `<n-action topic="cookie" command="set-data" data-...>` (or match your custom `name` attribute if renamed).

> See [`<n-data>`](/components/n-data), [`<n-data-storage>`](/components/n-data-storage), [`<n-content-show>`](/components/n-content-show), and the [Data guide](/data) for related documentation.

<!-- Auto Generated Below -->


## Overview

This element enables the **Cookie Data Provider** after requesting
consent from the user. The consent message and accept/reject controls
are customizable via slots.

## Usage

### Basic

Add `<n-data-cookie>` inside `<n-data>` to display a customizable cookie consent banner using the default, `accept`, and `reject` slots. Once the user accepts, `{{cookie:...}}` tokens and `<n-action topic="cookie" command="set-data">` become active.

```html
<n-data>
  <n-data-cookie>
    <p>We use cookies to remember your display preferences.</p>
    <button slot="accept" type="button">Accept Cookies</button>
    <button slot="reject" type="button">Decline</button>
  </n-data-cookie>
</n-data>

<!-- Read cookie values with a fallback default -->
<n-content-template text="Preferred theme: {{cookie:theme?light}}"></n-content-template>

<!-- Save cookie preferences via action -->
<n-action-activator activate="on-element-event">
  <button type="button">Use Dark Theme</button>
  <n-action
    topic="cookie"
    command="set-data"
    data-theme="dark">
  </n-action>
</n-action-activator>
```


### Conditional-rendering

Combine `<n-data-cookie>` with `<n-content-show>` to reveal personalized widgets or preference controls only after the user has consented (`{{cookie:consent}} == true`), or to branch UI based on saved cookie values.

```html
<n-data>
  <n-data-cookie>
    <p>Allow preference cookies to save your region and currency?</p>
    <button slot="accept" type="button">Allow</button>
    <button slot="reject" type="button">No Thanks</button>
  </n-data-cookie>
</n-data>

<n-content-show when="{{cookie:consent}} == true">
  <p>Cookies enabled! Current currency: <n-content-template text="{{cookie:currency?USD}}"></n-content-template></p>
  <n-action-activator activate="on-element-event">
    <button type="button">Switch to EUR</button>
    <n-action
      topic="cookie"
      command="set-data"
      data-currency="EUR">
    </n-action>
  </n-action-activator>
</n-content-show>

<n-content-show when="{{cookie:currency}} == 'EUR'">
  <p>Prices are displayed in Euros (&euro;).</p>
</n-content-show>
```


### Consent-event-and-api

Listen for the `didConsent` event to initialize third-party scripts once cookies are accepted, or call `registerProvider()` programmatically when integrating with an external consent management platform (CMP).

```html
<n-data>
  <n-data-cookie id="cookie-provider">
    <p>Accept cookies to enable personalized recommendations.</p>
    <button slot="accept" type="button">Accept</button>
    <button slot="reject" type="button">Reject</button>
  </n-data-cookie>
</n-data>

<button id="external-consent-btn" type="button">
  Approve from External Consent Modal
</button>

<script>
  const cookieEl = document.getElementById('cookie-provider');

  cookieEl.addEventListener('didConsent', event => {
    if (event.detail.consented) {
      console.log('Cookie provider registered and consent recorded.');
    }
  });

  // Programmatically register the provider from an external CMP callback
  document
    .getElementById('external-consent-btn')
    .addEventListener('click', () => {
      cookieEl.registerProvider();
    });
</script>
```


### Skip-consent

Use `skip-consent` when cookies are strictly necessary or consent has already been gathered elsewhere, and optionally set `name` to register the provider under a custom expression namespace and action topic.

```html
<n-data>
  <n-data-cookie name="prefs" skip-consent></n-data-cookie>
</n-data>

<n-content-template text="Language: {{prefs:locale?en-US}}"></n-content-template>

<n-action-activator activate="on-element-event">
  <button type="button">Switch to French</button>
  <n-action
    topic="prefs"
    command="set-data"
    data-locale="fr-FR">
  </n-action>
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

NENT v0.10.11 - Copyright 2022 [all rights reserved]
