Fenced `mermaid` code blocks inside Markdown are automatically converted into themed SVG diagrams by lazy-loading [Mermaid](https://mermaid.js.org/) at runtime (only when a `mermaid` block is present). Diagrams also re-render automatically when `<n-app-theme>` toggles dark/light mode.

````html
<n-content-markdown>
  <script type="text/markdown">
    ## Request Flow

    ```mermaid
    flowchart LR
      Browser --> NENT["<n-views>"]
      NENT --> View["<n-view content-src>"]
      View --> Markdown["<n-content-markdown>"]
    ```
  </script>
</n-content-markdown>
````
