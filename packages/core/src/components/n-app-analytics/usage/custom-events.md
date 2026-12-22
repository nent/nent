Trigger custom analytics events declaratively without writing click handlers by pairing `<n-action-activator>` with `<n-action topic="analytics" command="send-event">`. All `data-*` attributes (or child `<script type="application/json">` fields) are delivered in the `custom-event` detail object.

```html
<n-app app-title="My App">
  <n-app-analytics id="analytics"></n-app-analytics>

  <n-views>
    <n-view path="/pricing" page-title="Pricing">
      <!-- Track funnel entry automatically when the route becomes active -->
      <n-action-activator activate="on-enter">
        <n-action
          topic="analytics"
          command="send-event"
          data-name="view_pricing"
          data-category="funnel"
        ></n-action>
      </n-action-activator>

      <h1>Choose a Plan</h1>

      <!-- Track CTA clicks alongside navigation or other actions -->
      <n-action-activator target-event="click">
        <n-action
          topic="analytics"
          command="send-event"
          data-name="select_plan"
          data-plan="pro"
          data-billing="annual"
        ></n-action>
        <n-action
          topic="navigation"
          command="go-to"
          data-path="/checkout"
        ></n-action>
        <button type="button">Start Pro Plan</button>
      </n-action-activator>
    </n-view>
  </n-views>
</n-app>
```
