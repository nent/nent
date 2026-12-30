# N-AUDIO: Actions

The Audio Action Listener listens for action commands to control audio during presentations.

## Topic: `audio`

Audio has its own action elements, which set the topic and the audio type for you:

- [`n-audio-action-music`](/components/n-audio-action-music) and [`n-audio-action-sound`](/components/n-audio-action-sound) control audio that is loaded.
- [`n-audio-action-music-load`](/components/n-audio-action-music-load) and [`n-audio-action-sound-load`](/components/n-audio-action-sound-load) load audio.

```html
<n-action-activator activate="...">
  <n-audio-action-music
    command="<command>"
    track-id="music"
  ></n-audio-action-music>
</n-action-activator>
```

## Commands

### `start`

This command immediately plays the pre-loaded track with the given **track-id**. If the track isn't loaded, this command is ignored.

```html
<n-action-activator activate="...">
  <n-audio-action-music
    command="start"
    track-id="music"
  ></n-audio-action-music>
</n-action-activator>
```

### `pause`

This command pauses audio if something is playing.

```html
<n-action-activator activate="...">
  <n-audio-action-music
    command="pause"
  ></n-audio-action-music>
</n-action-activator>
```

### `resume`

This command resumes audio if it was paused.

```html
<n-action-activator activate="...">
  <n-audio-action-music
    command="resume"
  ></n-audio-action-music>
</n-action-activator>
```

### `stop`

This command stops all music and sound.

```html
<n-action-activator activate="...">
  <n-action
    topic="audio"
    command="stop"
  ></n-action>
</n-action-activator>
```

### `mute`

This command mutes the player if the **value** is true, and un-mutes it if it is false. Without a value, it toggles.

```html
<n-action-activator activate="...">
  <n-action
    topic="audio"
    command="mute"
  ></n-action>
</n-action-activator>
```

### `volume`

This command sets the audio player volume, at a level from 0 to 1.

```html
<n-action-activator activate="...">
  <n-audio-action-music
    command="volume"
    value="0.5"
  ></n-audio-action-music>
</n-action-activator>
```

### `seek`

This command sets the audio track to the given time in seconds, but only if the **track-id** matches that of the active track. Otherwise, it is ignored. If the current track is paused, it will remain paused, at the requested time. Otherwise, the track is changed audibly.

```html
<n-action-activator activate="...">
  <n-audio-action-music
    command="seek"
    track-id="music"
    value="10"
  ></n-audio-action-music>
</n-action-activator>
```

## Loading Commands

The load elements send these commands for you, based on their **mode**.

```html
<n-audio-action-music-load
  track-id="music"
  src="/assets/music.mp3"
  mode="load"
  discard="route"
></n-audio-action-music-load>
```

### `play`

This command plays the audio clip immediately. If a track is currently playing (on the respective player), it is stopped and discarded.

**Data**:

```json
{
  "trackId": "<id>",
  "type": "music",
  "src": "<file>",
  "mode": "play",
  "discard": "<discard-strategy>",
  "loop": false
}
```

### `queue`

This command plays the music as soon as the player becomes available, after anything that is currently playing. It only applies to music.

**Data**:

```json
{
  "trackId": "<id>",
  "type": "music",
  "src": "<file>",
  "mode": "queue",
  "discard": "<discard-strategy>",
  "loop": false
}
```

### `load`

This command pre-loads the file, but does not play it until the **start** command is sent. This is helpful for large audio tracks that need to be ready to go at exactly the right time.

**Data**:

```json
{
  "trackId": "<id>",
  "type": "music",
  "src": "<file>",
  "mode": "load",
  "discard": "<discard-strategy>",
  "loop": false
}
```
