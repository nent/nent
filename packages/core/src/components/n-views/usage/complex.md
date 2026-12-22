Build a full application shell with a sticky header by setting `scroll-top-offset` to the header height, a global `transition` animation class, and the built-in `not-found` fallback slot for unmatched URLs.

```html
<n-views
  scroll-top-offset="64"
  transition="fade-in"
  not-found
>
  <header style="position: sticky; top: 0; height: 64px;">
    <nav aria-label="Main">
      <n-view-link path="/home" exact>Home</n-view-link>
      <n-view-link path="/projects">Projects</n-view-link>
      <n-view-link path="/settings">Settings</n-view-link>
    </nav>
  </header>

  <main>
    <n-view path="/home" page-title="Home" exact>
      <h1>Dashboard</h1>
      <p>Your recent activity and shortcuts.</p>
    </n-view>

    <n-view path="/projects" page-title="Projects">
      <section slot="content">
        <h1>Projects</h1>
        <p>Select a project to inspect details.</p>
      </section>
      <n-view path="/projects/new" page-title="New Project">
        <h1>Create a Project</h1>
      </n-view>
    </n-view>

    <n-view path="/settings" page-title="Settings">
      <h1>Settings</h1>
      <p>Manage workspace preferences.</p>
    </n-view>
  </main>

  <section slot="not-found">
    <h1>Page Not Found</h1>
    <p>That route does not exist in this workspace.</p>
    <n-view-link path="/home">Return to Dashboard</n-view-link>
  </section>
</n-views>
```
