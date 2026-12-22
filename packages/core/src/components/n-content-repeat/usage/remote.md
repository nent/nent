Fetch an array of items from a remote JSON endpoint using `items-src`.

```html
<n-content-repeat items-src="/data/items.json">
  <template>
    <div style="color: {{data:color}};">{{data:name}}</div>
  </template>
</n-content-repeat>
```
