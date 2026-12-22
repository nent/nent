Point `data-provider` to `session` (backed by `<n-data-session>`) when you only want the autoplay preference to persist for the current browser tab, and react to `{{session:autoplay}}` in conditional UI or timed actions.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<label for="session-autoplay">
  <n-video-switch
    input-id="session-autoplay"
    data-provider="session">
  </n-video-switch>
  Autoplay for this session
</label>

<n-content-show when="{{session:autoplay?true}} == true">
  <p>The next video will start automatically when this one finishes.</p>
</n-content-show>

<n-content-show when="{{session:autoplay?true}} == false">
  <p>Manual mode active — click Next whenever you are ready to continue.</p>
</n-content-show>
```
