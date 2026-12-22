Use `<n-action-activator activate="at-time" time="...">` inside `<n-presentation>` to fire one or more actions at a specific timestamp (in seconds).

```html
<n-elements></n-elements>

<n-presentation>
  <n-presentation-timer duration="3"></n-presentation-timer>
  <div id="animation">Watch this animate at 2 seconds.</div>
  <n-action-activator activate="at-time" time="2">
    <n-action
      topic="elements"
      command="add-classes"
      data-selector="#animation"
      data-classes="fadeIn">
    </n-action>
  </n-action-activator>
</n-presentation>
```
