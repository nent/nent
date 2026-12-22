Use `<n-audio-action-sound-load>` to preload sound effects (`mode="load"`) or automatically play a voice-over track (`mode="play"`) when a view or page renders.

```html
<n-audio></n-audio>

<!-- Play a voice-over track automatically and discard it on route change -->
<n-audio-action-sound-load
  track-id="intro-narration"
  src="/audio/intro-voiceover.mp3"
  mode="play"
  discard="route">
</n-audio-action-sound-load>

<!-- Preload a UI sound effect so it plays instantly on click -->
<n-audio-action-sound-load
  track-id="button-click"
  src="/audio/click.mp3"
  mode="load"
  discard="none">
</n-audio-action-sound-load>

<n-action-activator target-event="click">
  <n-audio-action-sound command="start" track-id="button-click"></n-audio-action-sound>
  <button type="button">Confirm</button>
</n-action-activator>
```
