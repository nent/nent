# N-CONTENT-REVEAL

`<n-content-reveal>` adds scroll-triggered entrance animations to any wrapped HTML using the browser's native `IntersectionObserver` and CSS keyframe transitions—with zero custom JavaScript. Wrap hero sections, feature cards, callouts, or media blocks to slide and fade them smoothly into view as visitors scroll down the page.

## Key Concepts

- **Motion direction**: `direction` (`up`, `down`, `left`, or `right`, default `'up'`) describes the direction the content travels as it animates into its resting position. For example, `direction="up"` starts shifted downward by `animation-distance` and slides upward into place, while `direction="right"` slides in from the left.
- **One-shot intersection trigger**: Content starts at `opacity: 0` inside a `display: block` Shadow DOM host. Once the visible fraction reaches `trigger-distance` (default `'33%'`, converted to an `IntersectionObserver` threshold of `0.33`), the animation plays once and the observer disconnects automatically.
- **Tuning for tall sections**: Very tall elements may never reach `33%` visibility at once on smaller screens. Lower `trigger-distance` (for example, `'10%'` or `'5%'`) on tall blocks so they always reveal reliably.

## Related

- [`<n-content-show>`](/components/n-content-show) — Conditionally show or hide content using data predicates.
- [`<n-content-include>`](/components/n-content-include) — Load remote HTML fragments that can be wrapped inside `<n-content-reveal>`.
- [Content Guide](/content)

<!-- Auto Generated Below -->


## Overview

Adds an entrance animation to any wrapped HTML when it scrolls into view
using an `IntersectionObserver` and the configured direction, timing, and
distance attributes.

## Usage

### Basic

Wrap any section or element in `<n-content-reveal>` with no attributes to get a subtle upward slide-and-fade entrance (`direction="up"`, `duration="500"`, `animation-distance="30%"`, `trigger-distance="33%"`).

```html
<n-content-reveal>
  <section class="intro-banner">
    <h2>Built for the Open Web</h2>
    <p>
      Standard HTML elements that animate smoothly into view as soon as a
      third of the section enters the viewport.
    </p>
  </section>
</n-content-reveal>
```


### Directional-slides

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


### Staggered-cards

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


### Trigger-threshold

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



## Properties

| Property            | Attribute            | Description                                                                      | Type                                  | Default |
| ------------------- | -------------------- | -------------------------------------------------------------------------------- | ------------------------------------- | ------- |
| `animationDistance` | `animation-distance` | How far the element moves in the animation (% of element width/height)           | `string`                              | `'30%'` |
| `delay`             | `delay`              | How long to delay the animation (ms)                                             | `number`                              | `0`     |
| `direction`         | `direction`          | Direction the element moves when animating in                                    | `"down" \| "left" \| "right" \| "up"` | `'up'`  |
| `duration`          | `duration`           | How long the animation runs (ms)                                                 | `number`                              | `500`   |
| `triggerDistance`   | `trigger-distance`   | How much of the element must be visible before it animates (% of element height) | `string`                              | `'33%'` |


## Slots

| Slot | Description                                                            |
| ---- | ---------------------------------------------------------------------- |
|      | Content to animate into view when scrolled past the trigger threshold. |


----------------------------------------------

NENT v0.10.11 - Copyright 2022 [all rights reserved]
