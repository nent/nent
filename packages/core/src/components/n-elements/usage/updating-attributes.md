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
