Set `path` to an absolute route or a relative child path inside an `<n-view>`. Add `validate` to block navigation whenever form inputs in the current route fail native HTML validation.

```html
<n-view path="/checkout" page-title="Checkout">
  <section slot="content">
    <h1>Shipping Details</h1>
    <label for="zip">Postal Code</label>
    <input id="zip" name="zip" type="text" required pattern="[0-9]{5}" />

    <!-- Relative path resolves to /checkout/confirm; blocked until #zip is valid -->
    <n-view-link path="confirm" link-class="btn-primary" validate>
      Continue to Confirmation
    </n-view-link>
  </section>

  <n-view path="/checkout/confirm" page-title="Confirm Order">
    <h1>Confirm Your Order</h1>
    <n-view-link path="/checkout">Edit Shipping Details</n-view-link>
  </n-view>
</n-view>
```
