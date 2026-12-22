Pin the runtime jsDelivr CDN versions for `expr-eval` (default `'2.0.2'`) and `jsonata` (default `'2.3.0'`), or point to self-hosted script URLs with `expr-eval-src` and `jsonata-src`.

The `jsonata-version` and `jsonata-src` settings on `<n-data>` also act as application-wide defaults inherited by `<n-content-markdown>`, `<n-content-repeat>`, `<n-content-include>`, and `<n-content-template>`.

#### Pinning CDN Versions

```html
<n-data
  expr-eval-version="2.0.2"
  jsonata-version="2.3.0"
></n-data>
```

#### Custom / Self-Hosted Script URLs

```html
<n-data
  expr-eval-src="/vendor/expr-eval/bundle.min.js"
  jsonata-src="/vendor/jsonata/jsonata.min.js"
></n-data>
```
