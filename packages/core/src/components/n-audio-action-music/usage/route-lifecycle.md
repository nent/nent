Use `activate="on-enter"` and `activate="on-exit"` inside `<n-view>` routes to start a preloaded background track when a user enters a section and pause or stop it cleanly when they leave.

```html
<n-audio></n-audio>

<n-views>
  <n-view path="/gallery" page-title="Gallery">
    <n-audio-action-music-load
      track-id="gallery-ambient"
      src="/audio/gallery-ambient.mp3"
      mode="load"
      discard="route"
      loop>
    </n-audio-action-music-load>

    <!-- Start the track automatically when entering /gallery -->
    <n-action-activator activate="on-enter">
      <n-audio-action-music
        command="start"
        track-id="gallery-ambient">
      </n-audio-action-music>
    </n-action-activator>

    <!-- Stop all active audio when navigating away from /gallery -->
    <n-action-activator activate="on-exit">
      <n-action topic="audio" command="stop"></n-action>
    </n-action-activator>

    <h1>Interactive Gallery</h1>
    <n-view-link path="/checkout">Continue to Checkout</n-view-link>
  </n-view>

  <n-view path="/checkout" page-title="Checkout">
    <h1>Checkout</h1>
  </n-view>
</n-views>
```
