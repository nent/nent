Set `inline` when you want the generated `<link>` or `<script>` element appended directly inside `<n-content-reference>` instead of `document.head` (for example, to preserve stylesheet cascade order relative to nearby markup).

```html
<html>
  <head></head>
  <body>
    <section class="pricing-widget">
      <n-content-reference
        style-src="/assets/pricing.css"
        inline
      ></n-content-reference>
    </section>
  </body>
</html>
```

**Rendered DOM**:

```html
<html>
  <head></head>
  <body>
    <section class="pricing-widget">
      <n-content-reference style-src="/assets/pricing.css" inline>
        <link rel="stylesheet" href="/assets/pricing.css" />
      </n-content-reference>
    </section>
  </body>
</html>
```
