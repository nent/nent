Add `<n-data-cookie>` inside `<n-data>` to display a customizable cookie consent banner using the default, `accept`, and `reject` slots. Once the user accepts, `{{cookie:...}}` tokens and `<n-action topic="cookie" command="set-data">` become active.

```html
<n-data>
  <n-data-cookie>
    <p>We use cookies to remember your display preferences.</p>
    <button slot="accept" type="button">Accept Cookies</button>
    <button slot="reject" type="button">Decline</button>
  </n-data-cookie>
</n-data>

<!-- Read cookie values with a fallback default -->
<n-content-template text="Preferred theme: {{cookie:theme?light}}"></n-content-template>

<!-- Save cookie preferences via action -->
<n-action-activator activate="on-element-event">
  <button type="button">Use Dark Theme</button>
  <n-action
    topic="cookie"
    command="set-data"
    data-theme="dark">
  </n-action>
</n-action-activator>
```
