Add `<n-content-reference>` inside any page or HTML fragment to load external stylesheets (`style-src`) and scripts (`script-src`) once per document without creating duplicate `<link>` or `<script>` tags.

```html
<n-content-reference
  style-src="/assets/widget.css"
  script-src="/assets/widget.js"
></n-content-reference>

<!-- Load an ES module script -->
<n-content-reference
  script-src="/assets/widget.mjs"
  module
></n-content-reference>
```
