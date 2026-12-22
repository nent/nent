Provide inline JSON data to a template using a child `<script type="application/json">` tag.

```html
<n-content-template>
  <script type="application/json">
    {
      "name": "Stella",
      "age": 35
    }
  </script>
  <template>
    <h1>{{data:name}} is {{data:age}}</h1>
  </template>
</n-content-template>
```
