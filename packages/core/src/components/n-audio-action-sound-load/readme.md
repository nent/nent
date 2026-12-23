# N-AUDIO-ACTION-SOUND-LOAD

The `<n-audio-action-sound-load>` element declaratively loads or plays sound effects and voice-over clips in [`<n-audio>`](/components/n-audio). Place it at the document level for reusable UI sound effects or inside [`<n-view>`](/components/n-view) / [`<n-view-prompt>`](/components/n-view-prompt) routes for view-scoped narration.

Sound clips run on the dedicated sound channel of `<n-audio>`, allowing them to play over background music without interrupting it. Sound tracks never loop (`loop` is always `false`).

## Key Concepts

- **Load Modes (`mode`)**:
  - `load` *(default)* — Preloads the audio file into the sound loader without playing. Start it on demand with [`<n-audio-action-sound command="start" track-id="...">`](/components/n-audio-action-sound).
  - `play` — Loads and immediately plays the clip, stopping any currently active sound clip. If the same `track-id` was already played during the current session (tracked via the `session` data provider or an in-memory fallback), `mode="play"` skips replaying it automatically.
  - Note: Only the music player supports queuing; although `queue` appears in the shared load-strategy type, `<n-audio>` ignores `queue` commands for sound tracks. Use `mode="load"` or `mode="play"` for sounds.
- **Discard Strategies (`discard`)**:
  - `route` *(default)* — Unloads the clip when the route changes (and destroys the loaded track once playback finishes).
  - `next` — Unloads the clip when the route changes, when another sound plays, or once playback finishes.
  - `none` — Keeps the clip loaded after playback ends and across route changes. **Use `discard="none"` for reusable UI sound effects** (button clicks, hover ticks, replayable voice-overs).
- **Single Active Sound**: Starting a new sound on the sound channel stops any currently playing clip on that channel before playing the new one.
- **Deferred Loading (`defer-load`)**: Add `defer-load` to skip automatic loading on render, then load on demand via an [`<n-action-activator>`](/components/n-action-activator) or by calling `sendAction()`.

## Related

- [Audio Guide](/audio) · [Actions Guide](/actions) · [Routing Guide](/routing) · [Presentations Guide](/presentations)
- [`<n-audio>`](/components/n-audio) · [`<n-audio-action-sound>`](/components/n-audio-action-sound) · [`<n-audio-action-music-load>`](/components/n-audio-action-music-load) · [`<n-action-activator>`](/components/n-action-activator)

<!-- Auto Generated Below -->


## Overview

This element declares sound effect or voice-over audio to load for a page or `<n-view>` / `<n-view-prompt>` route.
`<n-audio-action-sound-load>` instructs the `<n-audio>` player to load or play sound files
while defining playback and discard behaviors.

The audio player preloads or plays the track when rendered or activated,
managing its lifecycle according to the configured settings.

## Usage

### Basic

Preload a reusable UI sound effect once with `mode="load"` and `discard="none"` so it stays in memory across clicks and route changes, ready to fire instantly from any `<n-audio-action-sound>`.

```html
<n-audio></n-audio>

<!-- Keep loaded in memory so every button click plays with zero delay -->
<n-audio-action-sound-load
  track-id="button-click"
  src="/audio/click.mp3"
  mode="load"
  discard="none">
</n-audio-action-sound-load>

<n-action-activator target-event="click">
  <n-audio-action-sound command="start" track-id="button-click"></n-audio-action-sound>
  <button type="button">Save Changes</button>
</n-action-activator>

<n-action-activator target-event="click">
  <n-audio-action-sound command="start" track-id="button-click"></n-audio-action-sound>
  <button type="button">Submit Form</button>
</n-action-activator>
```


### Deferred-loading

Add `defer-load` to avoid fetching large voice-over files until a user explicitly requests them. Trigger the load declaratively inside `<n-action-activator>` or programmatically via `sendAction()`.

```html
<n-audio></n-audio>

<!-- Fetch and play an audio description only when requested -->
<n-action-activator target-event="click" once>
  <n-audio-action-sound-load
    track-id="audio-description"
    src="/audio/long-audio-description.mp3"
    mode="play"
    discard="route"
    defer-load>
  </n-audio-action-sound-load>
  <button type="button">Listen to Audio Description</button>
</n-action-activator>
```

