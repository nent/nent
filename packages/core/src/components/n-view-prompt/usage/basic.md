Nest `<n-view-prompt>` elements inside a parent `<n-view>` to create guided steps, onboarding prompts, or conditional workflows. Use `visit` (`once`, `always`, or `optional`) or a `when` data expression to control when the parent view automatically sequences into each prompt.

```html
<n-views>
  <n-view path="/onboarding" page-title="Onboarding">
    <n-view-prompt
      path="/onboarding/welcome"
      page-title="Welcome"
      visit="once"
      transition="fade-in"
      scroll-top-offset="64"
    >
      <h1>Welcome!</h1>
      <p>This step is shown once and remembered across visits.</p>
      <n-view-link-next text="Continue"></n-view-link-next>
    </n-view-prompt>

    <n-view-prompt
      path="/onboarding/profile"
      page-title="Profile Setup"
      when="!{{session:profileCompleted}}"
      content-src="/partials/profile-form.html"
    ></n-view-prompt>

    <section slot="content">
      <h1>All Set!</h1>
      <p>You have completed onboarding.</p>
    </section>
  </n-view>
</n-views>
```

> Note: When `when` is provided, it overrides `visit`. Evaluating to `true` sequences the prompt (`visit="always"` behavior), while `false` skips automatic sequencing (`visit="optional"` behavior).
