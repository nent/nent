Gate access to a parent `<n-view>` until a required value exists in storage using `when="!{{storage:name}}"`. Once the visitor submits their name, `<n-view-link-next>` returns to the parent route and reveals its `slot="content"`.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>

<n-views>
  <n-view path="/workspace" page-title="Workspace">
    <n-view-prompt
      path="/workspace/welcome"
      page-title="Welcome"
      when="!{{storage:name}}"
      transition="fade-in"
    >
      <h1>Welcome! Tell us your name</h1>
      <n-action-activator activate="on-element-event">
        <label for="name">Display Name</label>
        <input id="name" name="name" type="text" required />

        <n-action topic="storage" command="set-data"></n-action>
        <n-view-link-next text="Enter Workspace" link-class="btn-primary"></n-view-link-next>
      </n-action-activator>
    </n-view-prompt>

    <section slot="content">
      <h1>Workspace</h1>
      <n-content-template text="Welcome back, {{storage:name}}!"></n-content-template>
    </section>
  </n-view>
</n-views>
```
