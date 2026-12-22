Wrap a native `<video>` (or compatible media player element) inside `<n-video>` to drive `<n-presentation>` timed elements and control playback through the `video` action topic (`play`, `pause`, `resume`, `mute`).

```html
<n-elements></n-elements>

<n-presentation>
  <n-video ready-event="canplay">
    <video controls crossorigin="anonymous">
      <source
        src="/media/lightshow.webm"
        type="video/webm" />
    </video>
  </n-video>

  <div hidden n-in-time="0" n-out-time="3" class="fade-in">
    <h3>First</h3>
    <p>This content appears for the first 3 seconds.</p>
  </div>
  <div hidden n-in-time="3" n-out-time="6" class="fade-in">
    <h3>Then...</h3>
    <p>This content appears from 3 to 6 seconds.</p>
  </div>
  <div hidden n-in-time="6" n-out-time="10" class="fade-in">
    <h3>Finally...</h3>
    <p>This content shows until the end.</p>
  </div>
</n-presentation>

<n-action-activator target-event="click">
  <n-action topic="video" command="pause"></n-action>
  <button type="button">Pause Video</button>
</n-action-activator>
```
