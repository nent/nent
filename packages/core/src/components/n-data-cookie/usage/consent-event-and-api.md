Listen for the `didConsent` event to initialize third-party scripts once cookies are accepted, or call `registerProvider()` programmatically when integrating with an external consent management platform (CMP).

```html
<n-data>
  <n-data-cookie id="cookie-provider">
    <p>Accept cookies to enable personalized recommendations.</p>
    <button slot="accept" type="button">Accept</button>
    <button slot="reject" type="button">Reject</button>
  </n-data-cookie>
</n-data>

<button id="external-consent-btn" type="button">
  Approve from External Consent Modal
</button>

<script>
  const cookieEl = document.getElementById('cookie-provider');

  cookieEl.addEventListener('didConsent', event => {
    if (event.detail.consented) {
      console.log('Cookie provider registered and consent recorded.');
    }
  });

  // Programmatically register the provider from an external CMP callback
  document
    .getElementById('external-consent-btn')
    .addEventListener('click', () => {
      cookieEl.registerProvider();
    });
</script>
```
