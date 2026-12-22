Point `data-provider` to `"session"` (backed by `<n-data-session>`) when you want a user's mute or audio-enable choice to persist only for the current browser tab instead of permanently in `localStorage`.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>
<n-audio></n-audio>

<label for="session-audio-muted">
  <n-audio-switch
    input-id="session-audio-muted"
    setting="muted"
    data-provider="session">
  </n-audio-switch>
  Mute for this session
</label>
```
