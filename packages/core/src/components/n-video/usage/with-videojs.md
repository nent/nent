Wrap a [Video.js 10](https://videojs.org) `<video-player>` inside `<n-video>` to automatically load `@videojs/cdn` at runtime (only when used) and bind its native `<video>` timeline to `<n-presentation>`.

```html
<n-elements></n-elements>
<n-presentation next-after analytics-event="pres-video">
  <n-video videojs-version="10.10.0">
    <video-player>
      <video-skin>
        <video
          src="/assets/demo.webm"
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
</n-presentation>
```

You can also choose another `@videojs/cdn` preset with `videojs-skin` (`video`, `video-neutral`, `video-compat`, `video-scaffold`, or `video-player`) or point to a self-hosted module with `videojs-src`:

```html
<n-video videojs-src="/vendor/videojs/video.js">
  <video-player>
    <video-skin>
      <video src="/media/intro.mp4" playsinline></video>
    </video-skin>
  </video-player>
</n-video>
```
