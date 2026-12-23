# N-ACTION-ACTIVATOR

The `<n-action-activator>` element connects a trigger (a DOM event, route lifecycle, initial render, or presentation timestamp) to one or more child action elements such as [`<n-action>`](/components/n-action) and dispatches them through NENT's [Actions](/actions) bus. It renders with `display: contents`, so wrapping buttons or inputs does not disturb surrounding CSS flex or grid layouts.

## Activation Strategies

Set the `activate` attribute to choose when child actions fire:

| Strategy | When It Fires | Required Parent |
| --- | --- | --- |
| `on-element-event` *(default)* | When matched target element(s) emit `target-event` | Any |
| `on-render` | Immediately after `<n-action-activator>` finishes loading | Any |
| `on-enter` | When the parent route becomes active | [`<n-view>`](/components/n-view) or [`<n-view-prompt>`](/components/n-view-prompt) |
| `on-exit` | When the parent route deactivates during navigation | [`<n-view>`](/components/n-view) or [`<n-view-prompt>`](/components/n-view-prompt) |
| `at-time` | When presentation playback reaches `time` (seconds) | [`<n-presentation>`](/components/n-presentation) |
| `at-time-end` | When the presentation timer or video ends | [`<n-presentation>`](/components/n-presentation) |

## Key Patterns & Best Practices

- **Explicit `target-event="click"` for Buttons & Toggles**: By default, `target-event` is `'click,keydown'`. For buttons, links, or UI toggles (like modals and drawers), explicitly set `target-event="click"` so pressing keys like `Tab` or `Shift` does not fire the action—native `<button>` and `<a>` elements already emit `click` on `Enter`/`Space`.
- **Inline vs. Decoupled Triggers (`target-element`)**: Omit `target-element` to automatically bind child `a`, `button`, and `input[type=button]` elements inside `<n-action-activator>`. Supply a CSS selector in `target-element` (for example, `target-element="#menu-toggle"`) to listen to any element(s) in the document without wrapping them.
- **Chaining Multiple Actions & Shared Inputs**: Place multiple `<n-action>` children inside a single `<n-action-activator>` to coordinate multi-step flows (such as toggling a drawer and its backdrop together, or saving data before navigating). Any child `<input>`, `<select>`, or `<textarea>` inside `<n-action-activator>` is validated via HTML5 constraint validation and merged into every child action's payload.
- **One-Time Execution (`once`)**: Add `once` to ensure actions only fire a single time per page load (tracked in memory), which is especially useful with `activate="on-render"` or one-time tracking events.

**Related:** [`<n-action>`](/components/n-action) · [`<n-elements>`](/components/n-elements) · [`<n-view>`](/components/n-view) · [`<n-presentation>`](/components/n-presentation) · [Actions Guide](/actions)

<!-- Auto Generated Below -->


## Overview

This element defines how or when a group of actions are
activated. The actions to activate must be included inside
this element's tags.

## Usage

### On-element-event

The default activation strategy is `on-element-event`. When `target-element` is omitted, `<n-action-activator>` attaches listeners to child `a`, `button`, and `input[type=button]` elements. Explicitly set `target-event="click"` on buttons so keys like `Tab` do not trigger the default `click,keydown` listener.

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


### Ui-drawer-toggle

Build a pure-HTML slide-over navigation drawer without writing any JavaScript by pairing `<n-elements>` with decoupled `<n-action-activator target-element="..." target-event="click">` elements that chain multiple `<n-action topic="elements">` commands to toggle or close both the drawer and its backdrop simultaneously.

```html
<style>
  .drawer-backdrop {
    position: fixed;
    inset: 0;
    background: rgb(15 23 42 / 0.45);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.2s ease;
  }

  .drawer-backdrop.open {
    opacity: 1;
    pointer-events: auto;
  }

  .drawer-panel {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    width: 280px;
    padding: 1.25rem;
    background: #ffffff;
    transform: translateX(-100%);
    transition: transform 0.25s ease;
  }

  .drawer-panel.open {
    transform: translateX(0);
  }
</style>

<n-app>
  <n-elements></n-elements>

  <header>
    <button
      id="menu-toggle"
      type="button"
      aria-controls="site-drawer"
      aria-label="Toggle navigation menu"
    >
      Menu
    </button>
  </header>

  <!-- Toggle drawer and backdrop from the header button -->
  <n-action-activator target-element="#menu-toggle" target-event="click">
    <n-action
      topic="elements"
      command="toggle-class"
      data-selector="#site-drawer"
      data-class-name="open"
    ></n-action>
    <n-action
      topic="elements"
      command="toggle-class"
      data-selector="#drawer-backdrop"
      data-class-name="open"
    ></n-action>
  </n-action-activator>

  <!-- Clicking the backdrop or close button dismisses both elements -->
  <div id="drawer-backdrop" class="drawer-backdrop" aria-hidden="true"></div>
  <n-action-activator
    target-element="#drawer-backdrop, #menu-close"
    target-event="click"
  >
    <n-action
      topic="elements"
      command="remove-classes"
      data-selector="#site-drawer"
      data-classes="open"
    ></n-action>
    <n-action
      topic="elements"
      command="remove-classes"
      data-selector="#drawer-backdrop"
      data-classes="open"
    ></n-action>
  </n-action-activator>

  <aside id="site-drawer" class="drawer-panel" aria-label="Site navigation">
    <button id="menu-close" type="button" aria-label="Close menu">Close</button>
    <nav>
      <a href="/">Home</a>
      <a href="/guides">Guides</a>
      <a href="/components">Components</a>
    </nav>
  </aside>
</n-app>
```



## Properties

| Property        | Attribute        | Description                                                                                                                                                                                                                                                                                                                   | Type                                                                                         | Default              |
| --------------- | ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------- |
| `activate`      | `activate`       | The activation strategy to use for the contained actions.                                                                                                                                                                                                                                                                     | `"at-time" \| "at-time-end" \| "on-element-event" \| "on-enter" \| "on-exit" \| "on-render"` | `'on-element-event'` |
| `debug`         | `debug`          | Turn on debug statements for load, update, and activation events.                                                                                                                                                                                                                                                             | `boolean`                                                                                    | `false`              |
| `once`          | `once`           | Limit activation to once. Helpful when an action has side effects if executed multiple times.  Note: the activation state is stored in memory and does not persist across page refreshes.                                                                                                                                     | `boolean`                                                                                    | `false`              |
| `targetElement` | `target-element` | The element or elements to watch for events when using the `on-element-event` activation strategy. Uses `document.querySelectorAll` to find elements matching this CSS selector.  If left blank, this element looks for child elements matching: `'a,button,input[type=button]'`  For use with `activate="on-element-event"`. | `string \| undefined`                                                                        | `undefined`          |
| `targetEvent`   | `target-event`   | The comma-separated list of DOM event names to listen for on the target element(s).                                                                                                                                                                                                                                           | `string`                                                                                     | `'click,keydown'`    |
| `time`          | `time`           | The time, in seconds, at which the contained actions should be submitted.  For use with `activate="at-time"` only.                                                                                                                                                                                                            | `number \| undefined`                                                                        | `undefined`          |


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

NENT v0.10.11 - Copyright 2022 [all rights reserved]
