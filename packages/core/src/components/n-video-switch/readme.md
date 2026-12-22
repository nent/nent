# N-VIDEO-SWITCH

The `<n-video-switch>` element displays a checkbox to control the autoplay setting used for video playback - as well as automatic navigation to the next page when a video ends.

Default: enabled

<!-- Auto Generated Below -->


## Overview

This element renders a checkbox to control the video autoplay setting,
used for video playback as well as automatic navigation to the next page
when a video ends. Enabled by default.

## Usage

### Basic

Add `<n-video-switch>` to any page to let users toggle the video autoplay preference. Use `input-id` to associate a `<label>`, `input-class` to style the rendered `<input type="checkbox">`, and `data-provider` to configure where the preference is persisted (default `storage`).

```html
<n-data></n-data>

<label for="video-autoplay">
  <n-video-switch
    input-id="video-autoplay"
    input-class="form-check-input"
    data-provider="storage">
  </n-video-switch>
  Autoplay Videos
</label>
```


### With-videojs

Pair `<n-video-switch>` with an `<n-video>` wrapper around a [Video.js 10](https://videojs.org) `<video-player>` inside `<n-presentation>`. When `<video-player>` is present, `<n-video>` automatically loads `@videojs/cdn` at runtime (configurable via `videojs-version`, `videojs-skin`, or `videojs-src`).

```html
<n-data></n-data>
<n-elements></n-elements>

<label for="videojs-autoplay">
  <n-video-switch input-id="videojs-autoplay"></n-video-switch>
  Autoplay Video
</label>

<n-presentation next-after analytics-event="pres-video">
  <n-video videojs-version="10.10.0">
    <video-player>
      <video-skin>
        <video
          src="/media/intro.mp4"
          crossorigin="anonymous"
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
  <div hidden n-in-time="6" n-out-time="10" class="fade-in">
    <h3>Finally...</h3>
    <p>This content shows until the end.</p>
  </div>
</n-presentation>
```



## Properties

| Property       | Attribute       | Description                                                                      | Type                  | Default     |
| -------------- | --------------- | -------------------------------------------------------------------------------- | --------------------- | ----------- |
| `dataProvider` | `data-provider` | The name of the data provider used to persist the video autoplay state.          | `string`              | `'storage'` |
| `inputClass`   | `input-class`   | CSS class name(s) to apply directly to the rendered checkbox `<input>` element.  | `string`, `undefined` | `undefined` |
| `inputId`      | `input-id`      | The `id` attribute to apply directly to the rendered checkbox `<input>` element. | `string`, `undefined` | `undefined` |


----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
