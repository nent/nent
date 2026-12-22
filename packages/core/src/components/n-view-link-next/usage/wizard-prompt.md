Inside an `<n-view-prompt>` wizard, `<n-view-link-next>` validates all inputs in the current prompt before returning control to the parent `<n-view>`, which then sequences into the next incomplete step.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<n-views>
  <n-view path="/survey" page-title="Feedback Survey">
    <n-view-prompt
      path="/survey/rating"
      page-title="Rate Experience"
      when="!{{session:rating}}"
    >
      <h1>How was your experience?</h1>
      <n-action-activator activate="on-element-event">
        <select name="rating" required>
          <option value="">Choose a rating...</option>
          <option value="5">5 - Excellent</option>
          <option value="4">4 - Good</option>
          <option value="3">3 - Okay</option>
        </select>

        <n-action topic="session" command="set-data"></n-action>
        <n-view-link-next text="Save & Continue" link-class="btn-primary">
          <span slot="end" aria-hidden="true">&rarr;</span>
        </n-view-link-next>
      </n-action-activator>
    </n-view-prompt>

    <section slot="content">
      <h1>Thank You!</h1>
      <p>Your feedback has been recorded.</p>
    </section>
  </n-view>
</n-views>
```
