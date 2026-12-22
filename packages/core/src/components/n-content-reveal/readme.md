# N-CONTENT-REVEAL

Use this element to add a little flair to any HTML. It creates an entrance animation using the configured attributes to add pop to any page.

## Element

```html
<n-content-reveal 
  direction=''
  delay=''
  duration=''
  animation-distance=''
  trigger-distance=''>
  ...
</n-content-reveal>
```

<!-- Auto Generated Below -->


## Overview

Adds an entrance animation to any wrapped HTML when it scrolls into view
using an `IntersectionObserver` and the configured direction, timing, and
distance attributes.

## Usage

### Basic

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



## Properties

| Property            | Attribute            | Description                                                                      | Type                                  | Default |
| ------------------- | -------------------- | -------------------------------------------------------------------------------- | ------------------------------------- | ------- |
| `animationDistance` | `animation-distance` | How far the element moves in the animation (% of element width/height)           | `string`                              | `'30%'` |
| `delay`             | `delay`              | How long to delay the animation (ms)                                             | `number`                              | `0`     |
| `direction`         | `direction`          | Direction the element moves when animating in                                    | `"down"`, `"left"`, `"right"`, `"up"` | `'up'`  |
| `duration`          | `duration`           | How long the animation runs (ms)                                                 | `number`                              | `500`   |
| `triggerDistance`   | `trigger-distance`   | How much of the element must be visible before it animates (% of element height) | `string`                              | `'33%'` |


## Slots

| Slot | Description                                                            |
| ---- | ---------------------------------------------------------------------- |
|      | Content to animate into view when scrolled past the trigger threshold. |


----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
