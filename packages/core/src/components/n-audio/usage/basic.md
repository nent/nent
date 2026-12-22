Add a single `<n-audio>` element near the root of your page to run the audio engine headlessly in the background while companion loader and action elements manage playback.

```html
<!-- Global headless audio engine (include once per page) -->
<n-audio></n-audio>

<!-- Preload a looping background track and a reusable UI chime -->
<n-audio-action-music-load
  track-id="ambient"
  src="/audio/ambient-loop.mp3"
  mode="load"
  discard="none"
  loop>
</n-audio-action-music-load>

<n-audio-action-sound-load
  track-id="chime"
  src="/audio/chime.mp3"
  mode="load"
  discard="none">
</n-audio-action-sound-load>

<!-- Trigger playback from user interactions -->
<n-action-activator target-event="click">
  <n-audio-action-music command="start" track-id="ambient"></n-audio-action-music>
  <button type="button">Start Soundtrack</button>
</n-action-activator>

<n-action-activator target-event="click">
  <n-audio-action-sound command="start" track-id="chime"></n-audio-action-sound>
  <button type="button">Play Chime</button>
</n-action-activator>
```
