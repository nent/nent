# N-DATA

`<n-data>` enables NENT's declarative data provider, token replacement, and expression evaluation system. Place `<n-data>` near the top of your application and nest provider elements — such as [`<n-data-session>`](/components/n-data-session), [`<n-data-storage>`](/components/n-data-storage), and [`<n-data-cookie>`](/components/n-data-cookie) — inside its default slot to expose browser stores and custom data sources across templates, conditional views, and actions.

## Key Concepts

- **Token Syntax**: Read values anywhere tokens are supported (such as [`<n-content-template>`](/components/n-content-template), [`<n-content-show>`](/components/n-content-show), [`<n-action>`](/components/n-action), or [`<n-elements>`](/components/n-elements) reactive attributes) using `{{provider:key}}`. Nested JSON properties and array indices are supported (`{{storage:user.name}}`, `{{session:items[0].title}}`), along with fallback defaults (`{{storage:theme?light}}`).
- **HTML Escaping**: Values rendered into page content are escaped, so they display as text and can't inject markup. For trusted HTML only, use triple braces: `{{{storage:bio}}}`. Always quote attributes that contain tokens, and don't use untrusted values as a whole URL (`href="{{query:url}}"`), since escaping does not block `javascript:` links.
- **Predicate Expressions**: Components with `when`, `n-show-when`, `n-hide-when`, and `n-class-when` resolve tokens first and evaluate boolean expressions using `expr-eval-fork` (supporting comparisons such as `==`, `!=`, `>`, `<`, logical operators, and leading `!` negation like `!{{storage:onboarded}}`).
- **Provider Registry & Timeout**: Providers register under a lowercase name (for example `session`, `storage`, `cookie`, or a custom name). Use `provider-timeout` (in seconds) when custom JavaScript providers register asynchronously after initial render.
- **Runtime CDN Configuration**: Pin or self-host the runtime `expr-eval-fork` and `jsonata` libraries using `expr-eval-version`, `expr-eval-src`, `jsonata-version`, and `jsonata-src`. The `jsonata-version` and `jsonata-src` attributes on `<n-data>` serve as application-wide defaults inherited by [`<n-content-markdown>`](/components/n-content-markdown), [`<n-content-repeat>`](/components/n-content-repeat), [`<n-content-include>`](/components/n-content-include), and [`<n-content-template>`](/components/n-content-template).

> See [`<n-data-session>`](/components/n-data-session), [`<n-data-storage>`](/components/n-data-storage), [`<n-data-cookie>`](/components/n-data-cookie), [`<n-elements>`](/components/n-elements), and the [Data guide](/data) for full documentation.

<!-- Auto Generated Below -->


## Overview

This element enables the Data Provider system. It hosts
the action-listener that registers providers.  Add this tag
to the page to enable token-replacement.

## Usage

### Add Session

Nest `<n-data-session>` inside `<n-data>` to register the tab-scoped `session` provider backed by `sessionStorage`, then read tokens and dispatch `set-data` actions to update them.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<n-content-template text="Current step: {{session:step?1}}"></n-content-template>

<n-action-activator activate="on-element-event">
  <button type="button">Advance to Step 2</button>
  <n-action
    topic="session"
    command="set-data"
    data-step="2">
  </n-action>
</n-action-activator>
```


### Add Storage

Nest `<n-data-storage>` inside `<n-data>` to register the persistent `storage` provider backed by `localStorage` so user preferences survive browser restarts.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>

<n-content-template text="Saved theme: {{storage:theme?light}}"></n-content-template>

<n-action-activator activate="on-element-event">
  <button type="button">Switch to Dark Theme</button>
  <n-action
    topic="storage"
    command="set-data"
    data-theme="dark">
  </n-action>
</n-action-activator>
```


### Basic

Add `<n-data>` with one or more built-in provider elements to enable `{{provider:key?default}}` token replacement and `when` predicate evaluation across your app.

```html
<n-data>
  <n-data-session></n-data-session>
  <n-data-storage></n-data-storage>
</n-data>

<!-- Render values with optional fallback defaults -->
<n-content-template
  text="Welcome back, {{storage:displayName?Guest}} (Theme: {{storage:theme?light}})">
</n-content-template>

<!-- Conditionally render content using data predicates -->
<n-content-show when="{{session:authenticated}} == true">
  <p>You are signed in for this session.</p>
</n-content-show>
```


