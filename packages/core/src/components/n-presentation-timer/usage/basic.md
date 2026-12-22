Use `<n-presentation-timer>` inside `<n-presentation>` to drive timed elements (`n-in-time` / `n-out-time`) and timed actions without a video. Add `display` to render the elapsed seconds.

```html
<n-elements></n-elements>

<n-presentation>
  <n-presentation-timer duration="5" interval="200" display></n-presentation-timer>
  <div hidden n-in-time="1" n-out-time="4">
    A temporary message shown from 1s to 4s!
  </div>
</n-presentation>
```
