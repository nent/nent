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