### CDN Versions

Pin the runtime jsDelivr CDN versions for `expr-eval-fork` (default `'3.0.3'`) and `jsonata` (default `'2.3.3'`), or point to self-hosted script URLs with `expr-eval-src` and `jsonata-src`.

The `jsonata-version` and `jsonata-src` settings on `<n-data>` also act as application-wide defaults inherited by `<n-content-markdown>`, `<n-content-repeat>`, `<n-content-include>`, and `<n-content-template>`.

#### Pinning CDN Versions

```html
<n-data
  expr-eval-version="3.0.3"
  jsonata-version="2.3.3"
></n-data>
```

#### Custom / Self-Hosted Script URLs

```html
<n-data
  expr-eval-src="/vendor/expr-eval/bundle.min.js"
  jsonata-src="/vendor/jsonata/jsonata.min.js"
></n-data>
```


### Custom Provider

Register a custom JavaScript `IDataProvider` (implementing `get(key)` and an optional `changed` emitter) by dispatching a `nent:actions` `CustomEvent` with `topic: 'data'` and `command: 'register-provider'` (with `<n-app>` active), or by calling `addDataProvider()` from `@nent/core`. Use `provider-timeout` when your provider registers asynchronously.

```html
<n-app></n-app>
<n-data provider-timeout="5"></n-data>

<n-content-template text="Active plan: {{account:plan?starter}}"></n-content-template>

<script>
  const accountStore = { plan: 'pro' };
  const listeners = new Set();

  const accountProvider = {
    async get(key) {
      return accountStore[key] ?? null;
    },
    changed: {
      on(_event, fn) {
        listeners.add(fn);
        return () => listeners.delete(fn);
      },
      emit(...args) {
        listeners.forEach(fn => fn(...args));
      },
    },
  };

  document.body.dispatchEvent(
    new CustomEvent('nent:actions', {
      bubbles: true,
      composed: true,
      detail: {
        topic: 'data',
        command: 'register-provider',
        data: {
          name: 'account',
          provider: accountProvider,
        },
      },
    }),
  );
</script>
```



## Properties

| Property          | Attribute           | Description                                                                                                                                                                                                                                       | Type                  | Default     |
| ----------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- | ----------- |
| `debug`           | `debug`             | Turn on debugging to get helpful messages from the data action systems.                                                                                                                                                                           | `boolean`             | `false`     |
| `exprEvalSrc`     | `expr-eval-src`     | Custom script URL for `expr-eval-fork` (overrides `expr-eval-version`). Useful for self-hosting or custom CDN/bundle paths.                                                                                                                       | `string`, `undefined` | `undefined` |
| `exprEvalVersion` | `expr-eval-version` | The version of `expr-eval-fork` to load at runtime from jsDelivr CDN for evaluating data expressions and predicates. Defaults to `'3.0.3'`. Overridden by `expr-eval-src`.                                                                        | `string`, `undefined` | `undefined` |
| `jsonataSrc`      | `jsonata-src`       | Custom default script URL for `jsonata` (overrides `jsonata-version`). Useful for self-hosting or custom CDN/bundle paths. Can be overridden per component with `jsonata-src`.                                                                    | `string`, `undefined` | `undefined` |
| `jsonataVersion`  | `jsonata-version`   | The default version of `jsonata` to load at runtime from jsDelivr CDN for expression and content filtering across components. Defaults to `'2.3.3'`. Overridden by `jsonata-src` or component-level `jsonata-version` / `jsonata-src` attributes. | `string`, `undefined` | `undefined` |
| `providerTimeout` | `provider-timeout`  | The wait-time, in seconds to wait for un-registered data providers found in an expression. This is to accommodate a possible lag between evaluation before the first predicate and the registration process.                                      | `number`, `undefined` | `undefined` |


## Slots

| Slot | Description                                                                                          |
| ---- | ---------------------------------------------------------------------------------------------------- |
|      | Child data provider elements (such as `<n-data-session>`, `<n-data-storage>`, or `<n-data-cookie>`). |


----------------------------------------------

NENT v0.11.1 - Copyright 2022 [all rights reserved]
