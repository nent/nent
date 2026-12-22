Set `src` to fetch and render a remote `.md` file. Combine with `defer-load` to avoid fetching off-screen or inactive route content upfront, or add `no-cache` when you want updates on every data or route change.

```html
<n-content-markdown src="/docs/changelog.md"></n-content-markdown>
```

#### Lazy-Loading Inside a Route View

When nested inside [`<n-view>`](/components/n-view) or [`<n-view-prompt>`](/components/n-view-prompt), `defer-load` is removed automatically when the route activates.

```html
<n-views>
  <n-view path="/guide" page-title="Guide">
    <n-content-markdown
      src="/docs/guide.md"
      defer-load
    ></n-content-markdown>
  </n-view>
</n-views>
```

#### Triggering a Deferred Load Programmatically

Remove `defer-load` from JavaScript to start fetching on demand:

```html
<n-content-markdown
  id="release-notes"
  src="/docs/release-notes.md"
  defer-load
></n-content-markdown>

<script>
  document
    .querySelector('#release-notes')
    .removeAttribute('defer-load')
</script>
```
