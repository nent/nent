# N-AUDIO-ACTION-MUSIC

The `<n-audio-action-music>` element is a specialized action for controlling background music managed by [`<n-audio>`](/components/n-audio). Place it inside an [`<n-action-activator>`](/components/n-action-activator) to start preloaded tracks, pause or resume playback, toggle mute, adjust volume, or seek to a timestamp in response to user interactions, route transitions, or presentation timers.

## Key Concepts

- **Preload First**: Before running `command="start"` or `command="seek"`, load the music track with [`<n-audio-action-music-load>`](/components/n-audio-action-music-load) using a matching `track-id`. If the track is not in the music loader, `start` is ignored.
- **Supported Commands**:
  - `start` — Immediately plays the preloaded music track identified by `track-id` (fading in over 500ms).
  - `pause` / `resume` — Pauses or resumes active audio playback.
  - `mute` — Sets muted state according to `value` (`"true"` or `"false"`).
  - `volume` — Sets the global Howler.js playback volume via `value` (`0` to `1`).
  - `seek` — Jumps the active music track matching `track-id` to the timestamp in seconds given by `value`.
- **Stopping Playback Completely**: To stop all active music and sound tracks (rather than pausing), dispatch `<n-action topic="audio" command="stop"></n-action>` inside an `<n-action-activator>`.
- **Deferred Readiness**: If `<n-audio>` has not finished loading Howler.js when `sendAction()` fires, `<n-audio-action-music>` automatically waits until `<n-audio>` is ready before emitting the command.
- **Conditional Execution**: Add `when` with a [`<n-data>`](/components/n-data) predicate expression so the action only fires when the condition evaluates to `true`.

## Related

- [Audio Guide](/audio) · [Actions Guide](/actions) · [Routing Guide](/routing) · [Data Guide](/data)
- [`<n-audio>`](/components/n-audio) · [`<n-audio-action-music-load>`](/components/n-audio-action-music-load) · [`<n-action-activator>`](/components/n-action-activator) · [`<n-action>`](/components/n-action)

<!-- Auto Generated Below -->


## Overview

This element represents a specialized audio action for controlling background
music tracks. Place it inside an `<n-action-activator>` element.

## Usage

### Basic

Wrap `<n-audio-action-music>` inside `<n-action-activator target-event="click">` to build declarative transport controls (play, pause, resume, mute, and unmute) for a preloaded music track.

```html
<n-audio></n-audio>

<n-audio-action-music-load
  track-id="theme"
  src="/audio/theme.mp3"
  mode="load"
  discard="none"
  loop>
</n-audio-action-music-load>

<div role="group" aria-label="Music controls">
  <n-action-activator target-event="click">
    <n-audio-action-music command="start" track-id="theme"></n-audio-action-music>
    <button type="button">Play</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-audio-action-music command="pause"></n-audio-action-music>
    <button type="button">Pause</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-audio-action-music command="resume"></n-audio-action-music>
    <button type="button">Resume</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-audio-action-music command="mute" value="true"></n-audio-action-music>
    <button type="button">Mute</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-audio-action-music command="mute" value="false"></n-audio-action-music>
    <button type="button">Unmute</button>
  </n-action-activator>
</div>
```


### Conditional Playback

Pair the `when` attribute with `<n-data>` tokens to gate music playback behind user preferences, feature flags, or app state without writing JavaScript.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>
<n-audio></n-audio>

<n-audio-action-music-load
  track-id="focus-beats"
  src="/audio/focus-beats.mp3"
  mode="load"
  discard="none"
  loop>
</n-audio-action-music-load>

<!-- Save a music preference in persistent storage -->
<n-action-activator target-event="click">
  <n-action
    topic="storage"
    command="set-data"
    data-music="on">
  </n-action>
  <button type="button">Enable Focus Music</button>
</n-action-activator>

<!-- Only start playback when the user has opted in -->
<n-action-activator target-event="click">
  <n-audio-action-music
    command="start"
    track-id="focus-beats"
    when="{{storage:music}} == 'on'">
  </n-audio-action-music>
  <button type="button">Start Study Session</button>
</n-action-activator>
```


### Route Lifecycle

Use `activate="on-enter"` and `activate="on-exit"` inside `<n-view>` routes to start a preloaded background track when a user enters a section and pause or stop it cleanly when they leave.

```html
<n-audio></n-audio>

