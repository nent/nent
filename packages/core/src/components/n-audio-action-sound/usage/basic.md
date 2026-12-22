Trigger UI sound effects on element clicks by placing `<n-audio-action-sound>` inside `<n-action-activator activate="on-element-event">`. Use `discard="none"` on `<n-audio-action-sound-load>` so the clip remains loaded for repeated clicks.

```html
<n-audio></n-audio>

<n-audio-action-sound-load
  track-id="ui-click"
  src="/audio/click.mp3"
  mode="load"
  discard="none">
</n-audio-action-sound-load>

<n-action-activator activate="on-element-event" target-event="click">
  <n-audio-action-sound command="start" track-id="ui-click"></n-audio-action-sound>
  <button type="button">Confirm Action</button>
</n-action-activator>
```
