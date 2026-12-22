Use `<n-action-activator activate="at-time-end">` inside `<n-presentation>` to trigger one or more end-of-presentation actions when a Video.js 10 video or timer completes — such as revealing an end-card CTA and recording completion in storage.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>
<n-elements></n-elements>

<n-presentation>
  <n-video videojs-version="10.10.0">
    <video-player>
      <video-skin>
        <video src="/media/intro.mp4" playsinline></video>
      </video-skin>
    </video-player>
  </n-video>

  <div id="end-card" hidden>
    <h3>Thanks for watching!</h3>
    <n-view-link path="/next-lesson">Continue</n-view-link>
  </div>

  <n-action-activator activate="at-time-end">
    <n-action
      topic="elements"
      command="remove-attribute"
      data-selector="#end-card"
      data-attribute="hidden">
    </n-action>
    <n-action
      topic="storage"
      command="set-data"
      data-intro-completed="true">
    </n-action>
  </n-action-activator>
</n-presentation>
```

> Note: The `at-time-end` activation strategy fires when the timer duration elapses or the video playback ends.
