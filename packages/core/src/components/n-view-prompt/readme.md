# N-VIEW-PROMPT

The `<n-view-prompt>` element defines a specialized child route inside a parent [`<n-view>`](/components/n-view) that can intercept navigation before the parent view's content is revealed. Use it to build declarative onboarding gates, consent interstitials, multi-step wizards, and opt-in sub-flows without custom routing code.

## How It Works

Whenever a parent `<n-view>` matches its URL exactly, it evaluates its direct child `<n-view-prompt>` elements in DOM order before rendering its own `slot="content"`:

1. Each prompt is checked against its `when` predicate (if [`<n-data>`](/components/n-data) is enabled) or its `visit` strategy.
2. If an unvisited required prompt is found, the parent view immediately redirects to that prompt's `path`.
3. When the user completes the prompt (for example, by clicking [`<n-view-link-next>`](/components/n-view-link-next)), navigation returns to the parent `<n-view>`, which re-evaluates any remaining prompts in sequence.
4. Once every required prompt is satisfied, the parent `<n-view>` renders its `slot="content"`.

## Visit Strategies & Form Validation

- **`visit="once"`** *(default)*: Records the visit in persistent storage (backed by [`<n-data-storage>`](/components/n-data-storage) when installed, or in-memory fallback) so returning visitors are not prompted again.
- **`visit="always"`**: Records the visit in session storage (backed by [`<n-data-session>`](/components/n-data-session) when installed) so the prompt appears once per browser session.
- **`visit="optional"`**: Never triggered automatically by the parent view, while remaining accessible directly by URL or [`<n-view-link>`](/components/n-view-link).
- **`when` predicate**: Overrides `visit` when `<n-data>` is active. As long as the expression evaluates to `true`, the parent view redirects to the prompt; once the data changes and the expression evaluates to `false`, the prompt is skipped. Make sure the prompt provides a way to update the referenced data so users can proceed.
- **Built-in validation gating**: Advancing with [`<n-view-link-next>`](/components/n-view-link-next) (or `<n-view-link validate>`) validates all descendant `<input>`, `<textarea>`, `<select>`, and `[n-validate]` elements via native HTML Constraint Validation (`required`, `minlength`, `type="email"`, etc.) and blocks navigation if any field is invalid or carries an `invalid` attribute.
- **Search indexing**: Unlike `<n-view>`, `page-robots` defaults to `'none'` on `<n-view-prompt>` to keep transient workflow steps out of search results.

## Extensions & Related Elements

- **Extensions**: [Data](/components/n-view-prompt/data) (`resolve-tokens` on `content-src`) and [Elements](/components/n-view-prompt/elements) (`n-show-when`, `n-hide-when`, `n-class-when`, `n-value-from`).
- **Related components**: [`<n-view>`](/components/n-view), [`<n-view-link-next>`](/components/n-view-link-next), [`<n-view-link-back>`](/components/n-view-link-back), [`<n-action-activator>`](/components/n-action-activator), [`<n-data-storage>`](/components/n-data-storage), and [`<n-data-session>`](/components/n-data-session).
- **Guides**: See the [Routing](/routing), [Data](/data), and [Actions](/actions) documentation.

<!-- Auto Generated Below -->


## Overview

Represents a specialized child route for a parent `<n-view>` element
that adds required-step and conditional workflow behaviors.

Use `<n-view-prompt>` to build wizards, onboarding flows, input prompts,
or step-by-step instructions with guided or automatic navigation.

## Usage

### Basic

Gate access to a parent `<n-view>` until a required value exists in storage using `when="!{{storage:name}}"`. Once the visitor submits their name, `<n-view-link-next>` returns to the parent route and reveals its `slot="content"`.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>

