Add `<n-video-switch>` to any page or settings menu to let users toggle the video autoplay preference. Use `input-id` to associate a `<label>`, `input-class` to style the rendered `<input type="checkbox">`, and `data-provider` to choose where the `'autoplay'` preference is persisted (default `storage`).

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>

<label for="video-autoplay">
  <n-video-switch
    input-id="video-autoplay"
    input-class="form-check-input"
    data-provider="storage">
  </n-video-switch>
  Autoplay Videos
</label>
```
