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
