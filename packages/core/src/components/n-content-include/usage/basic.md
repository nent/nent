Fetch remote HTML and render it directly into the page.

```html
<n-content-include src="/partials/header.html"></n-content-include>
```

#### Delayed Rendering

When using this element, you may want to delay the fetch until the content is needed. The `defer-load` attribute prevents the HTML from being fetched until that attribute is removed.

```html
<n-content-include
  id="include"
  src="/partials/details.html"
  defer-load
></n-content-include>
```

You can remove the attribute programmatically to trigger the fetch:

```javascript
const include = document.querySelector('#include')
include.removeAttribute('defer-load')
```

Or include it inside an [`n-view`](/components/n-view) or [`n-view-prompt`](/components/n-view-prompt) element, which automatically removes `defer-load` from child elements when the route activates for lazy-loaded views.
