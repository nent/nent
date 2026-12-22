Pause a video at a mid-roll checkpoint to reveal an interactive quiz or CTA, and pass structured JSON payloads using a child `<script type="application/json">` tag.

```html
<n-elements></n-elements>

<n-presentation>
  <n-video videojs-version="10.10.0">
    <video-player>
      <video-skin>
        <video src="/media/interactive-demo.mp4" playsinline></video>
      </video-skin>
    </video-player>
  </n-video>

  <div id="checkpoint-card" hidden>
    <h3>Quick Checkpoint</h3>
    <p>Ready to continue to the second half?</p>
    <n-action-activator activate="on-element-event">
      <button type="button">Resume Video</button>
      <n-action
        topic="elements"
        command="set-attribute"
        data-selector="#checkpoint-card"
        data-attribute="hidden"
        data-value="">
      </n-action>
      <n-action topic="video" command="resume"></n-action>
    </n-action-activator>
  </div>

  <!-- Pause video and reveal checkpoint at 15 seconds -->
  <n-presentation-action
    time="15"
    topic="video"
    command="pause">
  </n-presentation-action>

  <n-presentation-action
    time="15"
    topic="elements"
    command="remove-attribute">
    <script type="application/json">
      {
        "selector": "#checkpoint-card",
        "attribute": "hidden"
      }
    </script>
  </n-presentation-action>
</n-presentation>
```
