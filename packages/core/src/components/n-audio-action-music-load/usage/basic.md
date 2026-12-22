Preload a looping background track in a view (`mode="load"`) so it buffers immediately without interrupting playback, then start it on demand with `<n-audio-action-music>`.

```html
<n-audio></n-audio>

<n-audio-action-music-load
  track-id="ambient-bg"
  src="/audio/ambient-loop.mp3"
  mode="load"
  discard="route"
  loop>
</n-audio-action-music-load>

<n-action-activator target-event="click">
  <n-audio-action-music command="start" track-id="ambient-bg"></n-audio-action-music>
  <button type="button">Start Background Music</button>
</n-action-activator>

<!-- Set an initial playback volume on render -->
<n-action-activator activate="on-render" once>
  <n-audio-action-music command="volume" value="0.6"></n-audio-action-music>
</n-action-activator>
```
