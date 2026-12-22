Build a self-advancing splash screen or timed slide deck inside `<n-views>` by combining `<n-presentation-timer>` with `<n-presentation next-after>` or `<n-action-activator activate="at-time-end">`. The timer starts automatically when the route enters and stops if the user navigates away early.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>
<n-elements></n-elements>

<n-views>
  <n-view path="/intro" exact>
    <n-presentation next-after="/welcome">
      <n-presentation-timer duration="5"></n-presentation-timer>

      <h1 n-in-time="0" n-in-class="fade-in">Welcome to Our Tour</h1>
      <p hidden n-in-time="2" n-in-class="fade-in">
        Advancing automatically in a few seconds...
      </p>

      <n-action-activator activate="at-time-end">
        <n-action
          topic="session"
          command="set-data"
          data-tour-started="true">
        </n-action>
      </n-action-activator>
    </n-presentation>
  </n-view>

  <n-view path="/welcome">
    <h2>Let's Get Started</h2>
  </n-view>
</n-views>
```
