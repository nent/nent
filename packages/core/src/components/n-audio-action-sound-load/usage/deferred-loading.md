Add `defer-load` to avoid fetching large voice-over files until a user explicitly requests them. Trigger the load declaratively inside `<n-action-activator>` or programmatically via `sendAction()`.

```html
<n-audio></n-audio>

<!-- Fetch and play an audio description only when requested -->
<n-action-activator target-event="click" once>
  <n-audio-action-sound-load
    track-id="audio-description"
    src="/audio/long-audio-description.mp3"
    mode="play"
    discard="route"
    defer-load>
  </n-audio-action-sound-load>
  <button type="button">Listen to Audio Description</button>
</n-action-activator>
```

```html
<!-- Or trigger loading programmatically from JavaScript -->
<n-audio-action-sound-load
  id="epilogue-vo"
  track-id="epilogue-vo"
  src="/audio/epilogue.mp3"
  mode="load"
  discard="none"
  defer-load>
</n-audio-action-sound-load>

<script>
  const clip = document.getElementById('epilogue-vo')
  clip.sendAction()
</script>
```
