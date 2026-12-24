# N-CONTENT-SHOW

`<n-content-show>` conditionally displays or hides its child markup by evaluating a declarative predicate expression in its `when` attribute. Whenever data providers or routes update, `<n-content-show>` re-evaluates the predicate automatically—making it easy to build auth-gated panels, dismissible banners, onboarding prompts, and interactive toggles with zero custom JavaScript.

## Key Concepts

- **Requires `<n-data>`**: `<n-content-show>` evaluates `when` through the data expression service and listens for `data-changed` and `route-changed` events. Make sure [`<n-data>`](/components/n-data) (and any referenced providers such as [`<n-data-session>`](/components/n-data-session) or [`<n-data-storage>`](/components/n-data-storage)) is mounted on the page.
- **Toggles the `hidden` attribute**: When `when` evaluates to `false`, `<n-content-show>` sets the standard HTML `hidden` attribute on itself rather than destroying child DOM nodes—preserving state inside forms or nested elements.
- **Layout neutral**: Like the other content elements that insert markup, it uses `display: contents`, so its children take part in the surrounding flex or grid layout. Set `display` in your CSS if the element needs its own box.
- **Predicate syntax**: Supports simple truthy token checks (`when="{{storage:name}}"`), leading negation (`when="!{{session:dismissed}}"`), and [expr-eval-fork](https://github.com/jorenbroekema/expr-eval) expressions (`>`, `<`, `==`, `in`, `and`, `or`).
- **Displaying dynamic values**: `<n-content-show>` controls visibility only and does not interpolate tokens in its inner HTML. Nest [`<n-content-template>`](/components/n-content-template) inside `<n-content-show>` when you also want to render dynamic token text.

## Related

- [`<n-data>`](/components/n-data) — Enables data providers and expression evaluation.
- [`<n-content-template>`](/components/n-content-template) — Interpolate token values into visible markup.
- [`<n-action>`](/components/n-action) & [`<n-action-activator>`](/components/n-action-activator) — Update data state declaratively to toggle visibility.
- [Data Guide](/data) & [Content Guide](/content)

<!-- Auto Generated Below -->


## Overview

Conditionally displays child content based on the data predicate
expression provided in the `when` attribute. When the expression
evaluates to `false`, the host element receives the `hidden` attribute.

## Usage

### Basic

Show a section only when a value exists in a [`<n-data>`](/components/n-data) provider such as `storage` or `session`. Pair with [`<n-content-template>`](/components/n-content-template) inside to display the resolved value.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>

<!-- Visible once storage:name has a truthy value -->
<n-content-show when="{{storage:name}}">
  <div class="greeting-card">
    <n-content-template text="Welcome back, {{storage:name}}!"></n-content-template>
  </div>
</n-content-show>
```


### Expressions

Use numeric comparisons, equality checks, and array membership (`in`) expressions in `when` to drive multi-state UI from data provider values.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<!-- Numeric comparison -->
<n-content-show when="{{session:count}} > 0">
  <span class="badge">
    <n-content-template text="{{session:count}} items in cart"></n-content-template>
  </span>
</n-content-show>

<n-content-show when="{{session:count}} == 0">
  <p>Your cart is currently empty.</p>
</n-content-show>

<!-- Membership expression -->
<n-content-show when="{{session:role}} in ['admin', 'editor']">
  <a href="/admin">Open Moderation Tools</a>
</n-content-show>
```


### Negated Predicate

Prefix a predicate with `!` to display content only when a flag is unset, empty, or `false`—ideal for first-visit onboarding prompts, cookie notices, or dismissible announcement banners.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<!-- Shown until session:dismissed becomes truthy -->
<n-content-show when="!{{session:dismissed}}">
  <aside class="announcement-banner" role="status">
    <p>New release available! Check out the updated documentation.</p>
    <n-action-activator activate="on-element-event">
      <button type="button">Dismiss</button>
      <n-action
        topic="session"
        command="set-data"
        data-dismissed="true"
      ></n-action>
    </n-action-activator>
  </aside>
</n-content-show>
```


### Toggle with Actions

Pair `<n-content-show>` with [`<n-action-activator>`](/components/n-action-activator) and [`<n-action>`](/components/n-action) to build interactive tabs, disclosure panels, or mode toggles completely declaratively.

```html live
<n-data>
  <n-data-session></n-data-session>
</n-data>

<div class="d-flex gap-2 mb-3" role="tablist">
  <n-action-activator activate="on-element-event" target-event="click">
    <button type="button" class="btn btn-sm btn-primary" role="tab">Overview</button>
    <n-action
      topic="session"
      command="set-data"
      data-demo-tab="overview"
    ></n-action>
  </n-action-activator>

  <n-action-activator activate="on-element-event" target-event="click">
    <button type="button" class="btn btn-sm btn-secondary" role="tab">Settings</button>
    <n-action
      topic="session"
      command="set-data"
      data-demo-tab="settings"
    ></n-action>
  </n-action-activator>
</div>

<n-content-show when="{{session:demoTab?overview}} == 'overview'">
  <section role="tabpanel">
    <h4 class="mt-0">Overview</h4>
    <p class="mb-0">Summary metrics and recent activity.</p>
  </section>
</n-content-show>

<n-content-show when="{{session:demoTab}} == 'settings'">
  <section role="tabpanel">
    <h4 class="mt-0">Settings</h4>
    <p class="mb-0">Configure notifications and workspace preferences.</p>
  </section>
</n-content-show>
```



## Properties

| Property            | Attribute | Description                                                                                              | Type     | Default     |
| ------------------- | --------- | -------------------------------------------------------------------------------------------------------- | -------- | ----------- |
| `when` _(required)_ | `when`    | The data predicate expression evaluated to conditionally show or hide the inner content of this element. | `string` | `undefined` |


## Slots

| Slot | Description                                                        |
| ---- | ------------------------------------------------------------------ |
|      | Child content shown when the `when` predicate evaluates to `true`. |


----------------------------------------------

NENT v0.11.1 - Copyright 2022 [all rights reserved]