<n-views>
  <n-view path="/workspace" page-title="Workspace">
    <n-view-prompt
      path="/workspace/welcome"
      page-title="Welcome"
      when="!{{storage:name}}"
      transition="fade-in"
    >
      <h1>Welcome! Tell us your name</h1>
      <n-action-activator activate="on-element-event">
        <label for="name">Display Name</label>
        <input id="name" name="name" type="text" required />

        <n-action topic="storage" command="set-data"></n-action>
        <n-view-link-next text="Enter Workspace" link-class="btn-primary"></n-view-link-next>
      </n-action-activator>
    </n-view-prompt>

    <section slot="content">
      <h1>Workspace</h1>
      <n-content-template text="Welcome back, {{storage:name}}!"></n-content-template>
    </section>
  </n-view>
</n-views>
```


### Optional Step

Set `visit="optional"` so a prompt never interrupts normal navigation to the parent view, while still allowing visitors to open it on demand via `<n-view-link>` and return seamlessly with `<n-view-link-next>`.

```html
<n-views>
  <n-view path="/editor" page-title="Editor">
    <n-view-prompt
      path="/editor/shortcuts"
      page-title="Keyboard Shortcuts"
      visit="optional"
      content-src="/partials/editor-shortcuts.html"
    >
      <footer>
        <n-view-link-next text="Return to Editor" link-class="btn"></n-view-link-next>
      </footer>
    </n-view-prompt>

    <section slot="content">
      <header>
        <h1>Document Editor</h1>
        <n-view-link path="/editor/shortcuts">View Keyboard Shortcuts</n-view-link>
      </header>
      <textarea rows="10" placeholder="Start writing..."></textarea>
    </section>
  </n-view>
</n-views>
```


### Session Interstitial

Use `visit="always"` with `<n-data-session>` to present an interstitial once per browser session (such as a legal disclosure, maintenance notice, or age confirmation) before showing the parent route.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<n-views>
  <n-view path="/portal" page-title="Client Portal">
    <n-view-prompt
      path="/portal/notice"
      page-title="Confidentiality Notice"
      visit="always"
      scroll-top-offset="64"
    >
      <h1>Confidentiality Notice</h1>
      <p>
        Information in this portal is confidential. Please confirm you agree
        to the session guidelines before continuing.
      </p>
      <label>
        <input type="checkbox" required />
        I acknowledge these terms for this session.
      </label>
      <n-view-link-next text="Continue to Portal" link-class="btn"></n-view-link-next>
    </n-view-prompt>

    <section slot="content">
      <h1>Client Portal</h1>
      <p>Your active documents and reports.</p>
    </section>
  </n-view>
</n-views>
```


### Validated Wizard

Chain multiple `<n-view-prompt>` steps inside a single `<n-view>` to build a form-validated wizard. Because `<n-view-link-next>` automatically runs HTML constraint validation on descendant inputs, visitors cannot advance until `required` fields are valid.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>

<n-views>
  <n-view path="/setup" page-title="Account Setup">
    <n-view-prompt
      path="/setup/account"
      page-title="Step 1: Account"
      when="!{{storage:email}}"
    >
      <h1>Step 1 of 2: Account Details</h1>
      <n-action-activator activate="on-element-event">
        <label for="email">Work Email</label>
        <input id="email" name="email" type="email" required />

        <n-action topic="storage" command="set-data"></n-action>
        <n-view-link-next text="Save & Continue" link-class="btn"></n-view-link-next>
      </n-action-activator>
    </n-view-prompt>

    <n-view-prompt
      path="/setup/role"
      page-title="Step 2: Role"
      when="!{{storage:role}}"
    >
      <h1>Step 2 of 2: Choose Your Role</h1>
      <n-action-activator activate="on-element-event">
        <label for="role">Primary Role</label>
        <select id="role" name="role" required>
          <option value="">Select a role...</option>
          <option value="developer">Developer</option>
          <option value="designer">Designer</option>
          <option value="product">Product Manager</option>
        </select>

        <n-action topic="storage" command="set-data"></n-action>
        <n-view-link-back text="Back" link-class="btn-secondary"></n-view-link-back>
        <n-view-link-next text="Finish Setup" link-class="btn-primary"></n-view-link-next>
      </n-action-activator>
    </n-view-prompt>

    <section slot="content">
      <h1>Setup Complete</h1>
      <n-content-template
        text="Signed in as {{storage:email}} ({{storage:role}})."
      ></n-content-template>
    </section>
  </n-view>
