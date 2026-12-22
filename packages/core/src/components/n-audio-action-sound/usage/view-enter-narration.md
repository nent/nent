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
