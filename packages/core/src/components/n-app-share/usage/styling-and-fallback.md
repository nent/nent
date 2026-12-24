Style `<n-app-share>` directly as an inline-flex host element, and progressively enhance unsupported desktop browsers by falling back to `navigator.clipboard.writeText()` (or hiding the button) when `navigator.share` is unavailable.

```html
<style>
  .share-chip {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.45rem 0.9rem;
    border: 1px solid #cbd5e1;
    border-radius: 999px;
    background: #f8fafc;
    font: inherit;
  }

  .share-chip:hover {
    background: #e2e8f0;
  }

  .share-chip:focus-visible {
    outline: 2px solid #2563eb;
    outline-offset: 2px;
  }
</style>

<n-app-share
  id="page-share"
  class="share-chip"
  role="button"
  tabindex="0"
  headline="NENT Documentation"
  text="Declarative HTML web components."
>
  <span id="share-label">Share</span>
</n-app-share>

<script>
  const shareEl = document.getElementById('page-share')
  const label = document.getElementById('share-label')

  // Provide a clipboard fallback on desktop browsers without navigator.share
  if (!navigator.share) {
    label.textContent = 'Copy Link'
    shareEl.addEventListener('click', async () => {
      await navigator.clipboard?.writeText(shareEl.url || window.location.href)
      label.textContent = 'Copied!'
      setTimeout(() => (label.textContent = 'Copy Link'), 2000)
    })
  }
</script>
```
