Use `<n-content>` inside reusable HTML fragments or micro-pages fetched by [`<n-content-include>`](/components/n-content-include) to keep the primary markup clearly delineated without adding an extra CSS layout container.

#### `/pages/dashboard.html`

```html
<section class="dashboard-grid">
  <aside class="sidebar">
    <n-content-include src="/partials/release-notes.html"></n-content-include>
  </aside>
  <div class="workspace">
    <!-- Dashboard content -->
  </div>
</section>
```

#### `/partials/release-notes.html`

```html
<n-content>
  <article class="release-card">
    <h2>What's New</h2>
    <ul>
      <li>Faster route transitions</li>
      <li>Improved markdown syntax highlighting</li>
    </ul>
  </article>
</n-content>
```
