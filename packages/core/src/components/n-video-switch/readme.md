# N-VIDEO-SWITCH

`<n-video-switch>` renders a light-DOM checkbox (`<input type="checkbox">`) that lets users toggle NENT's shared video autoplay preference (`videoState.autoplay`, enabled by default). This setting can be read across your app to control automatic video playback and end-of-video navigation.

## Key Concepts

- **Automatic Persistence**: When [`<n-data>`](/components/n-data) and a matching provider (default `storage`, provided by [`<n-data-storage>`](/components/n-data-storage)) are present, `<n-video-switch>` reads and writes the `'autoplay'` key (`'true'` or `'false'`) automatically. Change `data-provider` to `'session'` or `'cookie'` to adjust persistence lifetime.
- **Accessible Styling**: Because `<n-video-switch>` uses light DOM (`shadow: false`), you can pass `input-id` to link an external `<label for="...">` and `input-class` to style the rendered `<input type="checkbox">` with your design system or custom toggle-switch CSS.
- **Reactive State**: Toggling the switch updates `videoState.autoplay`, saves the value to the configured data provider, and emits the `autoplay` event on NENT's event bus so other components (and `{{storage:autoplay}}` expressions) stay in sync.

> See [`<n-video>`](/components/n-video), [`<n-presentation>`](/components/n-presentation), [`<n-data-storage>`](/components/n-data-storage), and the [Data guide](/data) for related documentation.

<!-- Auto Generated Below -->


## Overview

This element renders a checkbox to control the video autoplay setting,
used for video playback as well as automatic navigation to the next page
when a video ends. Enabled by default.

## Usage

### Basic

Add `<n-video-switch>` to any page or settings menu to let users toggle the video autoplay preference. Use `input-id` to associate a `<label>`, `input-class` to style the rendered `<input type="checkbox">`, and `data-provider` to choose where the `'autoplay'` preference is persisted (default `storage`).

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>

<label for="video-autoplay">
  <n-video-switch
    input-id="video-autoplay"
    input-class="form-check-input"
    data-provider="storage">
  </n-video-switch>
  Autoplay Videos
</label>
```


### Custom Toggle Styling

Because `<n-video-switch>` renders a standard `<input type="checkbox">` in light DOM, you can style it as a pill toggle switch using `input-id`, `input-class`, and standard CSS without shadow DOM barriers.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>

<style>
  .toggle-control {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
  }
  .toggle-checkbox {
    appearance: none;
    width: 2.5rem;
    height: 1.4rem;
    border-radius: 999px;
    background: #cbd5e1;
    position: relative;
    transition: background 0.2s ease;
  }
  .toggle-checkbox::after {
    content: '';
    position: absolute;
    top: 2px;
    left: 2px;
    width: 1.15rem;
    height: 1.15rem;
    border-radius: 50%;
    background: #ffffff;
    transition: transform 0.2s ease;
  }
  .toggle-checkbox:checked {
    background: #2563eb;
  }
  .toggle-checkbox:checked::after {
    transform: translateX(1.1rem);
  }
</style>

<label class="toggle-control" for="autoplay-toggle">
  <n-video-switch
    input-id="autoplay-toggle"
    input-class="toggle-checkbox">
  </n-video-switch>
  <span>Auto-advance lessons</span>
</label>
```


### Session Persistence

Point `data-provider` to `session` (backed by `<n-data-session>`) when you only want the autoplay preference to persist for the current browser tab, and react to `{{session:autoplay}}` in conditional UI or timed actions.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<label for="session-autoplay">
  <n-video-switch
    input-id="session-autoplay"
    data-provider="session">
  </n-video-switch>
  Autoplay for this session
</label>

<n-content-show when="{{session:autoplay?true}} == true">
  <p>The next video will start automatically when this one finishes.</p>
</n-content-show>

<n-content-show when="{{session:autoplay?true}} == false">
  <p>Manual mode active — click Next whenever you are ready to continue.</p>
</n-content-show>
```


### With Video.js

Pair `<n-video-switch>` with an `<n-video>` wrapper around a [Video.js 10](https://videojs.org) `<video-player>` inside `<n-presentation>`. When `<video-player>` is present, `<n-video>` automatically loads `@videojs/cdn` at runtime (configurable via `videojs-version`, `videojs-skin`, or `videojs-src`).

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>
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

NENT v0.10.11 - Copyright 2022 [all rights reserved]
