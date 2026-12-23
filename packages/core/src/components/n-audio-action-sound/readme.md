# N-AUDIO-ACTION-SOUND

The `<n-audio-action-sound>` element is a specialized action for triggering and controlling sound effects and voice-over narration managed by [`<n-audio>`](/components/n-audio). Place it inside an [`<n-action-activator>`](/components/n-action-activator) to play sound clips on button clicks, view entry, or presentation timestamps.

Because `<n-audio>` maintains separate music and sound channels, sound effects and voice-overs triggered by `<n-audio-action-sound>` play cleanly over active background music without interrupting it.

## Key Concepts

- **Preload First**: Preload each sound effect or voice-over with [`<n-audio-action-sound-load>`](/components/n-audio-action-sound-load) using a matching `track-id` before running `command="start"` or `command="seek"`.
- **Reusable vs. One-Shot Sounds**: When a sound clip finishes playing, `<n-audio>` destroys it unless it was loaded with `discard="none"`. Set `discard="none"` on `<n-audio-action-sound-load>` for UI sound effects or clips that users can trigger repeatedly.
- **Supported Commands**:
  - `start` — Plays the preloaded sound track matching `track-id` (stopping any currently active clip on the sound channel).
  - `pause` / `resume` — Pauses or resumes active audio playback.
  - `mute` — Sets global mute state via `value` (`"true"` or `"false"`).
  - `volume` — Sets global Howler.js volume via `value` (`0` to `1`).
  - `seek` — Seeks the active sound clip matching `track-id` to `value` seconds.
- **Stopping Playback Completely**: Dispatch `<n-action topic="audio" command="stop"></n-action>` to stop all active sound and music playback immediately.
- **Conditional Execution**: Provide a `when` predicate expression using [`<n-data>`](/components/n-data) tokens to fire the sound only when a condition holds.

## Related

- [Audio Guide](/audio) · [Actions Guide](/actions) · [Presentations Guide](/presentations) · [Routing Guide](/routing)
- [`<n-audio>`](/components/n-audio) · [`<n-audio-action-sound-load>`](/components/n-audio-action-sound-load) · [`<n-action-activator>`](/components/n-action-activator) · [`<n-presentation>`](/components/n-presentation)

<!-- Auto Generated Below -->


## Overview

This element represents a specialized audio action for controlling sound effects
and voice-over tracks. Place it inside an `<n-action-activator>` element.

## Usage

### Basic

Trigger UI sound effects on element clicks by placing `<n-audio-action-sound>` inside `<n-action-activator activate="on-element-event">`. Use `discard="none"` on `<n-audio-action-sound-load>` so the clip remains loaded for repeated clicks.

```html
<n-audio></n-audio>

<n-audio-action-sound-load
  track-id="ui-click"
  src="/audio/click.mp3"
  mode="load"
  discard="none">
</n-audio-action-sound-load>

<n-action-activator activate="on-element-event" target-event="click">
  <n-audio-action-sound command="start" track-id="ui-click"></n-audio-action-sound>
  <button type="button">Confirm Action</button>
</n-action-activator>
```


### Replay and Seek

Provide replay, pause, resume, seek, and stop controls for longer voice-over clips. Keep `discard="none"` on the loader when users should be able to replay the clip after it finishes.

```html
<n-audio></n-audio>

<n-audio-action-sound-load
  track-id="tour-guide"
  src="/audio/tour-guide.mp3"
  mode="load"
  discard="none">
</n-audio-action-sound-load>

<div role="group" aria-label="Narration controls">
  <n-action-activator target-event="click">
    <n-audio-action-sound command="start" track-id="tour-guide"></n-audio-action-sound>
    <button type="button">Play / Replay</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-audio-action-sound command="pause"></n-audio-action-sound>
    <button type="button">Pause</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-audio-action-sound command="resume"></n-audio-action-sound>
    <button type="button">Resume</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-audio-action-sound command="seek" track-id="tour-guide" value="0"></n-audio-action-sound>
    <button type="button">Restart from 0:00</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-action topic="audio" command="stop"></n-action>
    <button type="button">Stop All Audio</button>
  </n-action-activator>
</div>
```


