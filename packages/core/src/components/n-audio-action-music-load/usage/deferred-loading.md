Use `defer-load` to prevent large music files from downloading on initial page render, then load and play them only when the user interacts with a control or reaches a specific state.

```html
<n-audio></n-audio>

<!-- Defer fetching until the button is clicked -->
<n-action-activator target-event="click" once>
  <n-audio-action-music-load
    track-id="bonus-track"
    src="/audio/bonus-high-res.mp3"
    mode="play"
    discard="none"
    loop
    defer-load>
  </n-audio-action-music-load>
  <button type="button">Load &amp; Play Bonus Soundtrack</button>
</n-action-activator>
```

You can also trigger a deferred loader programmatically with `sendAction()` or by toggling `deferLoad`:

```html
<n-audio-action-music-load
  id="lazy-theme"
  track-id="lazy-theme"
  src="/audio/lazy-theme.mp3"
  mode="load"
  loop
  defer-load>
</n-audio-action-music-load>

<script>
  const loader = document.getElementById('lazy-theme')
  // Load only when audio is explicitly requested
  loader.sendAction()
</script>
```
