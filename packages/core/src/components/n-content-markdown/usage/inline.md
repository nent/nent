Insert a child `<script type="text/markdown">` tag to provide inline markdown content when `src` is not set.

```html
<!-- Do not set the `src` attribute when using inline markdown -->
<n-content-markdown>
  <script type="text/markdown">
    # **This** is my [markdown](https://example.com)

    Inline HTML is sanitized by Remarkable by default.
  </script>
</n-content-markdown>
```
