Supply action parameters from child `<input>`, `<select>`, or `<textarea>` elements inside `<n-action>`. Each control's `id` (or `name`) becomes a key in the payload, and native HTML5 validation (`required`, `type="email"`, `minlength`, etc.) runs automatically before the action dispatches.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>

<n-action-activator target-event="click">
  <n-action topic="storage" command="set-data">
    <label for="displayName">Display Name</label>
    <input id="displayName" name="displayName" type="text" required />

    <label for="role">Role</label>
    <select id="role" name="role">
      <option value="developer">Developer</option>
      <option value="designer">Designer</option>
    </select>
  </n-action>
  <button type="button">Save Profile</button>
</n-action-activator>
```
