Create a staggered multi-card entrance across a grid by incrementing `delay` (in milliseconds) on each card while keeping `direction`, `duration`, and `animation-distance` consistent.

```html live
<div class="d-grid gap-2">
  <n-content-reveal direction="up" delay="0" duration="600" animation-distance="20%">
    <article class="p-3 border rounded">
      <strong>1. Routing</strong> — Declarative SPA views without a JavaScript framework.
    </article>
  </n-content-reveal>

  <n-content-reveal direction="up" delay="150" duration="600" animation-distance="20%">
    <article class="p-3 border rounded">
      <strong>2. Data Binding</strong> — Reactive session, storage, and cookie providers out of the box.
    </article>
  </n-content-reveal>

  <n-content-reveal direction="up" delay="300" duration="600" animation-distance="20%">
    <article class="p-3 border rounded">
      <strong>3. Actions</strong> — Decoupled event bus commands triggered straight from HTML.
    </article>
  </n-content-reveal>
</div>
```
