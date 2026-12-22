```html
<ul>
  <n-content-repeat>
    <script type="application/json">
      ["one", "two", "three"]
    </script>
    <template>
      <li>{{data:item}}</li>
    </template>
  </n-content-repeat>
</ul>
```