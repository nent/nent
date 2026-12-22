Place `<n-audio-action-sound>` inside an `<n-action-activator>` to play or control sound effects and voice-over tracks loaded into `<n-audio>`.

```html
<n-audio></n-audio>
<n-audio-action-sound-load
  track-id="chime"
  src="/audio/chime.mp3"
  mode="load">
</n-audio-action-sound-load>

<n-action-activator target-event="click">
  <n-audio-action-sound command="start" track-id="chime"></n-audio-action-sound>
  <button type="button">Play Sound Effect</button>
</n-action-activator>

<n-action-activator target-event="click">
  <n-audio-action-sound command="pause"></n-audio-action-sound>
  <button type="button">Pause Audio</button>
</n-action-activator>

<n-action-activator target-event="click">
  <n-audio-action-sound command="resume"></n-audio-action-sound>
  <button type="button">Resume Audio</button>
</n-action-activator>

<n-action-activator target-event="click">
  <n-action topic="audio" command="stop"></n-action>
  <button type="button">Stop All Audio</button>
</n-action-activator>
```
