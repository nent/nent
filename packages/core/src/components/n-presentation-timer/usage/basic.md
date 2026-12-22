Use `<n-presentation-timer>` inside `<n-presentation>` to drive timed elements (`n-in-time` / `n-out-time`) without a video. Add `display` to render the elapsed seconds directly in the page.

```html
<n-elements></n-elements>

<n-presentation>
  <n-presentation-timer duration="6" interval="200" display></n-presentation-timer>

  <div hidden n-in-time="1" n-out-time="4" n-in-class="fade-in">
    A temporary message shown from 1s to 4s!
  </div>
  <div hidden n-in-time="4" n-out-time="6" n-in-class="fade-in">
    Now showing the closing message until 6s.
  </div>
</n-presentation>
```
