Use `start-path` and `start-delay` (in seconds) to show a brief splash view when visitors land on the root URL before automatically redirecting them to an entry route.

```html
<n-views start-path="/dashboard" start-delay="2">
  <n-view path="/" page-title="Loading" exact>
    <section class="splash">
      <h1>Acme Studio</h1>
      <p>Preparing your workspace...</p>
    </section>
  </n-view>

  <n-view path="/dashboard" page-title="Dashboard" exact>
    <h1>Welcome Back</h1>
    <p>You were redirected here automatically after the splash screen.</p>
  </n-view>

  <n-view path="/reports" page-title="Reports">
    <h1>Reports</h1>
  </n-view>
</n-views>
```
