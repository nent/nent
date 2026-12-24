Call `sendAction(data)` directly on an `<n-action>` element when you need to trigger a declarative action from custom JavaScript logic (such as after an async API call or from a third-party widget). Any object passed to `sendAction()` is merged into the action's payload before dispatch.

```html
<n-app>
  <n-app-analytics id="analytics"></n-app-analytics>

  <n-action
    id="track-purchase"
    topic="analytics"
    command="send-event"
    data-name="purchase_complete"
    data-currency="USD"
  ></n-action>

  <button id="checkout-btn" type="button">Complete Order</button>
</n-app>

<script>
  const trackAction = document.getElementById('track-purchase')

  document.getElementById('checkout-btn').addEventListener('click', async () => {
    // Inspect the resolved action payload before sending (optional)
    const preview = await trackAction.getAction()
    console.log('Sending action:', preview)

    // Merge runtime values into the declarative action and dispatch it
    await trackAction.sendAction({
      orderId: 'ORD-9042',
      total: 49.0,
    })
  })
</script>
```
