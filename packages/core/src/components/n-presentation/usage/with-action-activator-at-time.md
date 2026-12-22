Use `<n-action-activator activate="at-time-end">` inside `<n-presentation>` to trigger actions when the presentation timer or video completes.

```html
<n-elements></n-elements>

<n-presentation>
  <n-video ready-event="canplay">
    <video controls>
      <source src="/media/intro.mp4" type="video/mp4" />
    </video>
  </n-video>
  <div id="animation">Thanks for watching!</div>
  <n-action-activator activate="at-time-end">
    <n-action
      topic="elements"
      command="add-classes"
      data-selector="#animation"
      data-classes="fadeIn">
    </n-action>
  </n-action-activator>
</n-presentation>
```

> ℹ️ Note: The `at-time-end` activation strategy fires when the timer duration elapses or the video playback ends.
