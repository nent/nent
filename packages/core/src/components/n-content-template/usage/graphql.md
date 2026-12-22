Add the `graphql` attribute to `POST` a GraphQL query placed inside a child `<script>` tag to the `src` endpoint, optionally transforming the JSON response with a JSONata `filter`.

```html
<n-content-template
  graphql
  src="https://content.io/graphql"
  filter="$sum(data.cart.items.(cost*count))"
>
  <script type="application/graphql">
    query {
      cart {
        items {
          count
          cost
        }
      }
    }
  </script>
  <template>
    Total: {{data:item}}
  </template>
</n-content-template>
```

#### GraphQL Response

```json
{
  "data": {
    "cart": [
      {
        "items": [
          {
            "count": 3,
            "cost": 5
          },
          {
            "count": 3,
            "cost": 8
          }
        ],
        "effective": "2022-06-01"
      }
    ]
  }
}
```

#### Filtered Result

The JSONata `filter` expression reduces the response above to `39`, which renders inside `<template>` as:

```html
Total: 39
```
