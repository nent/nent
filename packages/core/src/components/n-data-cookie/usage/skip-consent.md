Use `skip-consent` when cookies are strictly necessary or consent has already been gathered elsewhere, and optionally set `name` to register the provider under a custom expression namespace and action topic.

```html
<n-data>
  <n-data-cookie name="prefs" skip-consent></n-data-cookie>
</n-data>

<n-content-template text="Language: {{prefs:locale?en-US}}"></n-content-template>

<n-action-activator activate="on-element-event">
  <button type="button">Switch to French</button>
  <n-action
    topic="prefs"
    command="set-data"
    data-locale="fr-FR">
  </n-action>
</n-action-activator>
```
