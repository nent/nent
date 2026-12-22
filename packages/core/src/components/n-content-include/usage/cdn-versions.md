When using the `json` attribute to extract an HTML string from a JSON API response via JSONata, `<n-content-include>` inherits `jsonata-version` (default `'2.3.0'`) and `jsonata-src` from [`<n-data>`](/components/n-data). Override either attribute per element to pin a CDN version or load a self-hosted copy.

```html
<!-- Pin a specific JSONata CDN version for this element -->
<n-content-include
  src="/api/page.json"
  json="data.bodyHtml"
  jsonata-version="2.3.0"
></n-content-include>

<!-- Load a self-hosted JSONata script (overrides jsonata-version and <n-data>) -->
<n-content-include
  src="/api/page.json"
  json="data.bodyHtml"
  jsonata-src="/vendor/jsonata/jsonata.min.js"
></n-content-include>
```
