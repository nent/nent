Store structured settings as a JSON string under a single `localStorage` key and read nested properties anywhere with dot notation (`{{storage:settings.theme?light}}`, `{{storage:settings.density?comfortable}}`).

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>

<n-action-activator activate="on-element-event">
  <button type="button">Apply Compact Dark Preset</button>
  <n-action topic="storage" command="set-data">
    <script type="application/json">
      {
        "settings": "{\"theme\":\"dark\",\"density\":\"compact\",\"notifications\":{\"email\":true}}"
      }
    </script>
  </n-action>
</n-action-activator>

<n-content-template>
  <template>
    <ul>
      <li>Theme: {{storage:settings.theme?light}}</li>
      <li>Density: {{storage:settings.density?comfortable}}</li>
      <li>Email alerts: {{storage:settings.notifications.email?false}}</li>
    </ul>
  </template>
</n-content-template>
```
