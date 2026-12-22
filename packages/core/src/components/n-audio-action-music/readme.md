# N-AUDIO-ACTION-MUSIC

This element represents an action to be fired. This specialized action encapsulates the required parameters needed for audio-based actions, for music.

> ℹ️ Note: See the [audio](/audio) systems documentation for more information.

<!-- Auto Generated Below -->


## Overview

This element represents a specialized audio action for controlling background
music tracks. Place it inside an `<n-action-activator>` element.

## Usage

### Basic

Place `<n-audio-action-music>` inside an `<n-action-activator>` to control background music managed by `<n-audio>`. Supported commands are `start`, `pause`, `resume`, `mute`, `volume`, and `seek`.

```html
<n-audio></n-audio>
<n-audio-action-music-load
  track-id="theme"
  src="/audio/theme.mp3"
  mode="load"
  loop>
</n-audio-action-music-load>

<n-action-activator target-event="click">
  <n-audio-action-music command="start" track-id="theme"></n-audio-action-music>
  <button type="button">Play Music</button>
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
  <n-audio-action-music command="volume" value="0.5"></n-audio-action-music>
  <button type="button">50% Volume</button>
</n-action-activator>

<n-action-activator target-event="click">
  <n-audio-action-music command="seek" track-id="theme" value="30"></n-audio-action-music>
  <button type="button">Skip to 0:30</button>
</n-action-activator>
```

> ℹ️ Note: To stop all active audio tracks completely, use `<n-action topic="audio" command="stop"></n-action>` inside an `<n-action-activator>`.



## Properties

| Property               | Attribute  | Description                                                                                                                              | Type                                                             | Default     |
| ---------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | ----------- |
| `command` _(required)_ | `command`  | The music command to execute (`start`, `pause`, `resume`, `mute`, `volume`, or `seek`).                                                  | `"mute"`, `"pause"`, `"resume"`, `"seek"`, `"start"`, `"volume"` | `undefined` |
| `topic`                | `topic`    | Readonly action topic (`audio`).                                                                                                         | `"audio"`                                                        | `'audio'`   |
| `trackId`              | `track-id` | The identifier of the music track to target (used with `start` and `seek`).                                                              | `string`, `undefined`                                            | `undefined` |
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

NENT v0.10.8 - Copyright 2022 [all rights reserved]
