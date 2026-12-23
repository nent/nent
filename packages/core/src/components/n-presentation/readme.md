# N-PRESENTATION

`<n-presentation>` creates a synchronized timeline stage for driving timed UI updates, actions, analytics, and route transitions. It binds to a timing source — either an [`<n-video>`](/components/n-video) player or a standalone [`<n-presentation-timer>`](/components/n-presentation-timer) — and coordinates everything inside the stage along that timeline.

## How It Works

1. **Timer Binding**: By default, `<n-presentation>` locates the first `<n-presentation-timer>` (or falls back to `<n-video>`) inside itself or the document. Set `timer-element` to a CSS selector when multiple timers or videos exist on the page.
2. **Timed Actions**: As the timer ticks and finishes, `<n-presentation>` activates child [`<n-presentation-action>`](/components/n-presentation-action) elements (`time="2"`, `time="end"`) as well as [`<n-action-activator>`](/components/n-action-activator) elements using `activate="at-time"` or `activate="at-time-end"`.
3. **Timed Elements**: When [`<n-elements>`](/components/n-elements) is installed, any descendant inside `<n-presentation>` can declare timed HTML attributes without writing JavaScript:
   - `n-in-time` / `n-out-time`: show or hide an element at specific timestamps (in seconds). Add `hidden` initially for elements that enter later.
   - `n-in-class` / `n-out-class`: add CSS animation classes when entering or exiting a time window instead of toggling `hidden`.
   - `n-time-to` / `n-percentage-to`: write the live elapsed seconds or completion percentage into an element's text content or a named attribute (such as `value` on `<progress>`).
4. **Route Sync & Analytics**: Inside an [`<n-view>`](/components/n-view) or [`<n-view-prompt>`](/components/n-view-prompt), the presentation automatically subscribes on exact route match and restores timed elements when navigating away. Set `next-after` (`true` or a target path) to navigate automatically on completion, and `analytics-event` to emit view-time percentage events to [`<n-app-analytics>`](/components/n-app-analytics).

> See [`<n-presentation-timer>`](/components/n-presentation-timer), [`<n-video>`](/components/n-video), [`<n-presentation-action>`](/components/n-presentation-action), [`<n-elements>`](/components/n-elements), and the [Actions guide](/actions) for related documentation.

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

Use `<n-presentation-timer>` when you want to stage animations, reveals, or actions along a timeline without a video. Add `next-after` inside a routed `<n-view>` to advance automatically when the timer completes.

```html
<n-elements></n-elements>

<n-presentation next-after>
  <n-presentation-timer duration="5" display></n-presentation-timer>

  <div id="hero">Welcome!</div>
  <progress max="1" value="0" n-percentage-to="value"></progress>

  <n-presentation-action
    time="2"
    topic="elements"
    command="add-classes"
    data-selector="#hero"
    data-classes="fade-in">
  </n-presentation-action>
</n-presentation>
```


### Basic-with-video

