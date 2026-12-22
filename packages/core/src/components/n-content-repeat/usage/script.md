Embed an inline JSON array inside a child `<script type="application/json">` tag when you want structured, multi-field items directly in your HTML without an extra network request.

```html
<n-content-repeat>
  <script type="application/json">
    [
      { "color": "royalblue", "name": "Bob", "meta": { "team": "Core" } },
      { "color": "crimson", "name": "Sally", "meta": { "team": "Design" } }
    ]
  </script>
  <template>
    <div class="badge" style="border-left: 4px solid {{data:color}};">
      <strong>{{data:name}}</strong> — {{data:meta.team}}
    </div>
  </template>
</n-content-repeat>
```
