Declare paired stylesheet and script dependencies inside any page or HTML fragment. `<n-content-reference>` loads the stylesheet first, then the script, and guarantees each URL is only injected once per document.

```html
<!-- Load a library's CSS and JS together -->
<n-content-reference
  style-src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/themes/prism.min.css"
  script-src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/prism.min.js"
  timeout="3000"
></n-content-reference>

<!-- Load an ES module script with a legacy fallback -->
<n-content-reference
  script-src="/assets/widget.mjs"
  module
></n-content-reference>
<n-content-reference
  script-src="/assets/widget.legacy.js"
  no-module
></n-content-reference>
```

Listen to the `referenced` event if you need to initialize a widget once its script finishes loading:

```html
<n-content-reference
  id="widget-ref"
  script-src="/assets/widget.js"
  timeout="3000"
></n-content-reference>

<script>
  document
    .querySelector('#widget-ref')
    .addEventListener('referenced', event => {
      if (event.detail.type === 'script' && event.detail.loaded) {
        window.MyWidget?.init()
      }
    })
</script>
```
