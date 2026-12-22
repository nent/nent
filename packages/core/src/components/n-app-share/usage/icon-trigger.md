Omit `headline` and `url` to automatically share the current page's `document.title` and canonical (or current) URL. Place an SVG icon inside the default slot for a compact header or article toolbar button.

```html
<n-app-share
  class="icon-share-btn"
  text="Thought you might enjoy this article."
  title="Share this page"
  aria-label="Share this page"
>
  <button type="button" aria-label="Share">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      aria-hidden="true"
    >
      <circle cx="18" cy="5" r="3"></circle>
      <circle cx="6" cy="12" r="3"></circle>
      <circle cx="18" cy="19" r="3"></circle>
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
    </svg>
    <span>Share</span>
  </button>
</n-app-share>
```
