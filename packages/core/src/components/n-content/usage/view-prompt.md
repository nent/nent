Pair `<n-content>` with [`<n-view-prompt>`](/components/n-view-prompt) when building multi-step onboarding or guided flows where each step is authored as its own HTML file and loaded via `content-src`.

#### `/index.html`

```html
<n-views>
  <n-view path="/onboarding" page-title="Get Started">
    <n-view-prompt
      path="/step-1"
      page-title="Choose a Plan"
      content-src="/onboarding/step-1.html"
    ></n-view-prompt>
    <n-view-prompt
      path="/step-2"
      page-title="Confirm Details"
      content-src="/onboarding/step-2.html"
    ></n-view-prompt>
  </n-view>
</n-views>
```

#### `/onboarding/step-1.html`

```html
<n-content>
  <section class="step-panel">
    <h2>Step 1: Choose Your Plan</h2>
    <p>Select the tier that fits your team's workflow.</p>
  </section>
</n-content>
```
