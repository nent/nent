Wrap a button, icon, or label inside `<n-app-share>` to trigger the browser's Web Share API on click. If `url` is omitted, the page's canonical link or current URL is shared automatically.

```html
<n-app-share
  headline="Check out NENT"
  text="Functional web components to super-charge your HTML."
  url="https://nent.dev"
>
  <button type="button">Share this page</button>
</n-app-share>
```
