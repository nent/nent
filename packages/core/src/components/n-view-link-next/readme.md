# N-VIEW-LINK-NEXT

The `<n-view-link-next>` element renders a client-side navigation link that automatically targets the next view in your route hierarchy and validates form inputs in the active route before navigating. Use it to build sequential tutorials, multi-step wizards, and documentation pagination without hardcoding destination paths.

## How It Works

- **Next-route resolution**:
  - Inside an [`<n-view>`](/components/n-view), `<n-view-link-next>` links to the next sibling `<n-view>` in DOM order. On the last sibling, it falls back to the parent `<n-view>`.
  - Inside an [`<n-view-prompt>`](/components/n-view-prompt), it links back to the parent `<n-view>`, which automatically advances to the next incomplete prompt or reveals the parent's `slot="content"`.
  - Placed outside any view (such as in a shared footer inside [`<n-views>`](/components/n-views)), it listens to route changes and dynamically resolves the next route for whichever view is currently active.
- **Label priority**: Displays the `text` attribute if provided, otherwise the next route's resolved `page-title`, and finally falls back to the default slot if neither is set. Use `slot="start"` and `slot="end"` to place icons or badges around the label.
- **Built-in form validation**: Renders an inner [`<n-view-link>`](/components/n-view-link) with `validate` enabled, so navigation is blocked whenever descendant `<input>`, `<textarea>`, `<select>`, or `[n-validate]` elements in the current view fail validation.
- **End-of-sequence styling**: When no next route exists (such as on the final top-level view), the inner anchor renders with `href=""`. You can hide or style that disabled state cleanly in CSS using `n-view-link-next a[href=""]`.

## Related Elements

- [`<n-view-link-back>`](/components/n-view-link-back), [`<n-view-link>`](/components/n-view-link), [`<n-view-prompt>`](/components/n-view-prompt), [`<n-view>`](/components/n-view), and [`<n-views>`](/components/n-views).
- See the [Routing](/routing) guide for guided flows and pagination patterns.

<!-- Auto Generated Below -->


## Overview

Renders a navigation link to the next view in the route sequence,
validating any form inputs in the current view before navigating.
Automatically displays the next route's page title when neither
`text` nor default slot content is provided.

## Usage

### Auto

Omit `text` to automatically display the next route's `page-title` as the link label. Inside nested views, `<n-view-link-next>` steps through siblings in DOM order and returns to the parent view from the final step.

```html
<n-views>
  <n-view path="/tutorial" page-title="Tutorial Overview">
    <n-view path="/tutorial/step-1" page-title="Step 1: Install">
      <h1>Step 1: Install</h1>
      <p>Install the package and import the module.</p>
      <!-- Automatically renders: "Step 2: Configure" -->
      <n-view-link-next link-class="btn-next"></n-view-link-next>
    </n-view>

    <n-view path="/tutorial/step-2" page-title="Step 2: Configure">
      <h1>Step 2: Configure</h1>
      <p>Add your routes inside &lt;n-views&gt;.</p>
      <!-- Last sibling: automatically links back to "Tutorial Overview" -->
      <n-view-link-next link-class="btn-next"></n-view-link-next>
    </n-view>
  </n-view>
</n-views>
```


### Footer and Styling

Place `<n-view-link-next>` in a shared footer inside `<n-views>` to track the active route automatically. Style the button with `link-class`, and target `a[href=""]` in CSS to disable or hide the control on the final top-level route where no next route exists.

```html
<style>
  .pager-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    border: 1px solid #cbd5e1;
    border-radius: 0.375rem;
    text-decoration: none;
  }

  /* Style or hide when no next route is available */
  n-view-link-next a[href=''] {
    opacity: 0.4;
    pointer-events: none;
  }
</style>

<n-views>
  <main>
    <n-view path="/" page-title="Introduction" exact>
      <h1>Introduction</h1>
    </n-view>
    <n-view path="/setup" page-title="Setup">
      <h1>Setup</h1>
    </n-view>
    <n-view path="/deploy" page-title="Deploy">
      <h1>Deploy</h1>
    </n-view>
  </main>

  <footer class="doc-pager">
    <n-view-link-next link-class="pager-btn">
      <span slot="end" aria-hidden="true">&rarr;</span>
    </n-view-link-next>
  </footer>
</n-views>
```


### Wizard Prompt

Inside an `<n-view-prompt>` wizard, `<n-view-link-next>` validates all inputs in the current prompt before returning control to the parent `<n-view>`, which then sequences into the next incomplete step.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<n-views>
  <n-view path="/survey" page-title="Feedback Survey">
    <n-view-prompt
      path="/survey/rating"
      page-title="Rate Experience"
      when="!{{session:rating}}"
    >
      <h1>How was your experience?</h1>
      <n-action-activator activate="on-element-event">
        <select name="rating" required>
          <option value="">Choose a rating...</option>
          <option value="5">5 - Excellent</option>
          <option value="4">4 - Good</option>
          <option value="3">3 - Okay</option>
        </select>

        <n-action topic="session" command="set-data"></n-action>
        <n-view-link-next text="Save & Continue" link-class="btn-primary">
          <span slot="end" aria-hidden="true">&rarr;</span>
        </n-view-link-next>
      </n-action-activator>
    </n-view-prompt>

    <section slot="content">
      <h1>Thank You!</h1>
      <p>Your feedback has been recorded.</p>
    </section>
  </n-view>
</n-views>
```


### Wrapped

Set `text` to override the auto-resolved route title with a fixed label, and use the `start` or `end` slots to place icons or directional arrows around the text. Default slot content is used as a fallback only when neither `text` nor a next route `page-title` is set.

```html
<!-- Explicit label with trailing icon -->
<n-view-link-next text="Next Step" link-class="btn btn-primary">
  <span slot="end" aria-hidden="true">&rarr;</span>
</n-view-link-next>

<!-- Auto-titled label with leading badge and fallback text -->
<n-view-link-next link-class="btn btn-outline">
  <span slot="start" class="label">Up next:</span>
  Continue
  <span slot="end" aria-hidden="true">&rsaquo;</span>
</n-view-link-next>
```



## Properties

| Property    | Attribute    | Description                                                               | Type                  | Default     |
| ----------- | ------------ | ------------------------------------------------------------------------- | --------------------- | ----------- |
| `linkClass` | `link-class` | CSS class name(s) applied to the inner anchor tag.                        | `string`, `undefined` | `undefined` |
| `text`      | `text`       | Explicit link label text. Overrides the next route's resolved page title. | `string`, `undefined` | `undefined` |


## Slots

| Slot      | Description                                                                               |
| --------- | ----------------------------------------------------------------------------------------- |
|           | Fallback link label rendered when neither `text` nor a resolved route title is available. |
| `"end"`   | Content placed after the link label (for example, a forward icon).                        |
| `"start"` | Content placed before the link label.                                                     |


## Dependencies

### Depends on

- [n-view-link](../n-view-link)

### Graph
```mermaid
graph TD;
  n-view-link-next --> n-view-link
  style n-view-link-next fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

NENT v0.10.11 - Copyright 2022 [all rights reserved]
