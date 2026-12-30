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

This element wraps the video player of your choice, so it can act as a
presentation timing source for `<n-presentation>` and respond to video
actions (`play`, `pause`, `resume`, and `mute`) on the `video` action topic.

The player can be a native `<video>`, a YouTube or Vimeo `<iframe>`, or any
element with the media element API, such as `<youtube-video>`,
`<vimeo-video>` or Video.js 10.

When a `<video-player>` child is present (or `videojs`, `videojs-version`, or
`videojs-src` is configured), `<n-video>` automatically loads Video.js 10 at
runtime from jsDelivr CDN (`@videojs/cdn`).

## Usage

### Basic

Wrap the video player of your choice inside `<n-video>` to drive `<n-presentation>` timed elements and control playback through the `video` action topic (`play`, `pause`, `resume`, `mute`).

```html
<n-elements></n-elements>

<n-presentation>
  <n-video>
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


### With Other Players

Any element that has the `play()` and `pause()` methods, the `currentTime`, `duration` and `muted` properties, and the `timeupdate`, `loadedmetadata` and `ended` events of a native `<video>` works inside `<n-video>`. For example, the [`<youtube-video>`](https://www.npmjs.com/package/youtube-video-element) element:

```html
<script
  type="module"
  src="https://cdn.jsdelivr.net/npm/youtube-video-element@1/+esm"
></script>

<n-video>
  <youtube-video
    controls
    src="https://www.youtube.com/watch?v=aqz-KE-bpKQ"
  ></youtube-video>
</n-video>
```

If your player uses other names, set them. Use `target-element` when `<n-video>` contains more than one player:

```html
<n-video
  target-element="my-player"
  ready-event="player-ready"
  time-event="progress"
  time-property="position"
  duration-property="length"
  end-event="finished"
>
  <my-player></my-player>
</n-video>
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


### With Youtube and Vimeo

Place a YouTube or Vimeo embed inside `<n-video>`. Its time drives `<n-presentation>`, and the `video` actions control it, the same as any other player. No extra scripts are loaded.

```html
<n-elements></n-elements>
<n-presentation>
  <n-video>
    <iframe
      width="560"
      height="315"
      src="https://www.youtube.com/embed/aqz-KE-bpKQ"
      title="Big Buck Bunny"
      allow="autoplay; encrypted-media; picture-in-picture"
      allowfullscreen
    ></iframe>
  </n-video>

  <div hidden n-in-time="3" n-out-time="6">
    <p>This content appears from 3 to 6 seconds.</p>
  </div>
</n-presentation>
```

For Vimeo, use its embed URL:

```html
<n-video>
  <iframe
    width="560"
    height="315"
    src="https://player.vimeo.com/video/32001208"
    title="Earth"
    allow="autoplay; fullscreen; picture-in-picture"
    allowfullscreen
  ></iframe>
</n-video>
```

Browsers can block a `play` action until the visitor interacts with the page or the player.



## Properties

| Property             | Attribute           | Description                                                                                                                                                                                               | Type                                                                                 | Default         |
| -------------------- | ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | --------------- |
| `debug`              | `debug`             | Enable debug logging for video timer and action events.                                                                                                                                                   | `boolean`                                                                            | `false`         |
| `durationProperty`   | `duration-property` | The property name on the target media element that holds the total duration in seconds. Default is `duration`.                                                                                            | `string`                                                                             | `'duration'`    |
| `endEvent`           | `end-event`         | The DOM event name emitted when media playback ends. Default is `ended`.                                                                                                                                  | `string`                                                                             | `'ended'`       |
| `readyEvent`         | `ready-event`       | The DOM event name emitted when the media element is ready for playback. Default is `ready`, which also observes `loadedmetadata` and `canplay`.                                                          | `string`                                                                             | `'ready'`       |
| `targetElement`      | `target-element`    | CSS selector for the child player that emits time-update, ready, and ended events. By default, the first `<video>`, YouTube or Vimeo `<iframe>`, or other player element is used.                         | `string`                                                                             | `'video'`       |
| `timeEvent`          | `time-event`        | The DOM event name emitted when playback time updates. Default is `timeupdate`.                                                                                                                           | `string`                                                                             | `'timeupdate'`  |
| `timeProperty`       | `time-property`     | The property name on the target media element that holds the current playback time in seconds. Default is `currentTime`.                                                                                  | `string`                                                                             | `'currentTime'` |
| `timer` _(required)_ | --                  | Normalized `ITimer` instance created once the target media element emits its ready event.                                                                                                                 | `ITimer`                                                                             | `undefined`     |
| `videojs`            | `videojs`           | Load Video.js 10 (`@videojs/cdn`) at runtime from jsDelivr CDN. Enabled automatically when a `<video-player>` child or `videojs-version` / `videojs-src` attribute is present.                            | `boolean`                                                                            | `false`         |
| `videojsSkin`        | `videojs-skin`      | The `@videojs/cdn` v10 bundle preset to load when using `videojs-version`: `'video'` (default skin), `'video-neutral'`, `'video-compat'`, `'video-scaffold'`, or `'video-player'` (unstyled player only). | `"video"`, `"video-compat"`, `"video-neutral"`, `"video-player"`, `"video-scaffold"` | `'video'`       |
| `videojsSrc`         | `videojs-src`       | Custom ES module script URL for Video.js 10 (overrides `videojs-version` and `videojs-skin`). Useful for self-hosting or custom CDN paths.                                                                | `string`, `undefined`                                                                | `undefined`     |
| `videojsVersion`     | `videojs-version`   | The exact version of `@videojs/cdn` (Video.js 10) to load at runtime from jsDelivr CDN when Video.js is enabled. Defaults to `'10.10.0'`. Overridden by `videojs-src`.                                    | `string`, `undefined`                                                                | `undefined`     |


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

NENT v1.0.0 - Copyright 2022 [all rights reserved]
