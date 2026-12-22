Render checkboxes to toggle global audio on/off (`setting="enabled"`, the default) or mute/unmute active playback (`setting="muted"`). Include `<n-data>` with `<n-data-storage>` to persist both preferences across visits.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>
<n-audio></n-audio>

<div class="audio-preferences">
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
</div>
```
