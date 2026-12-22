Sequence multiple `<n-presentation-action>` elements inside a single `<n-presentation>` to coordinate UI classes, state persistence, and navigation across an automated splash or guided intro slide.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>
<n-elements></n-elements>

<n-presentation>
  <n-presentation-timer duration="8"></n-presentation-timer>

  <h1 id="headline">Introducing NENT</h1>
  <p id="subhead">Declarative HTML applications without the boilerplate.</p>

  <n-presentation-action
    time="1"
    topic="elements"
    command="add-classes"
    data-selector="#headline"
    data-classes="visible slide-up">
  </n-presentation-action>

  <n-presentation-action
    time="3"
    topic="elements"
    command="add-classes"
    data-selector="#subhead"
    data-classes="visible fade-in">
  </n-presentation-action>

  <n-presentation-action
    time="end"
    topic="session"
    command="set-data"
    data-intro-watched="true">
  </n-presentation-action>

  <n-presentation-action
    time="end"
    topic="navigation"
    command="go-to"
    data-path="/dashboard">
  </n-presentation-action>
</n-presentation>
```
