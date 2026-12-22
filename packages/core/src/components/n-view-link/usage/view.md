Create client-side navigation links by setting the destination route on the `path` attribute. Add `validate` to prevent navigation when inputs in the active view are invalid.

```html
<n-view-link path="/about">About Us</n-view-link>

<n-view-link path="/checkout/confirm" link-class="btn" validate>
  Continue to Confirmation
</n-view-link>
```
