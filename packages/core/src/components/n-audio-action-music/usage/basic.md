Place `<n-audio-action-music>` inside an `<n-action-activator>` to control background music managed by `<n-audio>`. Supported commands are `start`, `pause`, `resume`, `mute`, `volume`, and `seek`.

```html
<n-audio></n-audio>
<n-audio-action-music-load
  track-id="theme"
  src="/audio/theme.mp3"
  mode="load"
  loop>
</n-audio-action-music-load>

<n-action-activator target-event="click">
  <n-audio-action-music command="start" track-id="theme"></n-audio-action-music>
  <button type="button">Play Music</button>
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
  <n-audio-action-music command="volume" value="0.5"></n-audio-action-music>
  <button type="button">50% Volume</button>
</n-action-activator>

<n-action-activator target-event="click">
  <n-audio-action-music command="seek" track-id="theme" value="30"></n-audio-action-music>
  <button type="button">Skip to 0:30</button>
</n-action-activator>
```

> ℹ️ Note: To stop all active audio tracks completely, use `<n-action topic="audio" command="stop"></n-action>` inside an `<n-action-activator>`.
