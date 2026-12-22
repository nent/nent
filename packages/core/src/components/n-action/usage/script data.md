Use a child `<script type="application/json">` element when an action requires typed values (booleans, numbers, arrays) or nested JSON payloads that cannot be expressed cleanly with string `data-*` attributes.

```html
<n-app>
  <n-app-theme></n-app-theme>
  <n-elements></n-elements>

  <n-action-activator target-event="click">
    <!-- Boolean payload: sets darkMode to false rather than the string "false" -->
    <n-action topic="app" command="set-dark-mode">
      <script type="application/json">
        {
          "value": false
        }
      </script>
    </n-action>
    <n-action topic="elements" command="set-attribute">
      <script type="application/json">
        {
          "selector": "#banner",
          "attribute": "data-theme-mode",
          "value": "light"
        }
      </script>
    </n-action>
    <button type="button">Switch to Light Mode</button>
  </n-action-activator>
</n-app>
```
