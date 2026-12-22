Use `text` to set a custom label and the `start` or `end` slots to place icons or badges around it. Default slot content is used as a fallback when neither `text` nor a next route `page-title` is set.

```html
<n-view-link-next text="Next" link-class="btn-next">
  <span slot="end" aria-hidden="true">&rarr;</span>
</n-view-link-next>
```
