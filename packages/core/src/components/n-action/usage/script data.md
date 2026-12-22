For nested or complex data shapes, define the action payload as JSON inside a child `<script type="application/json">` element.

```html
<n-action-activator>
  <n-action topic="elements" command="set-attribute">
    <script type="application/json">
      {
        "selector": "#banner",
        "attribute": "data-status",
        "value": "ready"
      }
    </script>
  </n-action>
  <button type="button">Update Banner</button>
</n-action-activator>
```
