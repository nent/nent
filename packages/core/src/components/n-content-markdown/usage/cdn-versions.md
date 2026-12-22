Pin the runtime jsDelivr CDN version of `remarkable` using `remarkable-version` (default `'2.0.1'`), or supply a self-hosted script URL with `remarkable-src` (which overrides `remarkable-version`).

When using the `json` attribute to extract markdown from a JSON response, `jsonata-version` (default `'2.3.0'`) and `jsonata-src` are inherited from `<n-data>` and can be overridden on this element.

#### Pinning CDN Versions

```html
<n-content-markdown
  src="/api/article.json"
  json="article.bodyMarkdown"
  remarkable-version="2.0.1"
  jsonata-version="2.3.0"
></n-content-markdown>
```

#### Custom / Self-Hosted Script URLs

```html
<n-content-markdown
  src="/api/article.json"
  json="article.bodyMarkdown"
  remarkable-src="/vendor/remarkable/remarkable.min.js"
  jsonata-src="/vendor/jsonata/jsonata.min.js"
></n-content-markdown>
```
