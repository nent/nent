# N-DATA

The `<n-data>` element enables the data system. Once enabled, [data expressions](/data/expressions) can be used to inject data into the [content](/content) or used for [ navigation](/routing/navigation).

> ℹ️ Note: See [data](/data) for full documentation


<!-- Auto Generated Below -->


## Overview

This element enables the Data Provider system. It hosts
the action-listener that registers providers.  Add this tag
to the page to enable token-replacement.

## Usage

### Add-session

Enable the data provider system and add session data as a provider.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>
```


### Add-storage

Enable the data provider system and add storage data as a provider.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>
```


### Basic

Enable the data provider system to enable token replacement.

```html
<n-data> </n-data>
```


### Cdn-versions

Pin the runtime jsDelivr CDN versions for `expr-eval` (default `'2.0.2'`) and `jsonata` (default `'2.3.0'`), or point to self-hosted script URLs with `expr-eval-src` and `jsonata-src`.

The `jsonata-version` and `jsonata-src` settings on `<n-data>` also act as application-wide defaults inherited by `<n-content-markdown>`, `<n-content-repeat>`, `<n-content-include>`, and `<n-content-template>`.

#### Pinning CDN Versions

```html
<n-data
  expr-eval-version="2.0.2"
  jsonata-version="2.3.0"
></n-data>
```

#### Custom / Self-Hosted Script URLs

```html
<n-data
  expr-eval-src="/vendor/expr-eval/bundle.min.js"
  jsonata-src="/vendor/jsonata/jsonata.min.js"
></n-data>
```



## Properties

| Property          | Attribute           | Description                                                                                                                                                                                                                                       | Type                  | Default     |
| ----------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- | ----------- |
| `debug`           | `debug`             | Turn on debugging to get helpful messages from the data action systems.                                                                                                                                                                           | `boolean`             | `false`     |
| `exprEvalSrc`     | `expr-eval-src`     | Custom script URL for `expr-eval` (overrides `expr-eval-version`). Useful for self-hosting or custom CDN/bundle paths.                                                                                                                            | `string`, `undefined` | `undefined` |
| `exprEvalVersion` | `expr-eval-version` | The version of `expr-eval` to load at runtime from jsDelivr CDN for evaluating data expressions and predicates. Defaults to `'2.0.2'`. Overridden by `expr-eval-src`.                                                                             | `string`, `undefined` | `undefined` |
| `jsonataSrc`      | `jsonata-src`       | Custom default script URL for `jsonata` (overrides `jsonata-version`). Useful for self-hosting or custom CDN/bundle paths. Can be overridden per component with `jsonata-src`.                                                                    | `string`, `undefined` | `undefined` |
| `jsonataVersion`  | `jsonata-version`   | The default version of `jsonata` to load at runtime from jsDelivr CDN for expression and content filtering across components. Defaults to `'2.3.0'`. Overridden by `jsonata-src` or component-level `jsonata-version` / `jsonata-src` attributes. | `string`, `undefined` | `undefined` |
| `providerTimeout` | `provider-timeout`  | The wait-time, in seconds to wait for un-registered data providers found in an expression. This is to accommodate a possible lag between evaluation before the first predicate and the registration process.                                      | `number`, `undefined` | `undefined` |


## Slots

| Slot | Description                                                                                          |
| ---- | ---------------------------------------------------------------------------------------------------- |
|      | Child data provider elements (such as `<n-data-session>`, `<n-data-storage>`, or `<n-data-cookie>`). |


----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
