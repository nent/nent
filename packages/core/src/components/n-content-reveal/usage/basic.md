Wrap any HTML in `<n-content-reveal>` to animate it into view once it crosses the viewport visibility threshold. Customize the entrance with `direction` (`up`, `down`, `left`, `right`), `delay`, `duration`, `animation-distance`, and `trigger-distance`.

#### Default Reveal

```html
<n-content-reveal>
  <section>
    <h2>Slides up when scrolled into view</h2>
    <p>Uses default 500ms duration, 30% distance, and 33% trigger threshold.</p>
  </section>
</n-content-reveal>
```

#### Custom Direction and Timing

```html
<n-content-reveal
  direction="right"
  delay="150"
  duration="700"
  animation-distance="40%"
  trigger-distance="25%"
>
  <article class="card">
    <h3>Feature Highlight</h3>
    <p>Slides in from the left after a 150ms delay once 25% visible.</p>
  </article>
</n-content-reveal>
```
