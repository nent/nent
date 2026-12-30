Pair `<n-content-markdown>` with [`<n-content-reference>`](/components/n-content-reference) to load [PrismJS](https://prismjs.com) CSS and JavaScript on demand. Whenever `window.Prism` is present, `<n-content-markdown>` automatically calls `Prism.highlightAllUnder()` on its rendered output.

````html
<n-content-reference
  style-src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/themes/prism-tomorrow.min.css"
  script-src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/prism.min.js"
></n-content-reference>

<n-content-markdown>
  <script type="text/markdown">
    ## Example Snippet

    ```html
    <n-content-include src="/partials/banner.html"></n-content-include>
    ```
  </script>
</n-content-markdown>
````
