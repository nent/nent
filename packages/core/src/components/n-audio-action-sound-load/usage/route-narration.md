Scope voice-over narration to a specific `<n-view>` or `<n-view-prompt>` route using `mode="play"` and `discard="route"`. The narration plays automatically on first visit during the session and stops immediately if the user navigates away.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>
<n-audio></n-audio>

<n-views>
  <n-view path="/tour/welcome" page-title="Welcome">
    <!-- Auto-plays once per session and unloads when navigating away -->
    <n-audio-action-sound-load
      track-id="tour-welcome-vo"
      src="/audio/tour-welcome.mp3"
      mode="play"
      discard="route">
    </n-audio-action-sound-load>

    <h1>Welcome to the Guided Tour</h1>
    <n-view-link path="/tour/features">Next: Features</n-view-link>
  </n-view>

  <n-view path="/tour/features" page-title="Features">
    <n-audio-action-sound-load
      track-id="tour-features-vo"
      src="/audio/tour-features.mp3"
      mode="play"
      discard="route">
    </n-audio-action-sound-load>

    <h1>Key Features</h1>
  </n-view>
</n-views>
```
