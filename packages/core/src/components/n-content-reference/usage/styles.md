Add a stylesheet reference to `<head>` once without duplicates.

```html
<html>
  <head></head>
  <body>
    <n-content-reference style-src="assets/styles.css"></n-content-reference>
  </body>
</html>
```

**Results**:

```html
<html>
  <head>
    <link rel="stylesheet" href="assets/styles.css" />
  </head>
  <body>
    <n-content-reference style-src="assets/styles.css"></n-content-reference>
  </body>
</html>
```
