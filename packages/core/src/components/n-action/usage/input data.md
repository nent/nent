You can supply action parameters using child `<input>`, `<select>`, or `<textarea>` elements inside `<n-action>`. Each element's `name` (or `id`) becomes a key in the action payload.

```html
<n-action-activator>
  <n-action topic="data" command="set-data">
    <input type="hidden" name="provider" value="storage" />
    <input type="hidden" name="greeting" value="Hello World" />
  </n-action>
  <button type="button">Save Greeting</button>
</n-action-activator>
```
