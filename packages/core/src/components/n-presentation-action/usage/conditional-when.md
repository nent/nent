Combine `<n-presentation-action>` with a `when` predicate and `<n-data>` so timed actions only fire when application state matches — for example, automatically advancing to the next route only if the viewer has autoplay enabled.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>
<n-elements></n-elements>

<n-presentation>
  <n-presentation-timer duration="6"></n-presentation-timer>

  <div id="first-visit-tip" hidden>
    Tip: You can turn off auto-advance at any time in settings.
  </div>

  <!-- Show onboarding tip only on the user's first visit -->
  <n-presentation-action
    time="1"
    when="!{{storage:seenTip}}"
    topic="elements"
    command="remove-attribute"
    data-selector="#first-visit-tip"
    data-attribute="hidden">
  </n-presentation-action>

  <!-- Only navigate at the end if auto-advance is not disabled -->
  <n-presentation-action
    time="end"
    when="{{storage:autoplay?true}} == true"
    topic="navigation"
    command="go-next">
  </n-presentation-action>
</n-presentation>
```
