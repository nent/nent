# N-APP-SHARE

The `<n-app-share>` element description


<!-- Auto Generated Below -->


## Overview

This element leverages the browser's Web Share API
to share a title, text, and URL using native share targets.

## Usage

### Basic

Wrap a button, icon, or label inside `<n-app-share>` to trigger the browser's Web Share API on click. If `url` is omitted, the page's canonical link or current URL is shared automatically.

```html
<n-app-share
  headline="Check out NENT"
  text="Functional web components to super-charge your HTML."
  url="https://nent.dev"
>
  <button type="button">Share this page</button>
</n-app-share>
```



## Properties

| Property   | Attribute  | Description                                                                               | Type                  | Default     |
| ---------- | ---------- | ----------------------------------------------------------------------------------------- | --------------------- | ----------- |
| `headline` | `headline` | Title or headline for the shared content. Falls back to `document.title` when omitted.    | `string`, `undefined` | `undefined` |
| `text`     | `text`     | Descriptive text body for the shared content.                                             | `string`, `undefined` | `undefined` |
| `url`      | `url`      | The URL to share. Defaults to the page's canonical link or current location when omitted. | `string`, `undefined` | `undefined` |


## Methods

### `share(data?: { title?: string; text?: string; url?: string; } | null) => Promise<void>`

Programmatically invoke the Web Share API with optional overrides.

#### Parameters

| Name   | Type                                                                                                           | Description                                                                           |
| ------ | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `data` | `{ title?: string`, `undefined; text?: string`, `undefined; url?: string`, `undefined; }`, `null`, `undefined` | - Optional share payload overriding the element's headline, text, and url properties. |

#### Returns

Type: `Promise<void>`




## Slots

| Slot | Description                                                                           |
| ---- | ------------------------------------------------------------------------------------- |
|      | Trigger content (such as a button, icon, or label) that invokes sharing when clicked. |


----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
