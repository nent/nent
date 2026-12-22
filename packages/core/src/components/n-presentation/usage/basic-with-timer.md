Drive timed presentation actions using `<n-presentation-timer>` when no video element is present.

```html
<n-elements></n-elements>

<n-presentation>
  <n-presentation-timer duration="3"></n-presentation-timer>
  <div id="animation">Welcome!</div>
  <n-presentation-action
    time="2"
    topic="elements"
    command="add-classes"
    data-selector="#animation"
    data-classes="fadeIn">
  </n-presentation-action>
</n-presentation>
```
