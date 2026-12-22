Add the `graphql` attribute to `POST` a GraphQL query from a child `<script>` tag to the `src` endpoint. Use `filter` with a JSONata expression to extract or aggregate fields from the GraphQL JSON response (access scalar filter results via `{{data:item}}`).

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
    Total: ${{data:item}}
  </template>
</n-content-template>
```

#### Example GraphQL Response

```json
{
  "data": {
    "cart": [
      {
        "items": [
          { "count": 3, "cost": 5 },
          { "count": 3, "cost": 8 }
        ],
        "effective": "2022-06-01"
      }
    ]
  }
}
```

#### Rendered Output

The JSONata `filter` reduces the response above to `39`, which renders inside `<template>` as:

```html
Total: $39
```
