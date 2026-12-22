# N-PRESENTATION

The presentation component is a time stage for which actions can be activated along a timeline. Presentations require a timer element, like a [`n-video`](/components/n-video). If there isn't a video to use for time, NENT ships with a basic timer [`n-presentation-timer`](/components/n-presentation-timer) to create a timeline. This way you can set a duration and activate animations or sound on your own.


## Timed ELements

In addition to [`actions`](/actions), you can place easy-to-use timed attributes on any element within the stage to synchronize them directly. 

> ℹ️ Note: To enable this feature, you have to install the [`n-elements`](/elements) extension.

See [presentation elements](./elements) for more information.


<!-- Auto Generated Below -->


## Overview

This element encapsulates a timed presentation. It binds to a child or document
`<n-presentation-timer>` or `<n-video>` element to receive timing events, then
delegates those events to time-based `<n-action-activator>` and `<n-presentation-action>` elements.

When `<n-elements>` is enabled, timed HTML attributes (`n-in-time`, `n-out-time`,
`n-in-class`, `n-out-class`, `n-time-to`, `n-percentage-to`) are also processed.
It can optionally navigate to the next route (or a target route) when the timer ends.

## Usage

### Basic-with-timer

Drive timed presentation actions using `<n-presentation-timer>` when no video element is present.

```html
<n-elements></n-elements>

<n-presentation>
  <n-presentation-timer duration="3"></n-presentation-timer>
  <div id="animation">Welcome!</div>
  <n-presentation-action
    time="2"
    topic="elements"
    command="add-classes"
    data-selector="#animation"
    data-classes="fadeIn">
  </n-presentation-action>
</n-presentation>
```


### Basic-with-video

Drive timed presentation actions directly from a video's playback timeline by placing an `<n-video>` element inside `<n-presentation>`.

```html
<n-elements></n-elements>

<n-presentation>
  <n-video ready-event="canplay">
    <video controls>
      <source src="/media/intro.mp4" type="video/mp4" />
    </video>
  </n-video>
  <div id="animation">Featured Callout</div>
  <n-presentation-action
    time="2"
    topic="elements"
    command="add-classes"
    data-selector="#animation"
    data-classes="fadeIn">
  </n-presentation-action>
</n-presentation>
```

> ℹ️ Note: When using `<n-video>`, the video's playback time acts as the timing source, so scrubbing, pausing, and seeking are reflected in timed actions and elements.


### Video-timed-elements

With `<n-elements>` enabled, child elements inside `<n-presentation>` can declare `n-in-time` and `n-out-time` attributes (in seconds) to show and hide automatically as the video plays.

```html
<n-elements></n-elements>

<n-presentation>
  <n-video ready-event="canplay">
    <video controls crossorigin="anonymous">
      <source
        src="/media/lightshow.webm"
        type="video/webm" />
    </video>
  </n-video>
  <div hidden n-in-time="0" n-out-time="3" class="fade-in">
    <h3>First</h3>
    <p>This content appears for the first 3 seconds.</p>
  </div>
  <div hidden n-in-time="3" n-out-time="6" class="fade-in">
    <h3>Then...</h3>
    <p>This content appears from 3 to 6 seconds.</p>
  </div>
  <div hidden n-in-time="6" n-out-time="10" class="fade-in">
    <h3>Finally...</h3>
    <p>This content shows until the end.</p>
  </div>
</n-presentation>
```

> ℹ️ Note: Timed element attributes (`n-in-time`, `n-out-time`, `n-in-class`, `n-out-class`, `n-time-to`, `n-percentage-to`) require the [`<n-elements>`](/components/n-elements) extension.


### With-action-activator

Use `<n-action-activator activate="at-time" time="...">` inside `<n-presentation>` to fire one or more actions at a specific timestamp (in seconds).

```html
<n-elements></n-elements>

<n-presentation>
  <n-presentation-timer duration="3"></n-presentation-timer>
  <div id="animation">Watch this animate at 2 seconds.</div>
  <n-action-activator activate="at-time" time="2">
    <n-action
      topic="elements"
      command="add-classes"
      data-selector="#animation"
      data-classes="fadeIn">
    </n-action>
  </n-action-activator>
</n-presentation>
```


### With-action-activator-at-time

Use `<n-action-activator activate="at-time-end">` inside `<n-presentation>` to trigger actions when the presentation timer or video completes.

```html
<n-elements></n-elements>

<n-presentation>
  <n-video ready-event="canplay">
    <video controls>
      <source src="/media/intro.mp4" type="video/mp4" />
    </video>
  </n-video>
  <div id="animation">Thanks for watching!</div>
  <n-action-activator activate="at-time-end">
    <n-action
      topic="elements"
      command="add-classes"
      data-selector="#animation"
      data-classes="fadeIn">
    </n-action>
  </n-action-activator>
</n-presentation>
```

> ℹ️ Note: The `at-time-end` activation strategy fires when the timer duration elapses or the video playback ends.



## Properties

| Property         | Attribute         | Description                                                                                                                                        | Type                  | Default     |
| ---------------- | ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- | ----------- |
| `analyticsEvent` | `analytics-event` | Analytics event name used to report view-time percentages for this presentation.                                                                   | `string`, `undefined` | `undefined` |
| `debug`          | `debug`           | Enable debug logging for presentation timing, timed elements, and route sync events.                                                               | `boolean`             | `false`     |
| `nextAfter`      | `next-after`      | Navigate to the next route when the timer ends (`true`), or to a specific route path string.                                                       | `boolean`, `string`   | `false`     |
| `timerElement`   | `timer-element`   | CSS selector for the timer element to bind for interval and end events. If omitted, searches for `<n-presentation-timer>` first, then `<n-video>`. | `null`, `string`      | `null`      |


----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
