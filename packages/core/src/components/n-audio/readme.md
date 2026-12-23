# N-AUDIO

The `<n-audio>` element enables the global audio engine for your application. Place it once per document to load [Howler.js](https://howlerjs.com/) at runtime and listen on the `audio` [action](/actions) topic for music and sound commands.

Internally, `<n-audio>` manages two independent players—a **music player** for looping or queued background tracks and a **sound player** for sound effects and voice-overs—so narration or UI chimes can play cleanly over background music.

## Key Concepts

- **Single Instance per Page**: Only one `<n-audio>` element is allowed per document. Mounting a second instance sets an internal error state (`Duplicate Audio Player`) and has no effect.
- **Two Separate Channels**:
  - **Music** (`<n-audio-action-music-load>` / `<n-audio-action-music>`) supports looping (`loop`), sequential queuing (`mode="queue"`), preloading (`mode="load"`), and immediate playback (`mode="play"`).
  - **Sound** (`<n-audio-action-sound-load>` / `<n-audio-action-sound>`) plays one-shot sound effects and voice-overs without looping (`mode="load"` or `mode="play"`).
- **Route-Aware Discarding**: `<n-audio>` subscribes to route-change events from `<n-views>`. Tracks marked `discard="route"` (the default) or `discard="next"` are unloaded automatically on navigation, while `discard="none"` keeps tracks alive across routes.
- **Smooth Volume Easing**: Starting a track fades volume in over 500ms, and stopping fades out over 500ms before halting playback.
- **Browser Autoplay Rules**: Browsers block audio until the visitor interacts with the page. Music set to play on load waits, then starts at the first click, tap, or key press. To wait for an explicit choice instead, use `mode="load"` and start the track from a button with [`<n-audio-action-music>`](/components/n-audio-action-music).
- **State Persistence & Data Provider**: When [`<n-data>`](/components/n-data) is active, `<n-audio>` restores and persists `audio-enabled` and `audio-muted` in the `storage` provider. Add the `data-provider` attribute to also register the read-only `audio` provider (`{{audio:hasAudio}}`, `{{audio:isPlaying}}`, `{{audio:currentMusic}}`, `{{audio:loadedMusic}}`, `{{audio:queuedMusic}}`, `{{audio:currentSound}}`, `{{audio:loadedSounds}}`).
- **Status Display & Styling**: By default `<n-audio>` is hidden. Adding `display` renders a compact status box showing playback state (`Audio Playing`, `Audio Ready`, `No Audio`, or `Audio Disabled` with an **Enable** button) and track counts (`M`, `MQ`, `ML`, `S`, `SL`). Style the shadow widget using CSS custom properties: `--display`, `--width`, `--color`, `--background-color`, `--border`, `--fill`, and `--icon-size`.

## Related

- [Audio Guide](/audio) · [Actions Guide](/actions) · [Data Guide](/data) · [Routing Guide](/routing)
- [`<n-audio-action-music-load>`](/components/n-audio-action-music-load) · [`<n-audio-action-music>`](/components/n-audio-action-music)
- [`<n-audio-action-sound-load>`](/components/n-audio-action-sound-load) · [`<n-audio-action-sound>`](/components/n-audio-action-sound)
- [`<n-audio-switch>`](/components/n-audio-switch) · [`<n-action-activator>`](/components/n-action-activator)

<!-- Auto Generated Below -->


## Overview

Use this element only once per page to enable audio features.
It will add a CDN reference to Howler.js:
<https://cdn.jsdelivr.net/npm/howler@2.2.4/dist/howler.core.min.js>

## Usage

### Basic

Add a single `<n-audio>` element near the root of your page to run the audio engine headlessly in the background while companion loader and action elements manage playback.

```html
<!-- Global headless audio engine (include once per page) -->
<n-audio></n-audio>

<!-- Preload a looping background track and a reusable UI chime -->
<n-audio-action-music-load
  track-id="ambient"
  src="/audio/ambient-loop.mp3"
  mode="load"
  discard="none"
  loop>
</n-audio-action-music-load>

<n-audio-action-sound-load
  track-id="chime"
  src="/audio/chime.mp3"
  mode="load"
  discard="none">
</n-audio-action-sound-load>

<!-- Trigger playback from user interactions -->
<n-action-activator target-event="click">
  <n-audio-action-music command="start" track-id="ambient"></n-audio-action-music>
  <button type="button">Start Soundtrack</button>
</n-action-activator>

<n-action-activator target-event="click">
  <n-audio-action-sound command="start" track-id="chime"></n-audio-action-sound>
  <button type="button">Play Chime</button>
</n-action-activator>
```


### CDN Versions

Pin a specific runtime jsDelivr CDN version of Howler.js using `howler-version` (default `'2.2.4'`), or point to a self-hosted or custom CDN bundle with `howler-src` (which overrides `howler-version`) for offline apps or strict Content Security Policies.

```html
<!-- Pin a specific Howler.js version from jsDelivr -->
<n-audio howler-version="2.2.4"></n-audio>
```

```html
<!-- Load a self-hosted Howler.js build (overrides howler-version) -->
<n-audio howler-src="/vendor/howler/howler.core.min.js"></n-audio>
```


### Data Provider

Enable `data-provider` alongside `<n-data>` to expose live audio state to templates through the `audio` provider (`hasAudio`, `isPlaying`, `currentMusic`, `loadedMusic`, `queuedMusic`, `currentSound`, and `loadedSounds`). When `<n-data>` is active, `<n-audio>` also syncs global mute and enable preferences with the `storage` provider (`audio-muted` and `audio-enabled`).

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>
<n-audio data-provider></n-audio>

<n-audio-action-music-load
  track-id="theme"
  src="/audio/theme.mp3"
  mode="load"
  discard="none"
  loop>
</n-audio-action-music-load>

<n-content-template>
  <template>
    <dl class="audio-status">
      <dt>Audio Loaded</dt>
      <dd>{{audio:hasAudio}}</dd>
      <dt>Currently Playing</dt>
      <dd>{{audio:isPlaying}}</dd>
      <dt>Muted Preference</dt>
      <dd>{{storage:audio-muted}}</dd>
    </dl>
  </template>
</n-content-template>

<n-action-activator target-event="click">
  <n-audio-action-music command="start" track-id="theme"></n-audio-action-music>
  <button type="button">Play Theme</button>
</n-action-activator>
```


### Display Status

Add `display` during development or in admin dashboards to inspect active, queued, and loaded track counts (`M`, `MQ`, `ML`, `S`, `SL`) and see whether audio is ready, playing, or disabled. Combine with `debug` for verbose console logging and customize the widget appearance using CSS custom properties.

```html
<style>
  n-audio.audio-hud {
    position: fixed;
    right: 1rem;
    bottom: 1rem;
    --width: 240px;
    --background-color: #111827;
    --color: #f9fafb;
    --border: 1px solid #374151;
  }
</style>

<n-audio class="audio-hud" display debug></n-audio>
```



## Properties

| Property        | Attribute        | Description                                                                                                       | Type                               | Default     |
| --------------- | ---------------- | ----------------------------------------------------------------------------------------------------------------- | ---------------------------------- | ----------- |
| `actions`       | --               | A reference to the action listener for testing.                                                                   | `AudioActionListener`, `undefined` | `undefined` |
| `dataProvider`  | `data-provider`  | Experimental support for providing audio-data in the data-provider system.                                        | `boolean`                          | `false`     |
| `debug`         | `debug`          | Use debug for verbose logging. Useful for figuring things out.                                                    | `boolean`                          | `false`     |
| `display`       | `display`        | The display mode enabled shows player state and stats. No track information or duration is to be displayed.       | `boolean`                          | `false`     |
| `howlerSrc`     | `howler-src`     | Custom script URL for Howler.js (overrides `howler-version`). Useful for self-hosting or custom CDN/bundle paths. | `string`, `undefined`              | `undefined` |
| `howlerVersion` | `howler-version` | The version of Howler.js to load at runtime from jsDelivr CDN. Overridden by `howler-src`.                        | `string`                           | `'2.2.4'`   |


## Dependencies

### Depends on

- [n-content-reference](../n-content-reference)

### Graph
```mermaid
graph TD;
  n-audio --> n-content-reference
  style n-audio fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

NENT v0.10.9 - Copyright 2022 [all rights reserved]
