Control whether background music persists across navigation or stops when leaving a route using `discard`. Use `discard="none"` for a continuous soundtrack across views and `discard="route"` for music scoped to a single view.

```html
<n-audio></n-audio>

<!-- Global soundtrack that keeps playing across route changes -->
<n-audio-action-music-load
  track-id="world-theme"
  src="/audio/world-theme.mp3"
  mode="play"
  discard="none"
  loop>
</n-audio-action-music-load>

<n-views>
  <n-view path="/" exact page-title="Lobby">
    <h1>Lobby</h1>
    <p>World theme continues playing while browsing standard views.</p>
    <n-view-link path="/boss-room">Enter Boss Room</n-view-link>
  </n-view>

  <n-view path="/boss-room" page-title="Boss Room">
    <!-- Immediately replace the soundtrack and discard when leaving /boss-room -->
    <n-audio-action-music-load
      track-id="boss-theme"
      src="/audio/boss-theme.mp3"
      mode="play"
      discard="route"
      loop>
    </n-audio-action-music-load>

    <h1>Boss Room</h1>
    <n-view-link path="/">Return to Lobby</n-view-link>
  </n-view>
</n-views>
```
