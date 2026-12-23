# N-AUDIO-ACTION-MUSIC-LOAD

The `<n-audio-action-music-load>` element declaratively loads, queues, or plays background music tracks in [`<n-audio>`](/components/n-audio). Place it at the document level for a site-wide soundtrack or inside [`<n-view>`](/components/n-view) / [`<n-view-prompt>`](/components/n-view-prompt) routes to tie music directly to navigation.

When rendered (unless `defer-load` is set), the element automatically dispatches a music load action on the `audio` topic and waits for `<n-audio>` to finish initializing if Howler.js is still loading.

## Key Concepts

- **Load Modes (`mode`)**:
  - `queue` *(default)* — Appends the track to the music queue. If nothing is currently playing, it starts immediately; otherwise it plays after the active track finishes.
  - `play` — Loads the file and immediately starts playing it, stopping any active music track.
  - `load` — Preloads the audio file silently into the music loader without playing. Start it later with [`<n-audio-action-music command="start" track-id="...">`](/components/n-audio-action-music).
- **Discard Strategies (`discard`)**:
  - `route` *(default)* — Stops and unloads the track whenever the active route changes.
  - `next` — Discards the track when another music track starts playing or when the route changes.
  - `none` — Keeps the track alive across route changes until explicitly replaced or destroyed.
- **Looping (`loop`)**: Off by default (`false`). Add `loop` to repeat the music track continuously until it is discarded or replaced.
- **Deferred & Conditional Loading (`defer-load`)**: Add `defer-load` to skip automatic loading on render. Trigger loading later by removing the attribute, setting `deferLoad = false`, calling `sendAction()`, or wrapping the element inside an [`<n-action-activator>`](/components/n-action-activator).

## Related

- [Audio Guide](/audio) · [Actions Guide](/actions) · [Routing Guide](/routing)
- [`<n-audio>`](/components/n-audio) · [`<n-audio-action-music>`](/components/n-audio-action-music) · [`<n-audio-action-sound-load>`](/components/n-audio-action-sound-load) · [`<n-action-activator>`](/components/n-action-activator)

<!-- Auto Generated Below -->


## Overview

This element declares background music audio to load for a page or `<n-view>` / `<n-view-prompt>` route.
`<n-audio-action-music-load>` instructs the `<n-audio>` player to load, queue, or play music files
while defining playback and discard behaviors.

The audio player preloads or plays the track when rendered or activated,
managing its lifecycle according to the configured settings.

## Usage

### Basic

Preload a looping background track in a view (`mode="load"`) so it buffers immediately without interrupting playback, then start it on demand with `<n-audio-action-music>`.

```html
<n-audio></n-audio>

<n-audio-action-music-load
  track-id="ambient-bg"
  src="/audio/ambient-loop.mp3"
  mode="load"
  discard="route"
  loop>
</n-audio-action-music-load>

<n-action-activator target-event="click">
  <n-audio-action-music command="start" track-id="ambient-bg"></n-audio-action-music>
  <button type="button">Start Background Music</button>
</n-action-activator>

<!-- Set an initial playback volume on render -->
<n-action-activator activate="on-render" once>
  <n-audio-action-music command="volume" value="0.6"></n-audio-action-music>
</n-action-activator>
```


### Cross Route Soundtrack

Control whether background music persists across navigation or stops when leaving a route using `discard`. Use `discard="none"` for a continuous soundtrack across views and `discard="route"` for music scoped to a single view.

```html
<n-audio></n-audio>

<!-- Global soundtrack that keeps playing across route changes -->
<n-audio-action-music-load
  track-id="world-theme"
  src="/audio/world-theme.mp3"
  mode="play"
  discard="none"
  loop>
</n-audio-action-music-load>

<n-views>
  <n-view path="/" exact page-title="Lobby">
    <h1>Lobby</h1>
    <p>World theme continues playing while browsing standard views.</p>
    <n-view-link path="/boss-room">Enter Boss Room</n-view-link>
  </n-view>

  <n-view path="/boss-room" page-title="Boss Room">
    <!-- Immediately replace the soundtrack and discard when leaving /boss-room -->
    <n-audio-action-music-load
      track-id="boss-theme"
      src="/audio/boss-theme.mp3"
      mode="play"
      discard="route"
      loop>
    </n-audio-action-music-load>

    <h1>Boss Room</h1>
    <n-view-link path="/">Return to Lobby</n-view-link>
  </n-view>
</n-views>
```


