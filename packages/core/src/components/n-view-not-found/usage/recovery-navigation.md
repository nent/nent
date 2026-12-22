Help visitors recover from broken links by combining `<n-view-link>`, a browser-history back button via `<n-action-activator>`, and a full site directory rendered with `<n-view-link-list mode="tree">`.

```html
<n-views>
  <n-view path="/" page-title="Home" exact>
    <h1>Home</h1>
  </n-view>
  <n-view path="/guides" page-title="Guides">
    <n-view path="/guides/start" page-title="Quick Start"></n-view>
    <n-view path="/guides/faq" page-title="FAQ"></n-view>
  </n-view>

  <n-view-not-found page-title="We Couldn't Find That Page">
    <section class="not-found">
      <h1>Page Not Found</h1>
      <p>That link may have moved or expired. Try one of these options:</p>

      <div class="actions">
        <n-action-activator activate="on-element-event">
          <button type="button">Go Back</button>
          <n-action topic="navigation" command="back"></n-action>
        </n-action-activator>

        <n-view-link path="/" link-class="btn-primary">Go Home</n-view-link>
      </div>

      <h2>Explore Available Pages</h2>
      <n-view-link-list mode="tree" exclude-root></n-view-link-list>
    </section>
  </n-view-not-found>
</n-views>
```
