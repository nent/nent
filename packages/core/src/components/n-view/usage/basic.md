Define top-level and nested child routes with `<n-view>` inside `<n-views>`. Add `exact` to the root `/` view so it does not stay active on other paths.

```html
<n-views>
  <nav aria-label="Primary">
    <n-view-link path="/" exact>Home</n-view-link>
    <n-view-link path="/company">Company</n-view-link>
  </nav>

  <n-view path="/" page-title="Home" exact>
    <h1>Welcome</h1>
    <p>Only visible on the exact root route.</p>
  </n-view>

  <n-view path="/company" page-title="Company">
    <section slot="content">
      <h1>About Our Company</h1>
      <p>Choose a section below to learn more.</p>
      <n-view-link path="/company/team">Meet the Team</n-view-link>
      <n-view-link path="/company/locations">Locations</n-view-link>
    </section>

    <n-view path="/company/team" page-title="Team">
      <h1>Our Team</h1>
      <p>Engineers and designers building declarative web apps.</p>
    </n-view>

    <n-view path="/company/locations" page-title="Locations">
      <h1>Locations</h1>
      <p>Offices in Austin, London, and Tokyo.</p>
    </n-view>
  </n-view>
</n-views>
```