```html
<!-- Or trigger loading programmatically from JavaScript -->
<n-audio-action-sound-load
  id="epilogue-vo"
  track-id="epilogue-vo"
  src="/audio/epilogue.mp3"
  mode="load"
  discard="none"
  defer-load>
</n-audio-action-sound-load>

<script>
  const clip = document.getElementById('epilogue-vo')
  clip.sendAction()
</script>
```


### Interactive-soundboard

Preload multiple clips with distinct `track-id` values for interactive quizzes, flashcards, or soundboards. Starting any clip on the sound channel stops the previously playing clip automatically, while `discard="none"` keeps every clip reusable.

```html
<n-audio></n-audio>

<!-- Preload multiple reusable feedback clips -->
<n-audio-action-sound-load
  track-id="sfx-correct"
  src="/audio/correct.mp3"
  mode="load"
  discard="none">
</n-audio-action-sound-load>

<n-audio-action-sound-load
  track-id="sfx-incorrect"
  src="/audio/incorrect.mp3"
  mode="load"
  discard="none">
</n-audio-action-sound-load>

<n-audio-action-sound-load
  track-id="sfx-hint"
  src="/audio/hint.mp3"
  mode="load"
  discard="next">
</n-audio-action-sound-load>

<div role="group" aria-label="Quiz audio cues">
  <n-action-activator target-event="click">
    <n-audio-action-sound command="start" track-id="sfx-correct"></n-audio-action-sound>
    <button type="button">Correct Answer</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-audio-action-sound command="start" track-id="sfx-incorrect"></n-audio-action-sound>
    <button type="button">Try Again</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-audio-action-sound command="start" track-id="sfx-hint"></n-audio-action-sound>
    <button type="button">One-Time Hint</button>
  </n-action-activator>
</div>
```


### Route-narration

Scope voice-over narration to a specific `<n-view>` or `<n-view-prompt>` route using `mode="play"` and `discard="route"`. The narration plays automatically on first visit during the session and stops immediately if the user navigates away.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>
<n-audio></n-audio>

<n-views>
  <n-view path="/tour/welcome" page-title="Welcome">
    <!-- Auto-plays once per session and unloads when navigating away -->
    <n-audio-action-sound-load
      track-id="tour-welcome-vo"
      src="/audio/tour-welcome.mp3"
      mode="play"
      discard="route">
    </n-audio-action-sound-load>

    <h1>Welcome to the Guided Tour</h1>
    <n-view-link path="/tour/features">Next: Features</n-view-link>
  </n-view>

  <n-view path="/tour/features" page-title="Features">
    <n-audio-action-sound-load
      track-id="tour-features-vo"
      src="/audio/tour-features.mp3"
      mode="play"
      discard="route">
    </n-audio-action-sound-load>

    <h1>Key Features</h1>
  </n-view>
</n-views>
```



## Properties

| Property               | Attribute    | Description                                                                                                                  | Type                          | Default     |
| ---------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------- | ----------------------------- | ----------- |
| `deferLoad`            | `defer-load` | When `true`, defers sending the load action on render. Change to `false` or call `sendAction()` to load the track.           | `boolean`                     | `false`     |
| `discard`              | `discard`    | The discard strategy the audio player should use for this track when routes change (`route`, `next`, or `none`).             | `"next" \| "none" \| "route"` | `'route'`   |
| `mode`                 | `mode`       | The loading strategy that determines what the audio player should do after retrieving the file (`load`, `play`, or `queue`). | `"load" \| "play" \| "queue"` | `'load'`    |
| `src` _(required)_     | `src`        | The URL or path to the sound audio file.                                                                                     | `string`                      | `undefined` |
| `trackId` _(required)_ | `track-id`   | The unique identifier for this sound track.                                                                                  | `string`                      | `undefined` |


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
| `data` | `Record<string, any> \| undefined` | Optional key-value data merged into the action payload before sending. |

#### Returns

Type: `Promise<void>`




----------------------------------------------

NENT v0.10.11 - Copyright 2022 [all rights reserved]
