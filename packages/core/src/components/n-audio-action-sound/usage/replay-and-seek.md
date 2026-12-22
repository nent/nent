Provide replay, pause, resume, seek, and stop controls for longer voice-over clips. Keep `discard="none"` on the loader when users should be able to replay the clip after it finishes.

```html
<n-audio></n-audio>

<n-audio-action-sound-load
  track-id="tour-guide"
  src="/audio/tour-guide.mp3"
  mode="load"
  discard="none">
</n-audio-action-sound-load>

<div role="group" aria-label="Narration controls">
  <n-action-activator target-event="click">
    <n-audio-action-sound command="start" track-id="tour-guide"></n-audio-action-sound>
    <button type="button">Play / Replay</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-audio-action-sound command="pause"></n-audio-action-sound>
    <button type="button">Pause</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-audio-action-sound command="resume"></n-audio-action-sound>
    <button type="button">Resume</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-audio-action-sound command="seek" track-id="tour-guide" value="0"></n-audio-action-sound>
    <button type="button">Restart from 0:00</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-action topic="audio" command="stop"></n-action>
    <button type="button">Stop All Audio</button>
  </n-action-activator>
</div>
```
