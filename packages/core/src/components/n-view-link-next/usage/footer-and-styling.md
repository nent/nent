Place `<n-view-link-next>` in a shared footer inside `<n-views>` to track the active route automatically. Style the button with `link-class`, and target `a[href=""]` in CSS to disable or hide the control on the final top-level route where no next route exists.

```html
<style>
  .pager-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    border: 1px solid #cbd5e1;
    border-radius: 0.375rem;
    text-decoration: none;
  }

  /* Style or hide when no next route is available */
  n-view-link-next a[href=''] {
    opacity: 0.4;
    pointer-events: none;
  }
</style>

<n-views>
  <main>
    <n-view path="/" page-title="Introduction" exact>
      <h1>Introduction</h1>
    </n-view>
    <n-view path="/setup" page-title="Setup">
      <h1>Setup</h1>
    </n-view>
    <n-view path="/deploy" page-title="Deploy">
      <h1>Deploy</h1>
    </n-view>
  </main>

  <footer class="doc-pager">
    <n-view-link-next link-class="pager-btn">
      <span slot="end" aria-hidden="true">&rarr;</span>
    </n-view-link-next>
  </footer>
</n-views>
```
