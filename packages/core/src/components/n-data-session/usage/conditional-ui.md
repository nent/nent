Drive conditional UI with `<n-content-show>` and conditional workflow steps with `<n-view-prompt when="...">` from tab-scoped session data — such as requiring an access step or role selection once per browsing session.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<n-views>
  <n-view path="/workspace">
    <!-- Prompt automatically runs when session:team is not yet set -->
    <n-view-prompt path="/workspace/select-team" when="!{{session:team}}">
      <h2>Choose Your Workspace Team</h2>
      <n-action-activator activate="on-element-event">
        <button type="button">Engineering</button>
        <n-action topic="session" command="set-data" data-team="engineering"></n-action>
        <n-action topic="navigation" command="go-next"></n-action>
      </n-action-activator>
    </n-view-prompt>

    <n-content-show when="{{session:team}} == 'engineering'">
      <p>Showing Engineering sprints and release notes.</p>
    </n-content-show>
  </n-view>
</n-views>
```
