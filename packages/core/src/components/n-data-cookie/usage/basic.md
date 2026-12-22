Add `<n-data-cookie>` inside `<n-data>` to display a customizable cookie consent banner and register the `cookie` data provider once the user accepts. Use `skip-consent` if consent is managed externally.

```html
<n-data>
  <n-data-cookie>
    <p>We use cookies to remember your preferences.</p>
    <button slot="accept" type="button">Accept Cookies</button>
    <button slot="reject" type="button">Decline</button>
  </n-data-cookie>
</n-data>

<!-- Read cookie values with data tokens -->
<n-content-template text="Preferred theme: {{cookie:theme}}"></n-content-template>

<!-- Write cookie values with an action -->
<n-action-activator activate="on-element-event">
  <button type="button">Use Dark Theme</button>
  <n-action
    topic="cookie"
    command="set-data"
    data-theme="dark"
  ></n-action>
</n-action-activator>
```
