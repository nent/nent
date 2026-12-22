Pair `<n-video-switch>` with an `<n-video>` wrapper around a [Video.js 10](https://videojs.org) `<video-player>` inside `<n-presentation>`. When `<video-player>` is present, `<n-video>` automatically loads `@videojs/cdn` at runtime (configurable via `videojs-version`, `videojs-skin`, or `videojs-src`).

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>
<n-elements></n-elements>

<label for="videojs-autoplay">
  <n-video-switch input-id="videojs-autoplay"></n-video-switch>
  Autoplay Video
</label>

<n-presentation next-after analytics-event="pres-video">
  <n-video videojs-version="10.10.0">
    <video-player>
      <video-skin>
        <video
          src="/media/intro.mp4"
          crossorigin="anonymous"
          playsinline
        ></video>
      </video-skin>
    </video-player>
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
```
