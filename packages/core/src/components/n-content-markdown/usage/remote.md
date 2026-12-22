Set the `src` attribute to fetch and render a remote markdown file. Updating `src` dynamically loads and renders the new markdown file.

```html
<n-content-markdown src="https://example.com/markdown.md"></n-content-markdown>
```

#### Delayed Rendering

Use `defer-load` to delay fetching the markdown file until it is needed.

```html
<n-content-markdown
  id="markdown"
  src="/docs/guide.md"
  defer-load
></n-content-markdown>
```

Remove the attribute programmatically to trigger the fetch:

```javascript
const markdown = document.querySelector('#markdown')
markdown.removeAttribute('defer-load')
```

Or include it inside an [`n-view`](/components/n-view) or [`n-view-prompt`](/components/n-view-prompt) element, which automatically removes `defer-load` on child elements when the route activates.
