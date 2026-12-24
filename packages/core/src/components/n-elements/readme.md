# N-ELEMENTS

`<n-elements>` activates NENT's declarative DOM manipulation, reactive HTML attributes, and `elements` data provider. Place a single `<n-elements></n-elements>` tag on the page to control classes, attributes, visibility, form values, and timed presentation cues directly in HTML — without writing imperative DOM scripts.

## Key Capabilities

### 1. Declarative DOM Actions (`topic="elements"`)
Dispatch commands to any element matching a CSS selector using [`<n-action topic="elements">`](/components/n-action):
- `toggle-class` (`data-selector`, `data-class-name`) — toggles a single CSS class on or off.
- `add-classes` / `remove-classes` (`data-selector`, `data-classes`) — adds or removes one or more space-separated CSS classes.
- `set-attribute` (`data-selector`, `data-attribute`, `data-value`) — sets an attribute (defaults to `""` when `data-value` is omitted).
- `remove-attribute` (`data-selector`, `data-attribute`) — removes an attribute.
- `call-method` (`data-selector`, `data-method`, optional `data-data` or any other `data-*` arguments, passed as one object) — invokes a method on a matching element.

### 2. Reactive Data Attributes (with `<n-data>`)
When [`<n-data>`](/components/n-data) is also present, `<n-elements>` automatically re-evaluates these attributes on `document.body` whenever data changes:
- `n-show-when="predicate"` — shows the element (removes `hidden`) when the predicate evaluates to `true`, and hides it when `false`. Add `hidden` initially to avoid a flash before evaluation.
- `n-hide-when="predicate"` — hides the element (sets `hidden`) when the predicate evaluates to `true`, and shows it when `false`.
- `n-class="className"` with `n-class-when="predicate"` — adds `className` when the predicate is `true` and removes it when `false`.
- `n-value-from="{{provider:key}}"` — resolves data tokens and sets the element's `value` attribute.

### 3. `elements` Data Provider & Timed Presentation Attributes
- **`{{elements:id}}` Provider**: When [`<n-data>`](/components/n-data) is enabled, `<n-elements>` registers the `elements` provider so `{{elements:myInput}}` reads `#myInput`'s `.value` or `.innerText`.
- **Presentation Timing**: Enabling `<n-elements>` also unlocks timed HTML attributes (`n-in-time`, `n-out-time`, `n-in-class`, `n-out-class`, `n-time-to`, `n-percentage-to`) inside [`<n-presentation>`](/components/n-presentation).

> See [`<n-data>`](/components/n-data), [`<n-action>`](/components/n-action), [`<n-action-activator>`](/components/n-action-activator), [`<n-presentation>`](/components/n-presentation), and the [Actions guide](/actions) for related documentation.

<!-- Auto Generated Below -->


## Overview

This element enables declarative DOM manipulation through `<n-action topic="elements">`
actions (such as `toggle-class`, `add-classes`, `remove-classes`, `set-attribute`,
`remove-attribute`, and `call-method`), the `elements` data provider, and reactive
element attributes (`n-show-when`, `n-hide-when`, `n-class-when`, `n-value-from`).

## Usage

### Basic

Add `<n-elements>` to enable reactive element attributes (`n-show-when`, `n-hide-when`, `n-class-when`, `n-value-from`) and declarative DOM manipulation via `<n-action topic="elements">`.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>
<n-elements></n-elements>

<!-- Reactive attributes evaluated against data expressions -->
<p hidden n-show-when="{{session:loggedIn}} == true">Welcome back!</p>
<p n-hide-when="{{session:loggedIn}} == true">Please sign in.</p>
<div id="banner" n-class="highlight" n-class-when="{{session:featured}} == true">
  Featured announcement
</div>
<input type="text" n-value-from="{{session:username}}" />

<!-- Declarative DOM actions -->
<n-action-activator activate="on-element-event">
  <button type="button">Toggle Panel</button>
  <n-action
    topic="elements"
    command="toggle-class"
    data-selector="#panel"
    data-class-name="open">
  </n-action>
  <n-action
    topic="elements"
    command="set-attribute"
    data-selector="#panel"
    data-attribute="aria-expanded"
    data-value="true">
  </n-action>
</n-action-activator>
```


### Drawer and Modal Toggles

Build navigation drawers, slide-over panels, and modals declaratively using `toggle-class`, `add-classes`, and `remove-classes` without writing click handlers.

```html
<n-elements></n-elements>

