Customize document `<title>` and SEO `<meta>` tags per route with `page-title`, `page-description`, `page-keywords`, and `page-robots`, and override the router's default CSS `transition` or `scroll-top-offset` on individual views.

```html
<n-app
  app-title="Acme Docs"
  app-description="Declarative web application toolkit"
></n-app>

<n-views transition="fade-in" scroll-top-offset="64">
  <!-- Sets title to "Release Notes | Acme Docs" and updates meta description/keywords -->
  <n-view
    path="/releases"
    page-title="Release Notes"
    page-description="Latest improvements, bug fixes, and breaking changes."
    page-keywords="releases,changelog,updates"
    page-robots="all"
    transition="slide-up"
  >
    <h1>Release Notes</h1>
    <p>Everything new in the latest release.</p>
  </n-view>

  <!-- Excludes internal/preview pages from search engine indexing -->
  <n-view
    path="/preview"
    page-title="Internal Preview"
    page-robots="noindex"
    scroll-top-offset="0"
  >
    <h1>Internal Preview</h1>
    <p>This route sets meta robots to noindex.</p>
  </n-view>
</n-views>
```
