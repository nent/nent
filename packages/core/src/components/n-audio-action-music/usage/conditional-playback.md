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
