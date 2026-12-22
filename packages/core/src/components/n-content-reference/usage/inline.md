Set `inline` to append the `<link>` or `<script>` tag inside the `<n-content-reference>` element instead of `document.head`.

```html
<html>
  <head></head>
  <body>
    <n-content-reference
      style-src="assets/styles.css"
      inline
    ></n-content-reference>
  </body>
</html>
```

**Results**:

```html
<html>
  <head></head>
  <body>
    <n-content-reference style-src="assets/styles.css" inline>
      <link rel="stylesheet" href="assets/styles.css" />
    </n-content-reference>
  </body>
</html>
```
