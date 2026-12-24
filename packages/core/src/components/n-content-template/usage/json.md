Provide structured inline JSON data via a child `<script type="application/json">` tag and bind top-level or nested properties with `{{data:...}}` tokens—including optional fallback values using `?default`.

```html live
<n-content-template>
  <script type="application/json">
    {
      "name": "Stella",
      "age": 35,
      "team": {
        "department": "Engineering"
      }
    }
  </script>
  <template>
    <article class="profile-card">
      <h4>{{data:name}} ({{data:age}})</h4>
      <p class="mb-1">Department: {{data:team.department}}</p>
      <p class="mb-0">Title: {{data:team.title?Team Member}}</p>
    </article>
  </template>
</n-content-template>
```
