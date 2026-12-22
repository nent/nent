Place `<n-audio-switch>` in a persistent site header or toolbar alongside volume presets so visitors can mute or disable audio from any route while their preference stays synced across the app.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>
<n-audio></n-audio>

<header class="app-toolbar">
  <nav aria-label="Main">
    <n-view-link path="/">Home</n-view-link>
    <n-view-link path="/story">Story</n-view-link>
  </nav>

  <div class="audio-controls" role="group" aria-label="Audio toolbar">
    <label for="toolbar-mute">
      <n-audio-switch
        input-id="toolbar-mute"
        setting="muted">
      </n-audio-switch>
      Mute
    </label>

    <n-action-activator target-event="click">
      <n-audio-action-music command="volume" value="0.3"></n-audio-action-music>
      <button type="button">Low</button>
    </n-action-activator>

    <n-action-activator target-event="click">
      <n-audio-action-music command="volume" value="1"></n-audio-action-music>
      <button type="button">High</button>
    </n-action-activator>
  </div>
</header>
```
