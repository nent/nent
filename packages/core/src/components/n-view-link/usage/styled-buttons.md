Pass CSS utility or component classes to the rendered `<a>` via `link-class`, and nest icons, labels, or badges inside the default slot to build styled button and card links.

```html
<div class="cta-group">
  <n-view-link
    path="/getting-started"
    link-class="btn btn-primary"
    title="Start the quick-start tutorial"
  >
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
      <path d="M3 2l10 6-10 6V2z" fill="currentColor" />
    </svg>
    <span>Get Started</span>
  </n-view-link>

  <n-view-link
    path="/releases"
    link-class="btn btn-outline"
    active-class="btn-active"
  >
    <span>What&rsquo;s New</span>
    <span class="badge">v1</span>
  </n-view-link>
</div>
```
