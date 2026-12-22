Combine `direction="left"`, `direction="right"`, `direction="up"`, and `direction="down"` with custom `animation-distance` and `duration` for split-column feature sections or opposing hero callouts.

```html
<section class="split-feature">
  <!-- Moves rightward (enters from the left) -->
  <n-content-reveal
    direction="right"
    duration="700"
    animation-distance="25%"
  >
    <div class="copy">
      <h2>Ship Less JavaScript</h2>
      <p>Compose rich, interactive pages using portable Web Components.</p>
    </div>
  </n-content-reveal>

  <!-- Moves leftward (enters from the right) -->
  <n-content-reveal
    direction="left"
    delay="100"
    duration="700"
    animation-distance="25%"
  >
    <img src="/assets/architecture-diagram.svg" alt="Architecture overview" />
  </n-content-reveal>
</section>

<!-- Moves downward (enters from above) -->
<n-content-reveal direction="down" duration="450" animation-distance="15%">
  <p class="eyebrow">Trusted by teams everywhere</p>
</n-content-reveal>
```
