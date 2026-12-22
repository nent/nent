Prefix a predicate with `!` to display content only when a flag is unset, empty, or `false`—ideal for first-visit onboarding prompts, cookie notices, or dismissible announcement banners.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<!-- Shown until session:dismissed becomes truthy -->
<n-content-show when="!{{session:dismissed}}">
  <aside class="announcement-banner" role="status">
    <p>New release available! Check out the updated documentation.</p>
    <n-action-activator activate="on-element-event">
      <button type="button">Dismiss</button>
      <n-action
        topic="session"
        command="set-data"
        data-dismissed="true"
      ></n-action>
    </n-action-activator>
  </aside>
</n-content-show>
```
