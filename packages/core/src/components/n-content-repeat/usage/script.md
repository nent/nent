Embed an inline JSON array inside a child `<script type="application/json">` tag when you want structured, multi-field items directly in your HTML without an extra network request.

```html live
<n-content-repeat>
  <script type="application/json">
    [
      { "color": "#6d28d9", "name": "Bob", "meta": { "team": "Core" } },
      { "color": "#0d9488", "name": "Sally", "meta": { "team": "Design" } }
    ]
  </script>
  <template>
    <div style="padding: 0.45rem 0.75rem; margin-bottom: 0.4rem; border-left: 4px solid {{data:color}};">
      <strong>{{data:name}}</strong> — {{data:meta.team}}
    </div>
  </template>
</n-content-repeat>
```
