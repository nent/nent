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
