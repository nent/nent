Use data tokens inside `src` to load locale-, user-, or tier-specific partials dynamically, and add `resolve-tokens` to interpolate tokens inside the fetched HTML and re-render whenever session data changes.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<!-- Fetch only once a plan tier exists, and resolve tokens inside the partial -->
<n-content-include
  src="/partials/plans/{{session:tier}}.html"
  when="{{session:tier}}"
  resolve-tokens
></n-content-include>
```

#### `/partials/plans/pro.html`

```html
<section class="plan-summary">
  <h2>Welcome, {{session:name?Valued Customer}}</h2>
  <p>Your active tier is <strong>{{session:tier}}</strong>.</p>
</section>
```
