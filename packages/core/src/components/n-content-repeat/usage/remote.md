Fetch a JSON array from an API or static file using `items-src`. Combine with `defer-load` inside [`<n-view>`](/components/n-view) routes so the request only runs when the view activates.

```html
<n-content-repeat items-src="/data/team.json" defer-load>
  <template>
    <article class="member-card">
      <h3>{{data:name}}</h3>
      <p>{{data:role?Contributor}}</p>
      <a href="/team/{{data:slug}}">View Profile</a>
    </article>
  </template>
</n-content-repeat>
```
