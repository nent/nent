Adjust `trigger-distance` to control what percentage of the element must be visible in the viewport before the reveal starts. Use a low threshold for tall sections (so mobile screens can still trigger them) and a higher threshold for small callouts that should animate only when fully in view.

```html
<!-- Tall section: trigger early once 10% enters the viewport -->
<n-content-reveal trigger-distance="10%" animation-distance="12%" duration="650">
  <section class="long-case-study">
    <h2>Customer Case Study</h2>
    <p>
      Tall multi-paragraph sections benefit from a lower trigger threshold so
      they reveal reliably even on shorter mobile viewports.
    </p>
  </section>
</n-content-reveal>

<!-- Compact CTA: wait until 75% of the element is visible -->
<n-content-reveal trigger-distance="75%" direction="up" duration="450">
  <div class="cta-bar">
    <a class="button" href="/start">Get Started Now</a>
  </div>
</n-content-reveal>
```
