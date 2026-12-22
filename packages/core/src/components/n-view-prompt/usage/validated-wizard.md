Chain multiple `<n-view-prompt>` steps inside a single `<n-view>` to build a form-validated wizard. Because `<n-view-link-next>` automatically runs HTML constraint validation on descendant inputs, visitors cannot advance until `required` fields are valid.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>

<n-views>
  <n-view path="/setup" page-title="Account Setup">
    <n-view-prompt
      path="/setup/account"
      page-title="Step 1: Account"
      when="!{{storage:email}}"
    >
      <h1>Step 1 of 2: Account Details</h1>
      <n-action-activator activate="on-element-event">
        <label for="email">Work Email</label>
        <input id="email" name="email" type="email" required />

        <n-action topic="storage" command="set-data"></n-action>
        <n-view-link-next text="Save & Continue" link-class="btn"></n-view-link-next>
      </n-action-activator>
    </n-view-prompt>

    <n-view-prompt
      path="/setup/role"
      page-title="Step 2: Role"
      when="!{{storage:role}}"
    >
      <h1>Step 2 of 2: Choose Your Role</h1>
      <n-action-activator activate="on-element-event">
        <label for="role">Primary Role</label>
        <select id="role" name="role" required>
          <option value="">Select a role...</option>
          <option value="developer">Developer</option>
          <option value="designer">Designer</option>
          <option value="product">Product Manager</option>
        </select>

        <n-action topic="storage" command="set-data"></n-action>
        <n-view-link-back text="Back" link-class="btn-secondary"></n-view-link-back>
        <n-view-link-next text="Finish Setup" link-class="btn-primary"></n-view-link-next>
      </n-action-activator>
    </n-view-prompt>

    <section slot="content">
      <h1>Setup Complete</h1>
      <n-content-template
        text="Signed in as {{storage:email}} ({{storage:role}})."
      ></n-content-template>
    </section>
  </n-view>
</n-views>
```
