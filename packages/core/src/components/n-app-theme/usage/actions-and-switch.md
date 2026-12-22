Pair `<n-app-theme>` with `<n-app-theme-switch>` for a quick toggle, or build explicit Light / Dark / System theme controls using `<n-action topic="app" command="set-dark-mode">`. Pass boolean `value` inside `<script type="application/json">` so `false` is parsed as a boolean rather than a string, and omit `value` to clear the saved override and return to the system preference.

```html
<n-app>
  <n-app-theme></n-app-theme>

  <div role="group" aria-label="Theme controls">
    <n-action-activator target-event="click">
      <n-action topic="app" command="set-dark-mode">
        <script type="application/json">{ "value": false }</script>
      </n-action>
      <button type="button">Light</button>
    </n-action-activator>

    <n-action-activator target-event="click">
      <n-action topic="app" command="set-dark-mode">
        <script type="application/json">{ "value": true }</script>
      </n-action>
      <button type="button">Dark</button>
    </n-action-activator>

    <n-action-activator target-event="click">
      <n-action topic="app" command="set-dark-mode"></n-action>
      <button type="button">System</button>
    </n-action-activator>
  </div>

  <p>
    <label for="quick-dark-toggle">Quick Toggle</label>
    <n-app-theme-switch input-id="quick-dark-toggle"></n-app-theme-switch>
  </p>
</n-app>
```
