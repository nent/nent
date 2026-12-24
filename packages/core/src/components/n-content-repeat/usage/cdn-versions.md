When using the `filter` attribute to query or transform items with JSONata, `<n-content-repeat>` inherits `jsonata-version` (default `'2.3.3'`) and `jsonata-src` from [`<n-data>`](/components/n-data). Override either attribute per element to pin a CDN version or load a self-hosted build.

```html
<!-- Pin a specific JSONata CDN version for this element -->
<n-content-repeat
  items-src="/data/orders.json"
  filter="[Account.Order.Product.SKU]"
  jsonata-version="2.3.3"
>
  <template>
    <div>{{data:item}}</div>
  </template>
</n-content-repeat>

<!-- Load a self-hosted JSONata script (overrides jsonata-version and <n-data>) -->
<n-content-repeat
  items-src="/data/orders.json"
  filter="[Account.Order.Product.SKU]"
  jsonata-src="/vendor/jsonata/jsonata.min.js"
>
  <template>
    <div>{{data:item}}</div>
  </template>
</n-content-repeat>
```
