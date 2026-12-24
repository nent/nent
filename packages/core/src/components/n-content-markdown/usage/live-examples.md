Add `live-examples` to `<n-content-markdown>` to render fenced `html live` code blocks as working live previews directly above their syntax-highlighted source code—ideal for interactive component documentation and style guides.

```html
<n-content-markdown live-examples src="/docs/button.md"></n-content-markdown>
```

Inside your Markdown file, tag standalone HTML examples with `html live`:

````markdown
```html live
<button type="button" class="btn btn-primary">Try Me</button>
```
````
