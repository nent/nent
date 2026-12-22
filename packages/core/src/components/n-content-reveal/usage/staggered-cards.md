Create a staggered multi-card entrance across a grid by incrementing `delay` (in milliseconds) on each card while keeping `direction`, `duration`, and `animation-distance` consistent.

```html
<div class="card-grid">
  <n-content-reveal direction="up" delay="0" duration="600" animation-distance="20%">
    <article class="feature-card">
      <h3>1. Routing</h3>
      <p>Declarative SPA views without a JavaScript framework.</p>
    </article>
  </n-content-reveal>

  <n-content-reveal direction="up" delay="150" duration="600" animation-distance="20%">
    <article class="feature-card">
      <h3>2. Data Binding</h3>
      <p>Reactive session, storage, and cookie providers out of the box.</p>
    </article>
  </n-content-reveal>

  <n-content-reveal direction="up" delay="300" duration="600" animation-distance="20%">
    <article class="feature-card">
      <h3>3. Actions</h3>
      <p>Decoupled event bus commands triggered straight from HTML.</p>
    </article>
  </n-content-reveal>
</div>
```
