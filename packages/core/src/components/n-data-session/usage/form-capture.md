Nest standard form inputs (`<input>`, `<select>`, `<textarea>`) inside `<n-action-activator>` alongside `<n-action topic="session" command="set-data">` to validate and save user input directly to `sessionStorage` using each control's `id` or `name` attribute.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<n-action-activator activate="on-element-event">
  <label>
    Display Name:
    <input id="displayName" type="text" required placeholder="Enter your name" />
  </label>

  <label>
    Role:
    <select id="role">
      <option value="developer">Developer</option>
      <option value="designer">Designer</option>
      <option value="manager">Manager</option>
    </select>
  </label>

  <button type="button">Save Session Profile</button>
  <n-action topic="session" command="set-data"></n-action>
</n-action-activator>

<n-content-template
  text="Signed in as {{session:displayName?Anonymous}} ({{session:role?guest}})">
</n-content-template>
```
