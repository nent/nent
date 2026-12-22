Use `<n-presentation-timer>` when you want to stage animations, reveals, or actions along a timeline without a video. Add `next-after` inside a routed `<n-view>` to advance automatically when the timer completes.

```html
<n-elements></n-elements>

<n-presentation next-after>
  <n-presentation-timer duration="5" display></n-presentation-timer>

  <div id="hero">Welcome!</div>
  <progress max="1" value="0" n-percentage-to="value"></progress>

  <n-presentation-action
    time="2"
    topic="elements"
    command="add-classes"
    data-selector="#hero"
    data-classes="fade-in">
  </n-presentation-action>
</n-presentation>
```
