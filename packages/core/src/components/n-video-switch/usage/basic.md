Add `<n-video-switch>` to any page to let users toggle the video autoplay preference. Use `input-id` to associate a `<label>`, `input-class` to style the rendered `<input type="checkbox">`, and `data-provider` to configure where the preference is persisted (default `storage`).

```html
<n-data></n-data>

<label for="video-autoplay">
  <n-video-switch
    input-id="video-autoplay"
    input-class="form-check-input"
    data-provider="storage">
  </n-video-switch>
  Autoplay Videos
</label>
```
