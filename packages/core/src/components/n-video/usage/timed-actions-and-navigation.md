Trigger actions at specific video timestamps with `<n-action-activator activate="at-time">` and handle completion with `activate="at-time-end"` or `<n-presentation next-after>` for interactive video lessons and guided product tours.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>
<n-elements></n-elements>

<n-presentation next-after="/lesson-2" analytics-event="lesson-1-video">
  <n-video videojs-version="10.10.0">
    <video-player>
      <video-skin>
        <video src="/media/lesson-1.mp4" playsinline></video>
      </video-skin>
    </video-player>
  </n-video>

  <aside id="chapter-cta" hidden>
    <p>Download the companion worksheet while watching this section.</p>
    <a href="/downloads/lesson-1.pdf" target="_blank">Download PDF</a>
  </aside>

  <!-- Reveal a resource banner 10 seconds into the video -->
  <n-action-activator activate="at-time" time="10">
    <n-action
      topic="elements"
      command="remove-attribute"
      data-selector="#chapter-cta"
      data-attribute="hidden">
    </n-action>
  </n-action-activator>

  <!-- Record completion before navigating to /lesson-2 -->
  <n-action-activator activate="at-time-end">
    <n-action
      topic="storage"
      command="set-data"
      data-lesson1-complete="true">
    </n-action>
  </n-action-activator>
</n-presentation>
```
