With `<n-elements>` enabled, child elements inside `<n-presentation>` can declare `n-in-time` and `n-out-time` attributes (in seconds) to show and hide automatically as the video plays.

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
```

> ℹ️ Note: Timed element attributes (`n-in-time`, `n-out-time`, `n-in-class`, `n-out-class`, `n-time-to`, `n-percentage-to`) require the [`<n-elements>`](/components/n-elements) extension.
