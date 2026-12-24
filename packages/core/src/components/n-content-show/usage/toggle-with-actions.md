Pair `<n-content-show>` with [`<n-action-activator>`](/components/n-action-activator) and [`<n-action>`](/components/n-action) to build interactive tabs, disclosure panels, or mode toggles completely declaratively.

```html live
<n-data>
  <n-data-session></n-data-session>
</n-data>

<div class="d-flex gap-2 mb-3" role="tablist">
  <n-action-activator activate="on-element-event" target-event="click">
    <button type="button" class="btn btn-sm btn-primary" role="tab">Overview</button>
    <n-action
      topic="session"
      command="set-data"
      data-demo-tab="overview"
    ></n-action>
  </n-action-activator>

  <n-action-activator activate="on-element-event" target-event="click">
    <button type="button" class="btn btn-sm btn-secondary" role="tab">Settings</button>
    <n-action
      topic="session"
      command="set-data"
      data-demo-tab="settings"
    ></n-action>
  </n-action-activator>
</div>

<n-content-show when="{{session:demoTab?overview}} == 'overview'">
  <section role="tabpanel">
    <h4 class="mt-0">Overview</h4>
    <p class="mb-0">Summary metrics and recent activity.</p>
  </section>
</n-content-show>

<n-content-show when="{{session:demoTab}} == 'settings'">
  <section role="tabpanel">
    <h4 class="mt-0">Settings</h4>
    <p class="mb-0">Configure notifications and workspace preferences.</p>
  </section>
</n-content-show>
```
