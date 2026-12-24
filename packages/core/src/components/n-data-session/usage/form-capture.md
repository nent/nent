Nest standard form inputs (`<input>`, `<select>`, `<textarea>`) inside `<n-action-activator>` alongside `<n-action topic="session" command="set-data">` to validate and save user input directly to `sessionStorage` using each control's `id` or `name` attribute.

```html live
<n-data>
  <n-data-session></n-data-session>
</n-data>

<n-action-activator activate="on-element-event" target-element="#demoSaveProfileBtn" target-event="click">
  <n-action topic="session" command="set-data">
    <div class="d-flex flex-wrap align-items-end gap-2 mb-2">
      <div>
        <label for="demoDisplayName" class="form-label mb-1">Display Name</label>
        <input id="demoDisplayName" type="text" class="form-control form-control-sm" required placeholder="Enter your name" />
      </div>
      <div>
        <label for="demoRole" class="form-label mb-1">Role</label>
        <select id="demoRole" class="form-select form-select-sm">
          <option value="developer">Developer</option>
          <option value="designer">Designer</option>
          <option value="manager">Manager</option>
        </select>
      </div>
      <button id="demoSaveProfileBtn" type="button" class="btn btn-sm btn-primary">Save Session Profile</button>
    </div>
  </n-action>
</n-action-activator>

<p class="mb-0">
  <n-content-template
    text="Signed in as {{session:demoDisplayName?Anonymous}} ({{session:demoRole?guest}})">
  </n-content-template>
</p>
```
