Display a checkbox that lets users toggle global audio (`setting="enabled"`, the default) or mute/unmute active audio (`setting="muted"`). The preference is persisted using the configured `data-provider` (default `storage`).

```html
<n-data></n-data>
<n-audio></n-audio>

<label for="audio-enabled">
  <n-audio-switch
    input-id="audio-enabled"
    input-class="form-check-input"
    setting="enabled"
    data-provider="storage">
  </n-audio-switch>
  Enable Audio
</label>

<label for="audio-muted">
  <n-audio-switch
    input-id="audio-muted"
    input-class="form-check-input"
    setting="muted">
  </n-audio-switch>
  Mute Audio
</label>
```
