Combine `<n-data-cookie>` with `<n-content-show>` to reveal personalized widgets or preference controls only after the user has consented (`{{cookie:consent}} == true`), or to branch UI based on saved cookie values.

```html
<n-data>
  <n-data-cookie>
    <p>Allow preference cookies to save your region and currency?</p>
    <button slot="accept" type="button">Allow</button>
    <button slot="reject" type="button">No Thanks</button>
  </n-data-cookie>
</n-data>

<n-content-show when="{{cookie:consent}} == true">
  <p>Cookies enabled! Current currency: <n-content-template text="{{cookie:currency?USD}}"></n-content-template></p>
  <n-action-activator activate="on-element-event">
    <button type="button">Switch to EUR</button>
    <n-action
      topic="cookie"
      command="set-data"
      data-currency="EUR">
    </n-action>
  </n-action-activator>
</n-content-show>

<n-content-show when="{{cookie:currency}} == 'EUR'">
  <p>Prices are displayed in Euros (&euro;).</p>
</n-content-show>
```