<n-views>
  <n-view path="/gallery" page-title="Gallery">
    <n-audio-action-music-load
      track-id="gallery-ambient"
      src="/audio/gallery-ambient.mp3"
      mode="load"
      discard="route"
      loop>
    </n-audio-action-music-load>

    <!-- Start the track automatically when entering /gallery -->
    <n-action-activator activate="on-enter">
      <n-audio-action-music
        command="start"
        track-id="gallery-ambient">
      </n-audio-action-music>
    </n-action-activator>

    <!-- Stop all active audio when navigating away from /gallery -->
    <n-action-activator activate="on-exit">
      <n-action topic="audio" command="stop"></n-action>
    </n-action-activator>

    <h1>Interactive Gallery</h1>
    <n-view-link path="/checkout">Continue to Checkout</n-view-link>
  </n-view>

  <n-view path="/checkout" page-title="Checkout">
    <h1>Checkout</h1>
  </n-view>
</n-views>
```


### Volume and Seek

Use `command="volume"` with values from `0` to `1` to offer volume presets (such as ducking background music during dialogue), and `command="seek"` with a `track-id` and timestamp in seconds to jump within the active track.

```html
<n-audio></n-audio>

<n-audio-action-music-load
  track-id="score"
  src="/audio/full-score.mp3"
  mode="play"
  discard="none"
  loop>
</n-audio-action-music-load>

<!-- Volume presets (0 = silent, 1 = full volume) -->
<div role="group" aria-label="Volume presets">
  <n-action-activator target-event="click">
    <n-audio-action-music command="volume" value="0.2"></n-audio-action-music>
    <button type="button">Quiet (20%)</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-audio-action-music command="volume" value="0.6"></n-audio-action-music>
    <button type="button">Medium (60%)</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-audio-action-music command="volume" value="1"></n-audio-action-music>
    <button type="button">Full (100%)</button>
  </n-action-activator>
</div>

<!-- Seek to named chapters in the active track (seconds) -->
<div role="group" aria-label="Chapters">
  <n-action-activator target-event="click">
    <n-audio-action-music command="seek" track-id="score" value="0"></n-audio-action-music>
    <button type="button">Intro (0:00)</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-audio-action-music command="seek" track-id="score" value="45"></n-audio-action-music>
    <button type="button">Chorus (0:45)</button>
  </n-action-activator>
</div>
```



## Properties

| Property               | Attribute  | Description                                                                                                                              | Type                                                                       | Default     |
| ---------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ----------- |
| `command` _(required)_ | `command`  | The music command to execute (`start`, `stop`, `pause`, `resume`, `mute`, `volume`, or `seek`).                                          | `"mute"`, `"pause"`, `"resume"`, `"seek"`, `"start"`, `"stop"`, `"volume"` | `undefined` |
| `topic`                | `topic`    | Readonly action topic (`audio`).                                                                                                         | `"audio"`                                                                  | `'audio'`   |
| `trackId`              | `track-id` | The identifier of the music track to target (used with `start` and `seek`).                                                              | `string`, `undefined`                                                      | `undefined` |
| `value`                | `value`    | The value payload for the command (for example, `true`/`false` for `mute`, a level from `0` to `1` for `volume`, or seconds for `seek`). | `boolean`, `number`, `string`, `undefined`                                 | `undefined` |
| `when`                 | `when`     | A predicate expression to evaluate prior to sending the action.                                                                          | `string`, `undefined`                                                      | `undefined` |


## Methods

### `getAction() => Promise<EventAction<any> | null>`

Get the underlying action event instance. Used by `<n-action-activator>`.

#### Returns

Type: `Promise<EventAction<any> | null>`



### `sendAction(data?: Record<string, any>) => Promise<void>`

Send this action to the action messaging system.

#### Parameters

| Name   | Type                               | Description                                                            |
| ------ | ---------------------------------- | ---------------------------------------------------------------------- |
| `data` | `Record<string, any>`, `undefined` | Optional key-value data merged into the action payload before sending. |

#### Returns

Type: `Promise<void>`




----------------------------------------------

NENT v1.0.0 - Copyright 2022 [all rights reserved]
