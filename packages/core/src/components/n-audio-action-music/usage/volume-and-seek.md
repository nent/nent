Use `command="volume"` with values from `0` to `1` to offer volume presets (such as ducking background music during dialogue), and `command="seek"` with a `track-id` and timestamp in seconds to jump within the active track.

```html
<n-audio></n-audio>

<n-audio-action-music-load
  track-id="score"
  src="/audio/full-score.mp3"
  mode="play"
  discard="none"
  loop>
</n-audio-action-music-load>

<!-- Volume presets (0 = silent, 1 = full volume) -->
<div role="group" aria-label="Volume presets">
  <n-action-activator target-event="click">
    <n-audio-action-music command="volume" value="0.2"></n-audio-action-music>
    <button type="button">Quiet (20%)</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-audio-action-music command="volume" value="0.6"></n-audio-action-music>
    <button type="button">Medium (60%)</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-audio-action-music command="volume" value="1"></n-audio-action-music>
    <button type="button">Full (100%)</button>
  </n-action-activator>
</div>

<!-- Seek to named chapters in the active track (seconds) -->
<div role="group" aria-label="Chapters">
  <n-action-activator target-event="click">
    <n-audio-action-music command="seek" track-id="score" value="0"></n-audio-action-music>
    <button type="button">Intro (0:00)</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-audio-action-music command="seek" track-id="score" value="45"></n-audio-action-music>
    <button type="button">Chorus (0:45)</button>
  </n-action-activator>
</div>
```
