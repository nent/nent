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
