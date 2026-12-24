Wrap any button or label inside `<n-app-share>` with explicit `headline`, `text`, and `url` attributes to open the device's native share sheet when clicked.

```html live
<n-app-share
  headline="Check out NENT"
  text="Functional web components to super-charge your HTML."
  url="https://nent.dev"
>
  <button type="button" class="btn btn-sm btn-primary">Share this page</button>
</n-app-share>
```