</n-views>
```



## Properties

| Property             | Attribute           | Description                                                                                                                                                                                                                                              | Type                                                 | Default     |
| -------------------- | ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ----------- |
| `contentSrc`         | `content-src`       | Remote URL for HTML content. Content fetched from this URL is injected into the `content` slot.                                                                                                                                                          | `string`, `undefined`                                | `undefined` |
| `debug`              | `debug`             | Turn on debug logging for load, update, and render events.                                                                                                                                                                                               | `boolean`                                            | `false`     |
| `exact`              | `exact`             | The url for this route should only be matched when it is exact.                                                                                                                                                                                          | `boolean`                                            | `true`      |
| `mode`               | `mode`              | Cross-origin fetch mode when loading remote HTML content.                                                                                                                                                                                                | `"cors"`, `"navigate"`, `"no-cors"`, `"same-origin"` | `'cors'`    |
| `noCache`            | `no-cache`          | Force remote content to be re-fetched on subsequent route changes.                                                                                                                                                                                       | `boolean`                                            | `false`     |
| `pageDescription`    | `page-description`  | The page description for this view.                                                                                                                                                                                                                      | `string`                                             | `''`        |
| `pageKeywords`       | `page-keywords`     | The keywords to add to the keywords meta-tag for this view.                                                                                                                                                                                              | `string`                                             | `''`        |
| `pageRobots`         | `page-robots`       | The robots instruction for search indexing                                                                                                                                                                                                               | `"all"`, `"nofollow"`, `"noindex"`, `"none"`         | `'none'`    |
| `pageTitle`          | `page-title`        | The title for this prompt view. Prefixed before the app title configured on `<n-app>` (or the document title).                                                                                                                                           | `string`                                             | `''`        |
| `path` _(required)_  | `path`              | The path for this prompt route, including the parent's routes, excluding the router's root.                                                                                                                                                              | `string`                                             | `undefined` |
| `resolveTokens`      | `resolve-tokens`    | Before rendering remote HTML, replace any data tokens with their resolved values and re-render when data changes. This can affect performance.  IMPORTANT: ONLY WORKS ON REMOTE HTML                                                                     | `boolean`                                            | `false`     |
| `route` _(required)_ | --                  | Route information                                                                                                                                                                                                                                        | `Route`                                              | `undefined` |
| `scrollTopOffset`    | `scroll-top-offset` | Header height or offset for scroll-top on this view.                                                                                                                                                                                                     | `number`, `undefined`                                | `undefined` |
| `transition`         | `transition`        | Navigation transition between routes. This is a CSS animation class.                                                                                                                                                                                     | `string`, `undefined`                                | `undefined` |
| `visit`              | `visit`             | The visit strategy for this prompt: - `once`: persist the visit and do not force it again. - `always`: do not persist, and do not show again within the current session. - `optional`: never redirect automatically; remains accessible directly by URL. | `"always"`, `"once"`, `"optional"`                   | `'once'`    |
| `when`               | `when`              | Optional data expression predicate that overrides `visit`. When it evaluates to true, the parent view sequences this prompt automatically.                                                                                                               | `string`, `undefined`                                | `undefined` |


## Slots

| Slot        | Description                                                                            |
| ----------- | -------------------------------------------------------------------------------------- |
|             | Default content rendered when this prompt route matches exactly.                       |
| `"content"` | Exact-match content slot, also populated when remote HTML is loaded via `content-src`. |


----------------------------------------------

NENT v0.10.11 - Copyright 2022 [all rights reserved]
