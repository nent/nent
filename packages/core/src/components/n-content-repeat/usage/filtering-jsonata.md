Use the `filter` attribute with a [JSONata](https://try.jsonata.org) query to filter, sort, and reshape a JSON API response before rendering each item. Because `filter` also resolves [`<n-data>`](/components/n-data) tokens, you can drive live filtering from session or storage state when paired with `no-cache`.

#### Filtering, Sorting, and Projecting from a JSON API

```html
<n-content-repeat
  items-src="/api/catalog.json"
  filter="products[inStock = true]^(price).{ 'title': name, 'cost': price, 'category': category }"
>
  <template>
    <article class="product-card">
      <h3>{{data:title}}</h3>
      <span class="category">{{data:category}}</span>
      <strong class="price">${{data:cost}}</strong>
    </article>
  </template>
</n-content-repeat>
```

#### Dynamic Filtering with Data Tokens

Include a provider token inside `filter` and add `no-cache` so changing `session:category` re-filters the list automatically:

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<n-content-repeat
  items-src="/api/catalog.json"
  filter="products[category = '{{session:category?all}}' or '{{session:category?all}}' = 'all']^(name)"
  no-cache
>
  <template>
    <div class="product-row">
      <span>{{data:name}}</span>
      <span>${{data:price}}</span>
    </div>
  </template>
</n-content-repeat>
```
