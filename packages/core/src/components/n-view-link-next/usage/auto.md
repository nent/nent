Omit `text` to automatically display the next route's `page-title` as the link label. Inside nested views, `<n-view-link-next>` steps through siblings in DOM order and returns to the parent view from the final step.

```html
<n-views>
  <n-view path="/tutorial" page-title="Tutorial Overview">
    <n-view path="/tutorial/step-1" page-title="Step 1: Install">
      <h1>Step 1: Install</h1>
      <p>Install the package and import the module.</p>
      <!-- Automatically renders: "Step 2: Configure" -->
      <n-view-link-next link-class="btn-next"></n-view-link-next>
    </n-view>

    <n-view path="/tutorial/step-2" page-title="Step 2: Configure">
      <h1>Step 2: Configure</h1>
      <p>Add your routes inside &lt;n-views&gt;.</p>
      <!-- Last sibling: automatically links back to "Tutorial Overview" -->
      <n-view-link-next link-class="btn-next"></n-view-link-next>
    </n-view>
  </n-view>
</n-views>
```
