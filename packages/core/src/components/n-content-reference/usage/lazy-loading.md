Place `<n-content-reference defer-load>` inside [`<n-view>`](/components/n-view) routes to lazy-load heavy third-party libraries (such as charts, syntax highlighters, or icon fonts) only when a visitor navigates to the view that uses them—without bloating the global `<head>` upfront.

```html
<n-views>
  <n-view path="/" page-title="Home" exact>
    <h1>Welcome</h1>
    <p>Zero extra third-party scripts or styles are loaded on the home page.</p>
  </n-view>

  <n-view path="/docs" page-title="Documentation">
    <!-- Loaded only when /docs activates -->
    <n-content-reference
      style-src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/themes/prism-tomorrow.min.css"
      script-src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/prism.min.js"
      timeout="3000"
      defer-load
    ></n-content-reference>
    <n-content-markdown src="/docs/intro.md" defer-load></n-content-markdown>
  </n-view>

  <n-view path="/analytics" page-title="Analytics">
    <!-- Loaded only when /analytics activates -->
    <n-content-reference
      script-src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js"
      timeout="4000"
      defer-load
    ></n-content-reference>
    <canvas id="revenue-chart"></canvas>
  </n-view>
</n-views>
```
