Use `visit="always"` with `<n-data-session>` to present an interstitial once per browser session (such as a legal disclosure, maintenance notice, or age confirmation) before showing the parent route.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<n-views>
  <n-view path="/portal" page-title="Client Portal">
    <n-view-prompt
      path="/portal/notice"
      page-title="Confidentiality Notice"
      visit="always"
      scroll-top-offset="64"
    >
      <h1>Confidentiality Notice</h1>
      <p>
        Information in this portal is confidential. Please confirm you agree
        to the session guidelines before continuing.
      </p>
      <label>
        <input type="checkbox" required />
        I acknowledge these terms for this session.
      </label>
      <n-view-link-next text="Continue to Portal" link-class="btn"></n-view-link-next>
    </n-view-prompt>

    <section slot="content">
      <h1>Client Portal</h1>
      <p>Your active documents and reports.</p>
    </section>
  </n-view>
</n-views>
```
