Declare the same `script-src` inside every view or fragment that depends on it—`<n-content-reference>` deduplicates the URL automatically so `<head>` receives only one `<script>` tag.

```html
<html>
  <head></head>
  <body>
    <n-view path="/home">
      <n-content-reference script-src="/lib/charts.js"></n-content-reference>
    </n-view>
    <n-view path="/reports">
      <n-content-reference script-src="/lib/charts.js"></n-content-reference>
    </n-view>
  </body>
</html>
```

**Rendered DOM**:

```html
<html>
  <head>
    <script src="/lib/charts.js"></script>
  </head>
  <body>
    <n-view path="/home">
      <n-content-reference script-src="/lib/charts.js"></n-content-reference>
    </n-view>
    <n-view path="/reports">
      <n-content-reference script-src="/lib/charts.js"></n-content-reference>
    </n-view>
  </body>
</html>
```
