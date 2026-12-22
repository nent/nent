# n-view-detect

This component will conditionally display an 'active' or 'inactive' slot.  

The default slot is shown when the current route of the app does not match either the supplied `route` or `route-match` properties. Whenever a match is found, the default slot is hidden and the 'active' slot is displayed.

## Basic Usage

```html
<n-view-detect route='/route' exact>
  <span slot="active">My route is active!</span>
  <span slot="inactive">My route is not active!</span>
</n-view-detect>
```

The above example will toggle to the active slot when the app route is exactly `/route` (no children or URL params).

## Regex 

Using the `route-match` property, you can leverage regex to match on multiple paths.

```html
<n-view-detect route-match="^\/start\/(?:.*|)?|\/end|\/bar$">
  <span slot="active">I matched on a condition!</span>
  <span slot="inactive">None of my route conditions matched!</span>
<n-view-detect>
```

The above example will toggle to the active slot when the app route is a child of start or exactly `/end` or `/bar`.

<!-- Auto Generated Below -->


## Overview

Conditionally renders slotted content based on whether the active route matches.

## Usage

### Basic

Use `<n-view-detect>` to swap between `slot="active"` and `slot="inactive"` content depending on whether the current URL matches `route` (or a regular expression via `route-match`).

```html
<n-views>
  <header>
    <n-view-detect route="/settings" exact>
      <span slot="active">Viewing Settings</span>
      <n-view-link slot="inactive" path="/settings">Open Settings</n-view-link>
    </n-view-detect>

    <n-view-detect route="/docs" route-match="^/docs/.*">
      <p slot="active">You are browsing a documentation guide.</p>
      <p slot="inactive">Explore the docs to learn more.</p>
    </n-view-detect>
  </header>

  <n-view path="/" exact>
    <h1>Home</h1>
  </n-view>
  <n-view path="/settings">
    <h1>Settings</h1>
  </n-view>
  <n-view path="/docs/intro">
    <h1>Introduction</h1>
  </n-view>
</n-views>
```



## Properties

| Property             | Attribute     | Description                                                                       | Type                                                    | Default     |
| -------------------- | ------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------- | ----------- |
| `exact`              | `exact`       | Only match when the active route matches `route` exactly, excluding child routes. | `boolean`                                               | `false`     |
| `route` _(required)_ | `route`       | The route path that activates the `active` slot when matched.                     | `string`                                                | `undefined` |
| `routeMatch`         | `route-match` | Optional regular expression pattern to match against the active route.            | `(string`, `RegExp)[]`, `RegExp`, `string`, `undefined` | `undefined` |
| `strict`             | `strict`      | Match strictly, including trailing slashes and case sensitivity.                  | `boolean`                                               | `true`      |


## Slots

| Slot         | Description                                             |
| ------------ | ------------------------------------------------------- |
| `"active"`   | Content displayed when the active route matches.        |
| `"inactive"` | Content displayed when the active route does not match. |


----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
