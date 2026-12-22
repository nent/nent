# N-AUDIO-ACTION-SOUND-LOAD

The [`n-audio-action-sound-load`](/components/n-audio-action-sound-load) element represents audio files and play behaviors. They are all sent to the global-audio player to pre-load or play when the route is active. The player manages them according to their settings.

> ℹ️ Note: See the [audio](/audio) systems documentation for more information.

## Usage

```html
<n-view-prompt>
  <n-audio-action-sound-load 
    mode='queue|play|load' 
    track-id='<unique-id>' 
    src='<url>' 
    discard='route|next|none' 
    track>
  </n-audio-action-sound-load>
</n-view-prompt>
```

### Simple

```html
<n-view-prompt>
  <n-audio-action-sound-load 
    track-id='<unique-id>' 
    src='<url>'>
  </n-audio-action-sound-load>
</n-view-prompt>
```

## Timed

For timed audio, the audio is sent upfront for pre-loading. Then at the given time, a separate [`n-audio-action-sound`](/components/n-audio-action-sound) event is dispatched to play it at a given time. This way, the audio is likely to play on time without any buffering.

The following demonstrates how to load a track, and wait 10 seconds until it plays. It's important to remember this time can be paused by the user, so it could be any amount of time if a video is playing.

```html
<n-view-prompt>
  <n-audio-action-sound-load 
    track-id='audio1' 
    src='<url>'>
  </n-audio-action-sound-load>
  <n-action-activator 
    activate='AtTime' 
    time='10'>
    <n-audio-action-sound 
      command='start' 
      track-id='audio1'>
    </n-audio-action-sound>
  </n-action-activator>
</n-view-prompt>
```

### Mode

* **queue**: (default) plays after the previous audio is complete or when it's requested.
* **play**: stop any playing audio and play now, buffering be-damned.
* **wait**: wait for action before playing, any currently playing audio continues.

#### Discard

* **video**: when any video plays (default for sound)
* **state**: state changes
* **event**: wait for a stop event (or any other activation)
* **none**: loop until stopped or updated by new state (default for music)

#### Track

If audio has replay set to true, re-entry to the originating state will re-activate the audio if the previous audio has been deactivated. The default is false.

<!-- Auto Generated Below -->


## Overview

This element declares sound effect or voice-over audio to load for a page or `<n-view>` / `<n-view-prompt>` route.
`<n-audio-action-sound-load>` instructs the `<n-audio>` player to load or play sound files
while defining playback and discard behaviors.

The audio player preloads or plays the track when rendered or activated,
managing its lifecycle according to the configured settings.

## Usage

### Basic

Use `<n-audio-action-sound-load>` to preload sound effects (`mode="load"`) or automatically play a voice-over track (`mode="play"`) when a view or page renders.

```html
<n-audio></n-audio>

<!-- Play a voice-over track automatically and discard it on route change -->
<n-audio-action-sound-load
  track-id="intro-narration"
  src="/audio/intro-voiceover.mp3"
  mode="play"
  discard="route">
</n-audio-action-sound-load>

<!-- Preload a UI sound effect so it plays instantly on click -->
<n-audio-action-sound-load
  track-id="button-click"
  src="/audio/click.mp3"
  mode="load"
  discard="none">
</n-audio-action-sound-load>

<n-action-activator target-event="click">
  <n-audio-action-sound command="start" track-id="button-click"></n-audio-action-sound>
  <button type="button">Confirm</button>
</n-action-activator>
```



## Properties

| Property               | Attribute    | Description                                                                                                                  | Type                          | Default     |
| ---------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------- | ----------------------------- | ----------- |
| `deferLoad`            | `defer-load` | When `true`, defers sending the load action on render. Change to `false` or call `sendAction()` to load the track.           | `boolean`                     | `false`     |
| `discard`              | `discard`    | The discard strategy the audio player should use for this track when routes change (`route`, `next`, or `none`).             | `"next"`, `"none"`, `"route"` | `'route'`   |
| `mode`                 | `mode`       | The loading strategy that determines what the audio player should do after retrieving the file (`load`, `play`, or `queue`). | `"load"`, `"play"`, `"queue"` | `'load'`    |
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
| `data` | `Record<string, any>`, `undefined` | Optional key-value data merged into the action payload before sending. |

#### Returns

Type: `Promise<void>`




----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
