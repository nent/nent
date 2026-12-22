# N-VIDEO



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


### With-videojs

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

NENT v0.10.8 - Copyright 2022 [all rights reserved]
