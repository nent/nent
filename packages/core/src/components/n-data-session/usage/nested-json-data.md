When a JSON string is stored in `sessionStorage`, NENT's token resolver automatically parses it so you can read nested object properties and array items with dot and bracket notation (`{{session:user.name}}`, `{{session:user.roles[0]}}`).

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<n-action-activator activate="on-element-event">
  <button type="button">Load Demo User into Session</button>
  <n-action topic="session" command="set-data">
    <script type="application/json">
      {
        "user": "{\"name\":\"Jordan\",\"plan\":\"pro\",\"roles\":[\"editor\",\"reviewer\"]}"
      }
    </script>
  </n-action>
</n-action-activator>

<n-content-template>
  <template>
    <p>User: <strong>{{session:user.name?Guest}}</strong></p>
    <p>Plan: {{session:user.plan?free}}</p>
    <p>Primary Role: {{session:user.roles[0]?viewer}}</p>
  </template>
</n-content-template>
```
