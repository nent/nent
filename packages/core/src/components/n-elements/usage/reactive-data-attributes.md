Pair `<n-elements>` with `<n-data>` so standard HTML elements react automatically to data changes via `n-show-when`, `n-hide-when`, `n-class` + `n-class-when`, and `n-value-from`.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>
<n-elements></n-elements>

<div class="plan-controls">
  <n-action-activator activate="on-element-event">
    <button type="button">Select Pro Plan</button>
    <n-action
      topic="storage"
      command="set-data"
      data-plan="pro"
      data-promo-code="SAVE20">
    </n-action>
  </n-action-activator>

  <n-action-activator activate="on-element-event">
    <button type="button">Select Free Plan</button>
    <n-action
      topic="storage"
      command="set-data"
      data-plan="free"
      data-promo-code="">
    </n-action>
  </n-action-activator>
</div>

<!-- Show or hide elements declaratively -->
<p hidden n-show-when="{{storage:plan}} == 'pro'">
  Pro features unlocked!
</p>
<p n-hide-when="{{storage:plan}} == 'pro'">
  Upgrade to Pro to unlock analytics and custom domains.
</p>

<!-- Toggle CSS classes conditionally -->
<div
  id="pricing-card"
  n-class="is-highlighted"
  n-class-when="{{storage:plan}} == 'pro'">
  Active Plan Card
</div>

<!-- Keep form inputs synced with data -->
<label>
  Promo Code:
  <input type="text" n-value-from="{{storage:promoCode}}" />
</label>
```
