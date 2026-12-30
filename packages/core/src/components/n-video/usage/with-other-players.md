Any element that has the `play()` and `pause()` methods, the `currentTime`, `duration` and `muted` properties, and the `timeupdate`, `loadedmetadata` and `ended` events of a native `<video>` works inside `<n-video>`. For example, the [`<youtube-video>`](https://www.npmjs.com/package/youtube-video-element) element:

```html
<script
  type="module"
  src="https://cdn.jsdelivr.net/npm/youtube-video-element@1/+esm"
></script>

<n-video>
  <youtube-video
    controls
    src="https://www.youtube.com/watch?v=aqz-KE-bpKQ"
  ></youtube-video>
</n-video>
```

If your player uses other names, set them. Use `target-element` when `<n-video>` contains more than one player:

```html
<n-video
  target-element="my-player"
  ready-event="player-ready"
  time-event="progress"
  time-property="position"
  duration-property="length"
  end-event="finished"
>
  <my-player></my-player>
</n-video>
```
