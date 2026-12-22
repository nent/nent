Gate a one-time onboarding flow across visits by pairing `<n-view-prompt when="!{{storage:onboarded}}">` with `<n-action topic="storage" command="set-data" data-onboarded="true">`. Once completed, returning visitors go straight to the main view.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>

<n-views>
  <n-view path="/home">
    <n-view-prompt path="/home/welcome" when="!{{storage:onboarded}}">
      <h1>Welcome! Let's get you set up.</h1>
      <p>This one-time tour will not appear again once you finish.</p>

      <n-action-activator activate="on-element-event">
        <button type="button">Complete Onboarding</button>
        <n-action
          topic="storage"
          command="set-data"
          data-onboarded="true">
        </n-action>
        <n-action topic="navigation" command="go-next"></n-action>
      </n-action-activator>
    </n-view-prompt>

    <h2>Dashboard</h2>
    <p>Welcome back!</p>
  </n-view>
</n-views>
```
