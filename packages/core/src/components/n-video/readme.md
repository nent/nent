# N-VIDEO

`<n-video>` wraps a native HTML `<video>` or a [Video.js 10](https://videojs.org) `<video-player>` so it can serve as a live playback timeline for [`<n-presentation>`](/components/n-presentation) and respond to declarative commands on the `video` action topic.

## Key Concepts

- **Native `<video>` Support**: By default, `<n-video>` queries its first child `video` element (`target-element="video"`). Because native `<video>` elements emit `canplay` / `loadedmetadata` rather than `ready`, set `ready-event="canplay"` (or `ready-event="loadedmetadata"`) when wrapping a plain `<video>`.
- **Built-in Video.js 10 Integration**: When `<n-video>` contains a `<video-player>` child (or sets `videojs`, `videojs-version`, or `videojs-src`), it automatically loads `@videojs/cdn` v10 at runtime from jsDelivr CDN and observes `loadedmetadata` and `canplay` automatically. You can pick a skin preset with `videojs-skin` (`video`, `video-neutral`, `video-compat`, `video-scaffold`, or `video-player`) or self-host via `videojs-src`.
- **Presentation Timeline Sync**: Once ready, `<n-video>` exposes a `VideoTimer` instance and emits `ready`. Place it inside [`<n-presentation>`](/components/n-presentation) to drive timed elements (`n-in-time`, `n-out-time`, `n-time-to`, `n-percentage-to`), timed actions (`activate="at-time"`, `activate="at-time-end"`), view-time analytics, and `next-after` route navigation.
- **Declarative Playback Actions**: Any [`<n-action topic="video">`](/actions) can control the wrapped media element using `play`, `pause`, `resume`, and `mute` (`{ "value": true | false }`).

> See [`<n-presentation>`](/components/n-presentation), [`<n-video-switch>`](/components/n-video-switch), [`<n-elements>`](/components/n-elements), and the [Actions guide](/actions) for related documentation.

<!-- Auto Generated Below -->


## Overview

This element wraps a native `<video>` or Video.js 10 (`<video-player>`)
element so it can act as a presentation timing source for `<n-presentation>`
and respond to video actions (`play`, `pause`, `resume`, and `mute`) on the
`video` action topic.

When a `<video-player>` child is present (or `videojs`, `videojs-version`, or
`videojs-src` is configured), `<n-video>` automatically loads Video.js 10 at
runtime from jsDelivr CDN (`@videojs/cdn`).

## Usage

### Basic

Wrap a native `<video>` (or compatible media player element) inside `<n-video>` to drive `<n-presentation>` timed elements and control playback through the `video` action topic (`play`, `pause`, `resume`, `mute`).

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

<n-action-activator target-event="click">
  <n-action topic="video" command="pause"></n-action>
  <button type="button">Pause Video</button>
</n-action-activator>
```


### Playback Actions

Control playback declaratively from anywhere on the page using `<n-action topic="video">` with the `play`, `pause`, `resume`, and `mute` commands.

```html
<n-video videojs-version="10.10.0">
  <video-player>
    <video-skin>
      <video src="/media/product-tour.mp4" playsinline></video>
    </video-skin>
  </video-player>
</n-video>

<div class="controls">
  <n-action-activator activate="on-element-event" target-event="click">
    <button type="button">Play</button>
    <n-action topic="video" command="play"></n-action>
  </n-action-activator>

  <n-action-activator activate="on-element-event" target-event="click">
    <button type="button">Pause</button>
    <n-action topic="video" command="pause"></n-action>
  </n-action-activator>

  <n-action-activator activate="on-element-event" target-event="click">
    <button type="button">Mute</button>
    <n-action topic="video" command="mute">
      <script type="application/json">{ "value": true }</script>
    </n-action>
  </n-action-activator>

  <n-action-activator activate="on-element-event" target-event="click">
    <button type="button">Unmute</button>
    <n-action topic="video" command="mute">
      <script type="application/json">{ "value": false }</script>
    </n-action>
  </n-action-activator>
</div>
```


### Timed Actions and Navigation

Trigger actions at specific video timestamps with `<n-action-activator activate="at-time">` and handle completion with `activate="at-time-end"` or `<n-presentation next-after>` for interactive video lessons and guided product tours.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>
<n-elements></n-elements>

<n-presentation next-after="/lesson-2" analytics-event="lesson-1-video">
  <n-video videojs-version="10.10.0">
    <video-player>
      <video-skin>
        <video src="/media/lesson-1.mp4" playsinline></video>
      </video-skin>
    </video-player>
  </n-video>

  <aside id="chapter-cta" hidden>
    <p>Download the companion worksheet while watching this section.</p>
    <a href="/downloads/lesson-1.pdf" target="_blank">Download PDF</a>
  </aside>

  <!-- Reveal a resource banner 10 seconds into the video -->
  <n-action-activator activate="at-time" time="10">
    <n-action
      topic="elements"
      command="remove-attribute"
      data-selector="#chapter-cta"
      data-attribute="hidden">
    </n-action>
  </n-action-activator>

  <!-- Record completion before navigating to /lesson-2 -->
  <n-action-activator activate="at-time-end">
    <n-action
      topic="storage"
      command="set-data"
      data-lesson1-complete="true">
    </n-action>
  </n-action-activator>
</n-presentation>
```


### With Video.js

Wrap a [Video.js 10](https://videojs.org) `<video-player>` inside `<n-video>` to automatically load `@videojs/cdn` at runtime (only when used) and bind its native `<video>` timeline to `<n-presentation>`.

```html
<n-elements></n-elements>
<n-presentation next-after analytics-event="pres-video">
  <n-video videojs-version="10.10.0">
    <video-player>
      <video-skin>
        <video
          src="/assets/demo.webm"
          playsinline
        ></video>
      </video-skin>
    </video-player>
  </n-video>

  <div hidden n-in-time="0" n-out-time="3" class="fade-in">
    <h3>First</h3>
    <p>This content appears for the first 3 seconds.</p>
  </div>
  <div hidden n-in-time="3" n-out-time="6" class="fade-in">
    <h3>Then...</h3>
    <p>This content appears from 3 to 6 seconds.</p>
  </div>
</n-presentation>
```

You can also choose another `@videojs/cdn` preset with `videojs-skin` (`video`, `video-neutral`, `video-compat`, `video-scaffold`, or `video-player`) or point to a self-hosted module with `videojs-src`:

```html
<n-video videojs-src="/vendor/videojs/video.js">
  <video-player>
    <video-skin>
      <video src="/media/intro.mp4" playsinline></video>
    </video-skin>
  </video-player>
</n-video>
```



## Properties

| Property             | Attribute           | Description                                                                                                                                                                                                                                                   | Type                                                                                 | Default         |
| -------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | --------------- |
| `debug`              | `debug`             | Enable debug logging for video timer and action events.                                                                                                                                                                                                       | `boolean`                                                                            | `false`         |
| `durationProperty`   | `duration-property` | The property name on the target media element that holds the total duration in seconds. Default is `duration`.                                                                                                                                                | `string`                                                                             | `'duration'`    |
| `endEvent`           | `end-event`         | The DOM event name emitted when media playback ends. Default is `ended`.                                                                                                                                                                                      | `string`                                                                             | `'ended'`       |
| `readyEvent`         | `ready-event`       | The DOM event name emitted when the media element is ready for playback. For native `<video>` elements, use `loadedmetadata` or `canplay`. When wrapping a Video.js 10 `<video-player>`, `loadedmetadata` is also observed automatically. Default is `ready`. | `string`                                                                             | `'ready'`       |
| `targetElement`      | `target-element`    | CSS selector for the child media element that emits time-update, ready, and ended events.                                                                                                                                                                     | `string`                                                                             | `'video'`       |
| `timeEvent`          | `time-event`        | The DOM event name emitted when playback time updates. Default is `timeupdate`.                                                                                                                                                                               | `string`                                                                             | `'timeupdate'`  |
| `timeProperty`       | `time-property`     | The property name on the target media element that holds the current playback time in seconds. Default is `currentTime`.                                                                                                                                      | `string`                                                                             | `'currentTime'` |
| `timer` _(required)_ | --                  | Normalized `ITimer` instance created once the target media element emits its ready event.                                                                                                                                                                     | `ITimer`                                                                             | `undefined`     |
| `videojs`            | `videojs`           | Load Video.js 10 (`@videojs/cdn`) at runtime from jsDelivr CDN. Enabled automatically when a `<video-player>` child or `videojs-version` / `videojs-src` attribute is present.                                                                                | `boolean`                                                                            | `false`         |
| `videojsSkin`        | `videojs-skin`      | The `@videojs/cdn` v10 bundle preset to load when using `videojs-version`: `'video'` (default skin), `'video-neutral'`, `'video-compat'`, `'video-scaffold'`, or `'video-player'` (unstyled player only).                                                     | `"video"`, `"video-compat"`, `"video-neutral"`, `"video-player"`, `"video-scaffold"` | `'video'`       |
| `videojsSrc`         | `videojs-src`       | Custom ES module script URL for Video.js 10 (overrides `videojs-version` and `videojs-skin`). Useful for self-hosting or custom CDN paths.                                                                                                                    | `string`, `undefined`                                                                | `undefined`     |
| `videojsVersion`     | `videojs-version`   | The exact version of `@videojs/cdn` (Video.js 10) to load at runtime from jsDelivr CDN when Video.js is enabled. Defaults to `'10.10.0'`. Overridden by `videojs-src`.                                                                                        | `string`, `undefined`                                                                | `undefined`     |


## Events

| Event   | Description                                                                                                                            | Type               |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `ready` | Emitted when the target media element is ready and the timer is initialized, signaling `<n-presentation>` that it can begin listening. | `CustomEvent<any>` |


## Dependencies

### Depends on

- [n-content-reference](../n-content-reference)

### Graph
```mermaid
graph TD;
  n-video --> n-content-reference
  style n-video fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

NENT v0.10.11 - Copyright 2022 [all rights reserved]
