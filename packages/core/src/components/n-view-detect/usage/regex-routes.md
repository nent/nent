Use `route-match` with a regular expression to match multiple routes or path patterns in a single `<n-view-detect>`. Set `strict="false"` when you want case-insensitive matching.

```html
<n-views>
  <header>
    <n-view-detect
      route="/"
      route-match="^/(checkout|cart|billing)(/.*)?$"
      strict="false"
    >
      <p slot="active" class="trust-badge">
        256-bit Encrypted Checkout &mdash; Need help? Call 555-0199.
      </p>
      <n-view-link slot="inactive" path="/cart">View Cart</n-view-link>
    </n-view-detect>
  </header>

  <n-view path="/" page-title="Store" exact><h1>Storefront</h1></n-view>
  <n-view path="/cart" page-title="Cart"><h1>Your Cart</h1></n-view>
  <n-view path="/checkout" page-title="Checkout"><h1>Checkout</h1></n-view>
  <n-view path="/billing/confirm" page-title="Confirm"><h1>Confirm Order</h1></n-view>
</n-views>
```
