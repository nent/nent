Style `<n-audio-switch setting="muted">` as a custom speaker icon button by visually hiding the native checkbox with `input-class` and pairing `input-id` with a `<label>` that swaps icons based on `:checked` state.

```html
<style>
  .mute-toggle {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.4rem 0.75rem;
    border: 1px solid #d1d5db;
    border-radius: 9999px;
    cursor: pointer;
    user-select: none;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }

  .mute-toggle .icon-muted { display: none; }
  .mute-toggle:has(input:checked) .icon-unmuted { display: none; }
  .mute-toggle:has(input:checked) .icon-muted { display: inline; }
  .mute-toggle:has(input:focus-visible) { outline: 2px solid #2563eb; outline-offset: 2px; }
</style>

<n-data>
  <n-data-storage></n-data-storage>
</n-data>
<n-audio></n-audio>

<label class="mute-toggle" for="speaker-mute" aria-label="Toggle audio mute">
  <n-audio-switch
    input-id="speaker-mute"
    input-class="sr-only"
    setting="muted">
  </n-audio-switch>
  <span class="icon-unmuted" aria-hidden="true">🔊 Sound On</span>
  <span class="icon-muted" aria-hidden="true">🔇 Muted</span>
</label>
```
