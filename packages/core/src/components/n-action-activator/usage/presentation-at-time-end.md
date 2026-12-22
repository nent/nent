Activation occurs when the parent presentation timer or video finishes playback.

```html
<n-presentation>
  <n-video ready-event="canplay">
    <video controls>
      <source src="/media/intro.mp4" type="video/mp4" />
    </video>
  </n-video>
  <n-action-activator activate="at-time-end">
    <n-action
      topic="navigation"
      command="go-next">
    </n-action>
  </n-action-activator>
</n-presentation>
```

> ℹ️ Note: The `at-time-end` activation strategy only works when this element is a child of [`<n-presentation>`](/components/n-presentation).
