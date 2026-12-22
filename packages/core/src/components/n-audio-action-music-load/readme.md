# N-AUDIO-ACTION-MUSIC-LOAD

This component declares audio playback. The [`n-audio-action-music-load`](/components/n-audio-action-music-load) element represents audio files and play behaviors. They are sent to the audio player to pre-load or play when the route is active. The player manages them according to their settings.

> ℹ️ Note: See the [audio](/audio) systems documentation for more information.

## Usage

```html
<n-view-prompt>
  <n-audio-action-music-load
    mode='play|load'
    track-id='<unique-id>'
    src='<url>'
    discard='route|video|next|none'
    loop
    track
  ></n-audio-action-music-load>
</n-view-prompt>
```

### Simple

```html
<n-view-prompt>
  <n-audio-action-music-load 
    track-id='<unique-id>' 
    src='<url>'>
  </n-audio-action-music-load>
</n-view-prompt>
```

```html
<n-view-prompt>
  <n-audio-action-music-load
    mode='queue' 
    id='<unique-id>' 
    src='<url>' 
    discard='none' 
    loop>
  </n-audio-action-music-load>
</n-view-prompt>
```

#### Mode

- **queue**: (default) plays after the previous audio is complete or when it's requested.
- **play**: stop any playing audio and play now, buffering be-damned.
- **wait**: wait for action before playing, any currently playing audio continues.

#### Discard

- **video**: when any video plays (default for sound)
- **state**: state changes
- **event**: wait for a stop event (or any other activation)
- **none**: loop until stopped or updated by new state (default for music)

#### Track

If audio has replay set to true, re-entry to the originating state will re-activate the audio if the previous audio has been deactivated. The default is false.

<!-- Auto Generated Below -->


## Overview

This element declares background music audio to load for a page or `<n-view>` / `<n-view-prompt>` route.
`<n-audio-action-music-load>` instructs the `<n-audio>` player to load, queue, or play music files
while defining playback and discard behaviors.

The audio player preloads or plays the track when rendered or activated,
managing its lifecycle according to the configured settings.

## Usage

### Basic

Use `<n-audio-action-music-load>` to load, queue, or immediately play a background music track in `<n-audio>`. Use `mode` to control whether the track plays immediately (`play`), queues behind the current track (`queue`), or preloads silently (`load`), and `discard` to control when it is unloaded across route changes.

```html
<n-audio></n-audio>

<!-- Play looping background music and keep it across route changes -->
<n-audio-action-music-load
  track-id="ambient-bg"
  src="/audio/ambient-loop.mp3"
  mode="play"
  discard="none"
  loop>
</n-audio-action-music-load>

<!-- Preload a second track to trigger later with <n-audio-action-music> -->
<n-audio-action-music-load
  track-id="boss-theme"
  src="/audio/boss-theme.mp3"
  mode="load"
  discard="route"
  loop>
</n-audio-action-music-load>

<!-- Adjust playback volume after loading -->
<n-action-activator activate="on-render" once>
  <n-audio-action-music command="volume" value="0.6"></n-audio-action-music>
</n-action-activator>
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

NENT v0.10.8 - Copyright 2022 [all rights reserved]
