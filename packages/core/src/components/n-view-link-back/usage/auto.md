Omit `text` to display the previous sibling or parent route's `page-title` automatically. On the first child view, `<n-view-link-back>` links back up to the parent `<n-view>`.

```html
<n-views>
  <n-view path="/guide" page-title="Guide Overview">
    <section slot="content">
      <h1>Guide Overview</h1>
      <n-view-link path="/guide/basics">Start with Basics</n-view-link>
    </section>

    <n-view path="/guide/basics" page-title="Basics">
      <!-- First sibling: links back to "Guide Overview" -->
      <n-view-link-back link-class="back-link"></n-view-link-back>
      <h1>Basics</h1>
    </n-view>

    <n-view path="/guide/advanced" page-title="Advanced">
      <!-- Second sibling: links back to "Basics" -->
      <n-view-link-back link-class="back-link"></n-view-link-back>
      <h1>Advanced</h1>
    </n-view>
  </n-view>
</n-views>
```
