Fetch a JSON array from an API or static file using `items-src`. Combine with `defer-load` inside [`<n-view>`](/components/n-view) routes so the request only runs when the view activates, and add `cache-items` when filtering or re-rendering static datasets across reactive data updates without re-fetching.

```html
<n-content-repeat items-src="/data/team.json" defer-load cache-items>
  <template>
    <article class="member-card">
      <h3>{{data:name}}</h3>
      <p>{{data:role?Contributor}}</p>
      <a href="/team/{{data:slug}}">View Profile</a>
    </article>
  </template>
</n-content-repeat>
```
