Place `<n-presentation-action>` directly inside `<n-presentation>` to fire an action at a given timestamp in seconds (`time="2"`) or when the presentation finishes (`time="end"`).

```html
<n-elements></n-elements>

<n-presentation>
  <n-video ready-event="canplay">
    <video controls>
      <source src="/media/intro.mp4" type="video/mp4" />
    </video>
  </n-video>
  <div id="animation">Highlight</div>
  <n-presentation-action
    time="2"
    topic="elements"
    command="add-classes"
    data-selector="#animation"
    data-classes="fadeIn">
  </n-presentation-action>
  <n-presentation-action
    time="end"
    topic="navigation"
    command="go-next">
  </n-presentation-action>
</n-presentation>
```
