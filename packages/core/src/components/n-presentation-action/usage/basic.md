Place `<n-presentation-action>` directly inside `<n-presentation>` to fire an action at a given timestamp in seconds (`time="2"`) or when the presentation finishes (`time="end"`).

```html
<n-elements></n-elements>

<n-presentation>
  <n-video videojs-version="10.10.0">
    <video-player>
      <video-skin>
        <video src="/media/intro.mp4" playsinline></video>
      </video-skin>
    </video-player>
  </n-video>

  <div id="highlight">Key Takeaway</div>

  <n-presentation-action
    time="2"
    topic="elements"
    command="add-classes"
    data-selector="#highlight"
    data-classes="fade-in active">
  </n-presentation-action>

  <n-presentation-action
    time="end"
    topic="navigation"
    command="go-next">
  </n-presentation-action>
</n-presentation>
```
