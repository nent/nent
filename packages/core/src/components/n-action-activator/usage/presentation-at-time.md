Activation occurs when the parent presentation reaches the elapsed time (in seconds) specified by the `time` attribute.

```html
<n-elements></n-elements>

<n-presentation>
  <n-presentation-timer duration="5"></n-presentation-timer>
  <div id="callout">Watch this callout animate at 3 seconds.</div>
  <n-action-activator activate="at-time" time="3">
    <n-action
      topic="elements"
      command="add-classes"
      data-selector="#callout"
      data-classes="highlight">
    </n-action>
  </n-action-activator>
</n-presentation>
```

> ℹ️ Note: The `at-time` activation strategy only works when this element is a child of [`<n-presentation>`](/components/n-presentation).
