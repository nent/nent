Embed Markdown directly inside an HTML page using a child `<script type="text/markdown">` tag (omit `src`). Leading whitespace is stripped automatically, external links open in a new tab with `rel="noopener noreferrer"`, and inline HTML is supported.

```html live
<!-- Omit `src` when providing inline markdown -->
<n-content-markdown>
  <script type="text/markdown">
    ### Getting Started

    Write **bold**, _italic_, and [external links](https://example.com) directly in HTML.

    - Automatic typographer quotes & line breaks
    - Auto-linked URLs like https://nent.dev
    - Inline HTML tags such as <kbd>Cmd</kbd> + <kbd>K</kbd> work out of the box
  </script>
</n-content-markdown>
```