### Deferred Loading

Use `defer-load` to prevent large music files from downloading on initial page render, then load and play them only when the user interacts with a control or reaches a specific state.

```html
<n-audio></n-audio>

<!-- Defer fetching until the button is clicked -->
<n-action-activator target-event="click" once>
  <n-audio-action-music-load
    track-id="bonus-track"
    src="/audio/bonus-high-res.mp3"
    mode="play"
    discard="none"
    loop
    defer-load>
  </n-audio-action-music-load>
  <button type="button">Load &amp; Play Bonus Soundtrack</button>
</n-action-activator>
```

You can also trigger a deferred loader programmatically with `sendAction()` or by toggling `deferLoad`:

```html
<n-audio-action-music-load
  id="lazy-theme"
  track-id="lazy-theme"
  src="/audio/lazy-theme.mp3"
  mode="load"
  loop
  defer-load>
</n-audio-action-music-load>

<script>
  const loader = document.getElementById('lazy-theme')
  // Load only when audio is explicitly requested
  loader.sendAction()
</script>
```


### Playlist Queue

Define multiple tracks with unique `track-id` values to queue sequential non-looping tracks (`mode="queue"`) or preload selectable themes (`mode="load"`) that users can switch between interactively.

```html
<n-audio></n-audio>

<!-- Sequential intro followed by looping main theme via the music queue -->
<n-audio-action-music-load
  track-id="intro-fanfare"
  src="/audio/intro-fanfare.mp3"
  mode="queue"
  discard="next">
</n-audio-action-music-load>

<n-audio-action-music-load
  track-id="main-loop"
  src="/audio/main-loop.mp3"
  mode="queue"
  discard="none"
  loop>
</n-audio-action-music-load>

<!-- Additional preloaded themes for manual switching -->
<n-audio-action-music-load
  track-id="calm-piano"
  src="/audio/calm-piano.mp3"
  mode="load"
  discard="none"
  loop>
</n-audio-action-music-load>

<n-audio-action-music-load
  track-id="upbeat-synth"
  src="/audio/upbeat-synth.mp3"
  mode="load"
  discard="none"
  loop>
</n-audio-action-music-load>

<div role="group" aria-label="Select soundtrack">
  <n-action-activator target-event="click">
    <n-audio-action-music command="start" track-id="calm-piano"></n-audio-action-music>
    <button type="button">Calm Piano</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-audio-action-music command="start" track-id="upbeat-synth"></n-audio-action-music>
    <button type="button">Upbeat Synth</button>
  </n-action-activator>
</div>
```



## Properties

| Property               | Attribute    | Description                                                                                                                  | Type                          | Default     |
| ---------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------- | ----------------------------- | ----------- |
| `deferLoad`            | `defer-load` | When `true`, defers sending the load action on render. Change to `false` or call `sendAction()` to load the track.           | `boolean`                     | `false`     |
| `discard`              | `discard`    | The discard strategy the audio player should use for this track when routes change (`route`, `next`, or `none`).             | `"next"`, `"none"`, `"route"` | `'route'`   |
| `loop`                 | `loop`       | Set to `true` to loop the music track continuously.                                                                          | `boolean`                     | `false`     |
| `mode`                 | `mode`       | The loading strategy that determines what the audio player should do after retrieving the file (`queue`, `play`, or `load`). | `"load"`, `"play"`, `"queue"` | `'queue'`   |
| `src` _(required)_     | `src`        | The URL or path to the music audio file.                                                                                     | `string`                      | `undefined` |
| `trackId` _(required)_ | `track-id`   | The unique identifier for this music track.                                                                                  | `string`                      | `undefined` |


## Methods

### `getAction() => Promise<EventAction<AudioInfo | AudioRequest | any>>`

Get the underlying action event instance.

#### Returns

Type: `Promise<EventAction<any>>`



### `sendAction(data?: Record<string, any>) => Promise<void>`

Send this action to the action messaging system.

#### Parameters

| Name   | Type                               | Description                                                            |
| ------ | ---------------------------------- | ---------------------------------------------------------------------- |
| `data` | `Record<string, any>`, `undefined` | Optional key-value data merged into the action payload before sending. |

#### Returns

Type: `Promise<void>`




----------------------------------------------

NENT v0.10.11 - Copyright 2022 [all rights reserved]
