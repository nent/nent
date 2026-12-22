# N-CONTENT-REFERENCE

This element makes a single reference to script and CSS sources. It can be used by HTML fragments to ensure a reference is made, without worrying that it will create duplicate references.

If inline is present, the source would be nested inside this element, otherwise, it is appended to the head.

## Element 

```html
<n-content-reference
  script-src='<url>'
  style-src='<url>'>
</n-content-reference>
```

<!-- Auto Generated Below -->


## Overview

This element adds a single, deduplicated reference to external script and CSS
resources. It can be placed inside HTML fragments or views to ensure a dependency
is loaded once without creating duplicate `<script>` or `<link>` elements.

## Usage

### Basic

Add `<n-content-reference>` inside any page or HTML fragment to load external stylesheets (`style-src`) and scripts (`script-src`) once per document without creating duplicate `<link>` or `<script>` tags.

```html
<n-content-reference
  style-src="/assets/widget.css"
  script-src="/assets/widget.js"
></n-content-reference>

<!-- Load an ES module script -->
<n-content-reference
  script-src="/assets/widget.mjs"
  module
></n-content-reference>
```


### Inline

Set `inline` to append the `<link>` or `<script>` tag inside the `<n-content-reference>` element instead of `document.head`.

```html
<html>
  <head></head>
  <body>
    <n-content-reference
      style-src="assets/styles.css"
      inline
    ></n-content-reference>
  </body>
</html>
```

**Results**:

```html
<html>
  <head></head>
  <body>
    <n-content-reference style-src="assets/styles.css" inline>
      <link rel="stylesheet" href="assets/styles.css" />
    </n-content-reference>
  </body>
</html>
```


### Scripts

Ensure a script is added to `<head>` only once even when referenced across multiple views.

```html
<html>
  <head></head>
  <body>
    <n-view path="/home">
      <n-content-reference script-src="lib/script.js"></n-content-reference>
    </n-view>
    <n-view path="/page-1">
      <n-content-reference script-src="lib/script.js"></n-content-reference>
    </n-view>
  </body>
</html>
```

**Results**:

```html
<html>
  <head>
    <script src="lib/script.js"></script>
  </head>
  <body>
    <n-view path="/home">
      <n-content-reference script-src="lib/script.js"></n-content-reference>
    </n-view>
    <n-view path="/page-1">
      <n-content-reference script-src="lib/script.js"></n-content-reference>
    </n-view>
  </body>
</html>
```


### Styles

Add a stylesheet reference to `<head>` once without duplicates.

```html
<html>
  <head></head>
  <body>
    <n-content-reference style-src="assets/styles.css"></n-content-reference>
  </body>
</html>
```

**Results**:

```html
<html>
  <head>
    <link rel="stylesheet" href="assets/styles.css" />
  </head>
  <body>
    <n-content-reference style-src="assets/styles.css"></n-content-reference>
  </body>
</html>
```



## Properties

| Property    | Attribute    | Description                                                                                                    | Type                  | Default     |
| ----------- | ------------ | -------------------------------------------------------------------------------------------------------------- | --------------------- | ----------- |
| `deferLoad` | `defer-load` | If set, disables auto-loading of this instance. Set to `false` or remove the attribute to load the references. | `boolean`             | `false`     |
| `inline`    | `inline`     | When true, the `<link>` and `<script>` tags are appended inside this element rather than `document.head`.      | `boolean`             | `false`     |
| `module`    | `module`     | Import the script file as an ES module (`type="module"`).                                                      | `boolean`             | `false`     |
| `noModule`  | `no-module`  | Mark the script with `nomodule` so it only runs when ES modules are not supported.                             | `boolean`             | `false`     |
| `scriptSrc` | `script-src` | The script URL to reference.                                                                                   | `string`, `undefined` | `undefined` |
| `styleSrc`  | `style-src`  | The CSS stylesheet URL to reference.                                                                           | `string`, `undefined` | `undefined` |
| `timeout`   | `timeout`    | Timeout (in milliseconds) to wait for each reference to load before resolving as not loaded.                   | `number`              | `1000`      |


## Events

| Event        | Description                                                                                                                                                                                                | Type                                                     |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| `referenced` | Fired when each configured stylesheet or script reference finishes loading or times out. The detail includes `{ type, loaded }` where `loaded` is `true` if loaded and `false` on timeout or when omitted. | `CustomEvent<{ type: ReferenceType; loaded: boolean; }>` |


## Methods

### `forceLoad() => Promise<void>`

Force the `load` event on the created script and/or link elements.
Primarily intended for testing.

#### Returns

Type: `Promise<void>`




## Dependencies

### Used by

 - [n-audio](../n-audio)
 - [n-video](../n-video)

### Graph
```mermaid
graph TD;
  n-audio --> n-content-reference
  n-video --> n-content-reference
  style n-content-reference fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
