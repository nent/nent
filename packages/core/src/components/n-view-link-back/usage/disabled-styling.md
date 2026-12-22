When the active route has no previous sibling or parent (for example, the first top-level route), `<n-view-link-back>` renders its inner anchor with `href=""`. Use a CSS attribute selector to visually disable or hide it cleanly.

```html
<style>
  .back-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.5rem 0.9rem;
    border: 1px solid #cbd5e1;
    border-radius: 0.375rem;
    text-decoration: none;
  }

  /* Visually disable when there is no previous route */
  n-view-link-back a[href=''] {
    opacity: 0.4;
    pointer-events: none;
    cursor: default;
  }
</style>

<n-views>
  <header>
    <n-view-link-back text="Back" link-class="back-btn">
      <span slot="start" aria-hidden="true">&larr;</span>
    </n-view-link-back>
  </header>

  <n-view path="/" page-title="Home" exact>
    <h1>Home</h1>
  </n-view>
  <n-view path="/details" page-title="Details">
    <h1>Details</h1>
  </n-view>
</n-views>
```
