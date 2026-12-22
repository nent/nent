Fetch a JSON object from a REST endpoint with `src`, optionally reshape or aggregate the payload with a [JSONata](https://try.jsonata.org) `filter`, and gate fetching with `when` or `defer-load`.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<n-content-template
  src="/api/summary.json"
  filter="{ 'totalOrders': $count(orders), 'revenue': $sum(orders.total) }"
  when="{{session:authenticated}} == true"
  defer-load
>
  <template>
    <dl class="kpi-summary">
      <dt>Orders</dt>
      <dd>{{data:totalOrders}}</dd>
      <dt>Total Revenue</dt>
      <dd>${{data:revenue}}</dd>
    </dl>
  </template>
</n-content-template>
```
