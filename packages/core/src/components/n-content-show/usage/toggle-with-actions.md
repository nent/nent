Pair `<n-content-show>` with [`<n-action-activator>`](/components/n-action-activator) and [`<n-action>`](/components/n-action) to build interactive tabs, disclosure panels, or mode toggles completely declaratively.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<div class="tab-bar" role="tablist">
  <n-action-activator activate="on-element-event">
    <button type="button" role="tab">Overview</button>
    <n-action
      topic="session"
      command="set-data"
      data-tab="overview"
    ></n-action>
  </n-action-activator>

  <n-action-activator activate="on-element-event">
    <button type="button" role="tab">Settings</button>
    <n-action
      topic="session"
      command="set-data"
      data-tab="settings"
    ></n-action>
  </n-action-activator>
</div>

<n-content-show when="{{session:tab?overview}} == 'overview'">
  <section role="tabpanel">
    <h3>Overview</h3>
    <p>Summary metrics and recent activity.</p>
  </section>
</n-content-show>

<n-content-show when="{{session:tab}} == 'settings'">
  <section role="tabpanel">
    <h3>Settings</h3>
    <p>Configure notifications and workspace preferences.</p>
  </section>
</n-content-show>
```