<n-action-activator activate="on-element-event" target-event="click">
  <button type="button">Open Menu</button>
  <n-action
    topic="elements"
    command="add-classes"
    data-selector="#nav-drawer"
    data-classes="open visible">
  </n-action>
  <n-action
    topic="elements"
    command="toggle-class"
    data-selector="#backdrop"
    data-class-name="active">
  </n-action>
</n-action-activator>

<div id="backdrop" class="drawer-backdrop"></div>

<aside id="nav-drawer" class="drawer">
  <n-action-activator activate="on-element-event" target-event="click">
    <button type="button">Close</button>
    <n-action
      topic="elements"
      command="remove-classes"
      data-selector="#nav-drawer"
      data-classes="open visible">
    </n-action>
    <n-action
      topic="elements"
      command="remove-classes"
      data-selector="#backdrop"
      data-classes="active">
    </n-action>
  </n-action-activator>
</aside>
```


### Elements Provider and Methods

Read live DOM element values by ID using the `elements` data provider (`{{elements:elementId}}`), and dispatch `call-method` actions to invoke methods on target elements.

```html
<n-data></n-data>
<n-elements></n-elements>

<!-- Read element value or text via the elements data provider -->
<input id="greeting-source" type="text" value="Hello from the DOM" />
<p>
  Template output:
  <n-content-template text="{{elements:greeting-source}}"></n-content-template>
</p>

<!-- Invoke a method on a matching element -->
<n-action-activator activate="on-element-event" target-event="click">
  <button type="button">Trigger Secondary Action</button>
  <n-action
    topic="elements"
    command="call-method"
    data-selector="#secondary-action"
    data-method="sendAction">
  </n-action>
</n-action-activator>

<n-action
  id="secondary-action"
  topic="elements"
  command="add-classes"
  data-selector="#greeting-source"
  data-classes="highlighted">
</n-action>
```


### Reactive Data Attributes

Pair `<n-elements>` with `<n-data>` so standard HTML elements react automatically to data changes via `n-show-when`, `n-hide-when`, `n-class` + `n-class-when`, and `n-value-from`.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>
<n-elements></n-elements>

<div class="plan-controls">
  <n-action-activator activate="on-element-event">
    <button type="button">Select Pro Plan</button>
    <n-action
      topic="storage"
      command="set-data"
      data-plan="pro"
      data-promo-code="SAVE20">
    </n-action>
  </n-action-activator>

  <n-action-activator activate="on-element-event">
    <button type="button">Select Free Plan</button>
    <n-action
      topic="storage"
      command="set-data"
      data-plan="free"
      data-promo-code="">
    </n-action>
  </n-action-activator>
</div>

<!-- Show or hide elements declaratively -->
<p hidden n-show-when="{{storage:plan}} == 'pro'">
  Pro features unlocked!
</p>
<p n-hide-when="{{storage:plan}} == 'pro'">
  Upgrade to Pro to unlock analytics and custom domains.
</p>

<!-- Toggle CSS classes conditionally -->
<div
  id="pricing-card"
  n-class="is-highlighted"
  n-class-when="{{storage:plan}} == 'pro'">
  Active Plan Card
</div>

<!-- Keep form inputs synced with data -->
<label>
  Promo Code:
  <input type="text" n-value-from="{{storage:promoCode}}" />
</label>
```


### Updating Attributes

Use `set-attribute` and `remove-attribute` on the `elements` topic to manage ARIA states, `hidden`, `disabled`, or custom `data-*` attributes across interactive controls.

```html
<n-elements></n-elements>

<n-action-activator activate="on-element-event" target-event="click">
  <button id="reveal-btn" type="button">Show Details</button>
  <n-action
    topic="elements"
    command="remove-attribute"
    data-selector="#details-panel"
    data-attribute="hidden">
  </n-action>
  <n-action
    topic="elements"
    command="set-attribute"
    data-selector="#reveal-btn"
    data-attribute="aria-expanded"
    data-value="true">
  </n-action>
  <n-action
    topic="elements"
    command="set-attribute"
    data-selector="#submit-btn"
    data-attribute="disabled"
    data-value="">
  </n-action>
</n-action-activator>

<section id="details-panel" hidden>
  <p>Expanded details content.</p>
</section>

<button id="submit-btn" type="button">Submit</button>
```



## Properties

| Property | Attribute | Description                                                  | Type      | Default |
| -------- | --------- | ------------------------------------------------------------ | --------- | ------- |
| `debug`  | `debug`   | Turn on debug statements for load, update and render events. | `boolean` | `false` |


----------------------------------------------

NENT v0.11.1 - Copyright 2022 [all rights reserved]
