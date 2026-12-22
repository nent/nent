Load external stylesheets—such as icon fonts or feature-specific CSS—into `document.head` once without creating duplicate `<link>` elements across partials.

```html
<html>
  <head></head>
  <body>
    <n-content-reference
      style-src="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
      timeout="3000"
    ></n-content-reference>
    <i class="bi bi-check-circle"></i> Ready
  </body>
</html>
```

**Rendered DOM**:

```html
<html>
  <head>
    <link
      rel="stylesheet"
      href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
    />
  </head>
  <body>
    <n-content-reference
      style-src="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
      timeout="3000"
    ></n-content-reference>
    <i class="bi bi-check-circle"></i> Ready
  </body>
</html>
```
