This element can optionally resolve data tokens directly without wrapping in [`n-content-template`](/components/n-content-template). Add the `resolve-tokens` attribute to replace tokens and re-render when data changes.

```html
<!-- Do not set the `src` attribute when using inline markdown -->
<n-content-markdown resolve-tokens>
  <script type="text/markdown">
    # **This** is a value from session: {{session:name}}
  </script>
</n-content-markdown>
```