Drive timed presentation actions directly from a [Video.js 10](https://videojs.org) player by nesting `<n-video>` with `<video-player>` and `<video-skin>` inside `<n-presentation>`. Native `<video>` elements are also supported by setting `ready-event="canplay"` on `<n-video>`.

```html
<n-elements></n-elements>

<n-presentation analytics-event="intro-video">
  <n-video videojs-version="10.10.0">
    <video-player>
      <video-skin>
        <video src="/media/intro.mp4" playsinline></video>
      </video-skin>
    </video-player>
  </n-video>

  <div id="callout">Featured Callout</div>

  <n-presentation-action
    time="2"
    topic="elements"
    command="add-classes"
    data-selector="#callout"
    data-classes="fade-in">
  </n-presentation-action>
</n-presentation>
```

> Note: When using `<n-video>`, the video's playback time acts as the timing source, so scrubbing, pausing, and seeking stay synchronized with timed actions and elements.


### Video-timed-elements

With `<n-elements>` enabled, child elements inside `<n-presentation>` can declare `n-in-time`, `n-out-time`, `n-in-class`, and `n-out-class` attributes (in seconds) to synchronize captions, overlays, or slide cues with a Video.js 10 player.

```html
<n-elements></n-elements>

<n-presentation>
  <n-video videojs-version="10.10.0">
    <video-player>
      <video-skin>
        <video
          src="/media/lightshow.webm"
          crossorigin="anonymous"
          playsinline>
        </video>
      </video-skin>
    </video-player>
  </n-video>

  <div hidden n-in-time="0" n-out-time="3" n-in-class="fade-in" n-out-class="fade-out">
    <h3>First</h3>
    <p>This content appears for the first 3 seconds.</p>
  </div>
  <div hidden n-in-time="3" n-out-time="6" n-in-class="fade-in" n-out-class="fade-out">
    <h3>Then...</h3>
    <p>This content appears from 3 to 6 seconds.</p>
  </div>
  <div hidden n-in-time="6" n-out-time="10" n-in-class="fade-in">
    <h3>Finally...</h3>
    <p>This content shows until the end.</p>
  </div>
</n-presentation>
```

> Note: Timed element attributes (`n-in-time`, `n-out-time`, `n-in-class`, `n-out-class`, `n-time-to`, `n-percentage-to`) require the [`<n-elements>`](/components/n-elements) extension.


### With-action-activator

Use `<n-action-activator activate="at-time" time="...">` inside `<n-presentation>` when you need to group and fire multiple actions together at a specific timestamp (in seconds).

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>
<n-elements></n-elements>

<n-presentation>
  <n-presentation-timer duration="5"></n-presentation-timer>
  <div id="animation">Watch this animate at 2 seconds.</div>

  <n-action-activator activate="at-time" time="2">
    <n-action
      topic="elements"
      command="add-classes"
      data-selector="#animation"
      data-classes="fade-in">
    </n-action>
    <n-action
      topic="session"
      command="set-data"
      data-intro-seen="true">
    </n-action>
  </n-action-activator>
</n-presentation>
```


### With-action-activator-at-time

Use `<n-action-activator activate="at-time-end">` inside `<n-presentation>` to trigger one or more end-of-presentation actions when a Video.js 10 video or timer completes — such as revealing an end-card CTA and recording completion in storage.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>
<n-elements></n-elements>

<n-presentation>
  <n-video videojs-version="10.10.0">
    <video-player>
      <video-skin>
        <video src="/media/intro.mp4" playsinline></video>
      </video-skin>
    </video-player>
  </n-video>

  <div id="end-card" hidden>
    <h3>Thanks for watching!</h3>
    <n-view-link path="/next-lesson">Continue</n-view-link>
  </div>

  <n-action-activator activate="at-time-end">
    <n-action
      topic="elements"
      command="remove-attribute"
      data-selector="#end-card"
      data-attribute="hidden">
    </n-action>
    <n-action
      topic="storage"
      command="set-data"
      data-intro-completed="true">
    </n-action>
  </n-action-activator>
</n-presentation>
```

> Note: The `at-time-end` activation strategy fires when the timer duration elapses or the video playback ends.



## Properties

| Property         | Attribute         | Description                                                                                                                                        | Type                  | Default     |
| ---------------- | ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- | ----------- |
| `analyticsEvent` | `analytics-event` | Analytics event name used to report view-time percentages for this presentation.                                                                   | `string \| undefined` | `undefined` |
| `debug`          | `debug`           | Enable debug logging for presentation timing, timed elements, and route sync events.                                                               | `boolean`             | `false`     |
| `nextAfter`      | `next-after`      | Navigate to the next route when the timer ends (`true`), or to a specific route path string.                                                       | `boolean \| string`   | `false`     |
| `timerElement`   | `timer-element`   | CSS selector for the timer element to bind for interval and end events. If omitted, searches for `<n-presentation-timer>` first, then `<n-video>`. | `null \| string`      | `null`      |


----------------------------------------------

NENT v0.10.11 - Copyright 2022 [all rights reserved]
