Use `text` to set an explicit label and `slot="start"` (or `slot="end"`) to include a back arrow or icon. Default slot content is rendered as a fallback only when neither `text` nor a resolved previous route `page-title` is set.

```html
<!-- Fixed label with leading icon -->
<n-view-link-back text="Back" link-class="btn btn-secondary">
  <span slot="start" aria-hidden="true">&larr;</span>
</n-view-link-back>

<!-- Auto-titled label with SVG icon and fallback text -->
<n-view-link-back link-class="btn btn-ghost">
  <svg slot="start" aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
    <path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" stroke-width="2" />
  </svg>
  Previous
</n-view-link-back>
```
