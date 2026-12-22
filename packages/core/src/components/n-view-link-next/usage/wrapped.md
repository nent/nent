Set `text` to override the auto-resolved route title with a fixed label, and use the `start` or `end` slots to place icons or directional arrows around the text. Default slot content is used as a fallback only when neither `text` nor a next route `page-title` is set.

```html
<!-- Explicit label with trailing icon -->
<n-view-link-next text="Next Step" link-class="btn btn-primary">
  <span slot="end" aria-hidden="true">&rarr;</span>
</n-view-link-next>

<!-- Auto-titled label with leading badge and fallback text -->
<n-view-link-next link-class="btn btn-outline">
  <span slot="start" class="label">Up next:</span>
  Continue
  <span slot="end" aria-hidden="true">&rsaquo;</span>
</n-view-link-next>
```
