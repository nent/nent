Control playback declaratively from anywhere on the page using `<n-action topic="video">` with the `play`, `pause`, `resume`, and `mute` commands.

```html
<n-video videojs-version="10.10.0">
  <video-player>
    <video-skin>
      <video src="/media/product-tour.mp4" playsinline></video>
    </video-skin>
  </video-player>
</n-video>

<div class="controls">
  <n-action-activator activate="on-element-event" target-event="click">
    <button type="button">Play</button>
    <n-action topic="video" command="play"></n-action>
  </n-action-activator>

  <n-action-activator activate="on-element-event" target-event="click">
    <button type="button">Pause</button>
    <n-action topic="video" command="pause"></n-action>
  </n-action-activator>

  <n-action-activator activate="on-element-event" target-event="click">
    <button type="button">Mute</button>
    <n-action topic="video" command="mute">
      <script type="application/json">{ "value": true }</script>
    </n-action>
  </n-action-activator>

  <n-action-activator activate="on-element-event" target-event="click">
    <button type="button">Unmute</button>
    <n-action topic="video" command="mute">
      <script type="application/json">{ "value": false }</script>
    </n-action>
  </n-action-activator>
</div>
```
