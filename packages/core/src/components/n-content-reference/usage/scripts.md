Ensure a script is added to `<head>` only once even when referenced across multiple views.

```html
<html>
  <head></head>
  <body>
    <n-view path="/home">
      <n-content-reference script-src="lib/script.js"></n-content-reference>
    </n-view>
    <n-view path="/page-1">
      <n-content-reference script-src="lib/script.js"></n-content-reference>
    </n-view>
  </body>
</html>
```

**Results**:

```html
<html>
  <head>
    <script src="lib/script.js"></script>
  </head>
  <body>
    <n-view path="/home">
      <n-content-reference script-src="lib/script.js"></n-content-reference>
    </n-view>
    <n-view path="/page-1">
      <n-content-reference script-src="lib/script.js"></n-content-reference>
    </n-view>
  </body>
</html>
```
