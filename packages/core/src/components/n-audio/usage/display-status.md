Add `display` during development or in admin dashboards to inspect active, queued, and loaded track counts (`M`, `MQ`, `ML`, `S`, `SL`) and see whether audio is ready, playing, or disabled. Combine with `debug` for verbose console logging and customize the widget appearance using CSS custom properties.

```html
<style>
  n-audio.audio-hud {
    position: fixed;
    right: 1rem;
    bottom: 1rem;
    --width: 240px;
    --background-color: #111827;
    --color: #f9fafb;
    --border: 1px solid #374151;
  }
</style>

<n-audio class="audio-hud" display debug></n-audio>
```
