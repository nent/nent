Preload a reusable UI sound effect once with `mode="load"` and `discard="none"` so it stays in memory across clicks and route changes, ready to fire instantly from any `<n-audio-action-sound>`.

```html
<n-audio></n-audio>

<!-- Keep loaded in memory so every button click plays with zero delay -->
<n-audio-action-sound-load
  track-id="button-click"
  src="/audio/click.mp3"
  mode="load"
  discard="none">
</n-audio-action-sound-load>

<n-action-activator target-event="click">
  <n-audio-action-sound command="start" track-id="button-click"></n-audio-action-sound>
  <button type="button">Save Changes</button>
</n-action-activator>

<n-action-activator target-event="click">
  <n-audio-action-sound command="start" track-id="button-click"></n-audio-action-sound>
  <button type="button">Submit Form</button>
</n-action-activator>
```
