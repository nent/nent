With `<n-elements>` enabled, child elements inside `<n-presentation>` can declare `n-in-time`, `n-out-time`, `n-in-class`, and `n-out-class` attributes (in seconds) to synchronize captions, overlays, or slide cues with a Video.js 10 player.

```html
<n-elements></n-elements>

<n-presentation>
  <n-video videojs-version="10.10.0">
    <video-player>
      <video-skin>
        <video
          src="/media/lightshow.webm"
          crossorigin="anonymous"
          playsinline>
        </video>
      </video-skin>
    </video-player>
  </n-video>

  <div hidden n-in-time="0" n-out-time="3" n-in-class="fade-in" n-out-class="fade-out">
    <h3>First</h3>
    <p>This content appears for the first 3 seconds.</p>
  </div>
  <div hidden n-in-time="3" n-out-time="6" n-in-class="fade-in" n-out-class="fade-out">
    <h3>Then...</h3>
    <p>This content appears from 3 to 6 seconds.</p>
  </div>
  <div hidden n-in-time="6" n-out-time="10" n-in-class="fade-in">
    <h3>Finally...</h3>
    <p>This content shows until the end.</p>
  </div>
</n-presentation>
```

> Note: Timed element attributes (`n-in-time`, `n-out-time`, `n-in-class`, `n-out-class`, `n-time-to`, `n-percentage-to`) require the [`<n-elements>`](/components/n-elements) extension.
