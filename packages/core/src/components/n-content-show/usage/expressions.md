Use numeric comparisons, equality checks, and array membership (`in`) expressions in `when` to drive multi-state UI from data provider values.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<!-- Numeric comparison -->
<n-content-show when="{{session:count}} > 0">
  <span class="badge">
    <n-content-template text="{{session:count}} items in cart"></n-content-template>
  </span>
</n-content-show>

<n-content-show when="{{session:count}} == 0">
  <p>Your cart is currently empty.</p>
</n-content-show>

<!-- Membership expression -->
<n-content-show when="{{session:role}} in ['admin', 'editor']">
  <a href="/admin">Open Moderation Tools</a>
</n-content-show>
```
