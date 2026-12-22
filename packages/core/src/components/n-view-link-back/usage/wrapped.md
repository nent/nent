Use `text` to set a custom label and the `start` or `end` slots to place icons or badges around it. Default slot content is used as a fallback when neither `text` nor a previous route `page-title` is set.

```html
<n-view-link-back text="Back" link-class="btn-back">
  <span slot="start" aria-hidden="true">&larr;</span>
</n-view-link-back>
```
