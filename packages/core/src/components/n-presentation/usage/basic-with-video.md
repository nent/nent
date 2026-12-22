Drive timed presentation actions directly from a video's playback timeline by placing an `<n-video>` element inside `<n-presentation>`.

```html
<n-elements></n-elements>

<n-presentation>
  <n-video ready-event="canplay">
    <video controls>
      <source src="/media/intro.mp4" type="video/mp4" />
    </video>
  </n-video>
  <div id="animation">Featured Callout</div>
  <n-presentation-action
    time="2"
    topic="elements"
    command="add-classes"
    data-selector="#animation"
    data-classes="fadeIn">
  </n-presentation-action>
</n-presentation>
```

> ℹ️ Note: When using `<n-video>`, the video's playback time acts as the timing source, so scrubbing, pausing, and seeking are reflected in timed actions and elements.
