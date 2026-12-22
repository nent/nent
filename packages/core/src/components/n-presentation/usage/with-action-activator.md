Use `<n-action-activator activate="at-time" time="...">` inside `<n-presentation>` when you need to group and fire multiple actions together at a specific timestamp (in seconds).

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>
<n-elements></n-elements>

<n-presentation>
  <n-presentation-timer duration="5"></n-presentation-timer>
  <div id="animation">Watch this animate at 2 seconds.</div>

  <n-action-activator activate="at-time" time="2">
    <n-action
      topic="elements"
      command="add-classes"
      data-selector="#animation"
      data-classes="fade-in">
    </n-action>
    <n-action
      topic="session"
      command="set-data"
      data-intro-seen="true">
    </n-action>
  </n-action-activator>
</n-presentation>
```
