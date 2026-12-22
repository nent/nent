Wrap `<n-audio-action-music>` inside `<n-action-activator target-event="click">` to build declarative transport controls (play, pause, resume, mute, and unmute) for a preloaded music track.

```html
<n-audio></n-audio>

<n-audio-action-music-load
  track-id="theme"
  src="/audio/theme.mp3"
  mode="load"
  discard="none"
  loop>
</n-audio-action-music-load>

<div role="group" aria-label="Music controls">
  <n-action-activator target-event="click">
    <n-audio-action-music command="start" track-id="theme"></n-audio-action-music>
    <button type="button">Play</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-audio-action-music command="pause"></n-audio-action-music>
    <button type="button">Pause</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-audio-action-music command="resume"></n-audio-action-music>
    <button type="button">Resume</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-audio-action-music command="mute" value="true"></n-audio-action-music>
    <button type="button">Mute</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-audio-action-music command="mute" value="false"></n-audio-action-music>
    <button type="button">Unmute</button>
  </n-action-activator>
</div>
```
