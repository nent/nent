Set `visit="optional"` so a prompt never interrupts normal navigation to the parent view, while still allowing visitors to open it on demand via `<n-view-link>` and return seamlessly with `<n-view-link-next>`.

```html
<n-views>
  <n-view path="/editor" page-title="Editor">
    <n-view-prompt
      path="/editor/shortcuts"
      page-title="Keyboard Shortcuts"
      visit="optional"
      content-src="/partials/editor-shortcuts.html"
    >
      <footer>
        <n-view-link-next text="Return to Editor" link-class="btn"></n-view-link-next>
      </footer>
    </n-view-prompt>

    <section slot="content">
      <header>
        <h1>Document Editor</h1>
        <n-view-link path="/editor/shortcuts">View Keyboard Shortcuts</n-view-link>
      </header>
      <textarea rows="10" placeholder="Start writing..."></textarea>
    </section>
  </n-view>
</n-views>
```
