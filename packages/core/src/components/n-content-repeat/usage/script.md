Provide an inline JSON array inside a child `<script type="application/json">` element.

```html
<n-content-repeat>
  <script type="application/json">
    [
      { "color": "blue", "name": "Bob" },
      { "color": "red", "name": "Sally" }
    ]
  </script>
  <template>
    <div style="color: {{data:color}};">{{data:name}}</div>
  </template>
</n-content-repeat>
```
