Drive timed presentation actions directly from a [Video.js 10](https://videojs.org) player by nesting `<n-video>` with `<video-player>` and `<video-skin>` inside `<n-presentation>`. Native `<video>` elements are also supported by setting `ready-event="canplay"` on `<n-video>`.

```html
<n-elements></n-elements>

<n-presentation analytics-event="intro-video">
  <n-video videojs-version="10.10.0">
    <video-player>
      <video-skin>
        <video src="/media/intro.mp4" playsinline></video>
      </video-skin>
    </video-player>
  </n-video>

  <div id="callout">Featured Callout</div>

  <n-presentation-action
    time="2"
    topic="elements"
    command="add-classes"
    data-selector="#callout"
    data-classes="fade-in">
  </n-presentation-action>
</n-presentation>
```

> Note: When using `<n-video>`, the video's playback time acts as the timing source, so scrubbing, pausing, and seeking stay synchronized with timed actions and elements.
