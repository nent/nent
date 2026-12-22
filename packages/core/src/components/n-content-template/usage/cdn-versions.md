When using `filter` to query or transform remote JSON with JSONata, `<n-content-template>` inherits `jsonata-version` (default `'2.3.0'`) and `jsonata-src` from [`<n-data>`](/components/n-data). Override either attribute per element to pin a CDN version or serve a self-hosted copy.

```html
<!-- Pin a specific JSONata CDN version for this element -->
<n-content-template
  src="/data/account.json"
  filter="Account.Order[0].Product[0].SKU"
  jsonata-version="2.3.0"
>
  <template>
    <b>{{data:item}}</b>
  </template>
</n-content-template>

<!-- Load a self-hosted JSONata script (overrides jsonata-version and <n-data>) -->
<n-content-template
  src="/data/account.json"
  filter="Account.Order[0].Product[0].SKU"
  jsonata-src="/vendor/jsonata/jsonata.min.js"
>
  <template>
    <b>{{data:item}}</b>
  </template>
</n-content-template>
```