### Timed Presentation Cues

Preload sound cues upfront with `<n-audio-action-sound-load mode="load">` and fire them at exact timestamps inside `<n-presentation>` using `<n-action-activator activate="at-time" time="...">` so audio plays without buffering delay.

```html
<n-audio></n-audio>

<n-presentation>
  <n-presentation-timer duration="30"></n-presentation-timer>

  <!-- Preload narration cues for the presentation -->
  <n-audio-action-sound-load
    track-id="cue-intro"
    src="/audio/cue-intro.mp3"
    mode="load"
    discard="route">
  </n-audio-action-sound-load>

  <n-audio-action-sound-load
    track-id="cue-highlight"
    src="/audio/cue-highlight.mp3"
    mode="load"
    discard="route">
  </n-audio-action-sound-load>

  <!-- Play the intro narration at 2 seconds -->
  <n-action-activator activate="at-time" time="2">
    <n-audio-action-sound command="start" track-id="cue-intro"></n-audio-action-sound>
  </n-action-activator>

  <!-- Play the highlight chime at 15 seconds -->
  <n-action-activator activate="at-time" time="15">
    <n-audio-action-sound command="start" track-id="cue-highlight"></n-audio-action-sound>
  </n-action-activator>

  <section>
    <h2>Product Walkthrough</h2>
    <p>Timed audio cues play automatically in sync with the presentation timer.</p>
  </section>
</n-presentation>
```


### View Enter Narration

Play a welcome chime or voice-over narration automatically when entering a route using `<n-action-activator activate="on-enter">` inside `<n-view>` or `<n-view-prompt>`. Add `when` to respect user preferences stored in `<n-data>`.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>
<n-audio></n-audio>

<n-views>
  <n-view path="/onboarding/step-1" page-title="Welcome">
    <n-audio-action-sound-load
      track-id="step-1-voiceover"
      src="/audio/step-1-narration.mp3"
      mode="load"
      discard="route">
    </n-audio-action-sound-load>

    <!-- Play voice-over on route entry unless narration is disabled -->
    <n-action-activator activate="on-enter">
      <n-audio-action-sound
        command="start"
        track-id="step-1-voiceover"
        when="{{storage:narration}} != 'off'">
      </n-audio-action-sound>
    </n-action-activator>

    <h1>Step 1: Getting Started</h1>
    <n-view-link path="/onboarding/step-2">Next Step</n-view-link>
  </n-view>

  <n-view path="/onboarding/step-2" page-title="Next Step">
    <h1>Step 2: Configure Audio</h1>
  </n-view>
</n-views>
```



## Properties

| Property               | Attribute  | Description                                                                                                                              | Type                                                             | Default     |
| ---------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | ----------- |
| `command` _(required)_ | `command`  | The sound command to execute (`start`, `pause`, `resume`, `mute`, `volume`, or `seek`).                                                  | `"mute"`, `"pause"`, `"resume"`, `"seek"`, `"start"`, `"volume"` | `undefined` |
| `topic`                | `topic`    | Readonly action topic (`audio`).                                                                                                         | `"audio"`                                                        | `'audio'`   |
| `trackId`              | `track-id` | The identifier of the sound track to target (used with `start` and `seek`).                                                              | `string`, `undefined`                                            | `undefined` |
| `value`                | `value`    | The value payload for the command (for example, `true`/`false` for `mute`, a level from `0` to `1` for `volume`, or seconds for `seek`). | `boolean`, `number`, `string`, `undefined`                       | `undefined` |
| `when`                 | `when`     | A predicate expression to evaluate prior to sending the action.                                                                          | `string`, `undefined`                                            | `undefined` |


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

NENT v0.10.11 - Copyright 2022 [all rights reserved]
