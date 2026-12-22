Define multiple tracks with unique `track-id` values to queue sequential non-looping tracks (`mode="queue"`) or preload selectable themes (`mode="load"`) that users can switch between interactively.

```html
<n-audio></n-audio>

<!-- Sequential intro followed by looping main theme via the music queue -->
<n-audio-action-music-load
  track-id="intro-fanfare"
  src="/audio/intro-fanfare.mp3"
  mode="queue"
  discard="next">
</n-audio-action-music-load>

<n-audio-action-music-load
  track-id="main-loop"
  src="/audio/main-loop.mp3"
  mode="queue"
  discard="none"
  loop>
</n-audio-action-music-load>

<!-- Additional preloaded themes for manual switching -->
<n-audio-action-music-load
  track-id="calm-piano"
  src="/audio/calm-piano.mp3"
  mode="load"
  discard="none"
  loop>
</n-audio-action-music-load>

<n-audio-action-music-load
  track-id="upbeat-synth"
  src="/audio/upbeat-synth.mp3"
  mode="load"
  discard="none"
  loop>
</n-audio-action-music-load>

<div role="group" aria-label="Select soundtrack">
  <n-action-activator target-event="click">
    <n-audio-action-music command="start" track-id="calm-piano"></n-audio-action-music>
    <button type="button">Calm Piano</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-audio-action-music command="start" track-id="upbeat-synth"></n-audio-action-music>
    <button type="button">Upbeat Synth</button>
  </n-action-activator>
</div>
```
