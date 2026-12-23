# N-AUDIO-SWITCH

The `<n-audio-switch>` element renders a native `<input type="checkbox">` bound directly to global audio state so users can enable/disable or mute/unmute audio across [`<n-audio>`](/components/n-audio) and video components. When paired with [`<n-data>`](/components/n-data), it automatically restores and persists the user's preference.

Because `<n-audio-switch>` renders in light DOM (`shadow: false`), its `<input type="checkbox">` integrates seamlessly with external `<label for="...">` elements, CSS frameworks, and custom icon or toggle-switch styling.

## Key Concepts

- **Two Control Modes (`setting`)**:
  - `enabled` *(default)* — Toggles global audio availability (`audio-enabled`). Disabling audio unsubscribes `<n-audio>` and stops active tracks until re-enabled.
  - `muted` — Toggles global mute state (`audio-muted`) without tearing down loaded tracks or queues.
- **Automatic Persistence (`data-provider`)**: Defaults to `'storage'` (`localStorage` via [`<n-data-storage>`](/components/n-data-storage)), storing keys as `audio-enabled` or `audio-muted`. Set `data-provider="session"` (with [`<n-data-session>`](/components/n-data-session)) to scope the preference to the current browser tab.
- **Synchronized State**: Multiple `<n-audio-switch>` elements targeting the same `setting` stay automatically synchronized via the shared audio store—toggling one updates all others immediately.
- **Accessible Styling (`input-id` and `input-class`)**: Pass `input-id` to associate a `<label for="...">` (required for accessible custom icon buttons) and `input-class` to apply utility or visually-hidden classes directly to the checkbox `<input>`.

## Related

- [Audio Guide](/audio) · [Data Guide](/data)
- [`<n-audio>`](/components/n-audio) · [`<n-data>`](/components/n-data) · [`<n-data-storage>`](/components/n-data-storage) · [`<n-data-session>`](/components/n-data-session)

<!-- Auto Generated Below -->


## Overview

This element renders a checkbox to enable/disable or mute/unmute global audio
for background sounds and video, persisting the preference via a data provider.

## Usage

### Basic

Render checkboxes to toggle global audio on/off (`setting="enabled"`, the default) or mute/unmute active playback (`setting="muted"`). Include `<n-data>` with `<n-data-storage>` to persist both preferences across visits.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>
<n-audio></n-audio>

<div class="audio-preferences">
  <label for="audio-enabled">
    <n-audio-switch
      input-id="audio-enabled"
      input-class="form-check-input"
      setting="enabled"
      data-provider="storage">
    </n-audio-switch>
    Enable Audio
  </label>

  <label for="audio-muted">
    <n-audio-switch
      input-id="audio-muted"
      input-class="form-check-input"
      setting="muted">
    </n-audio-switch>
    Mute Audio
  </label>
</div>
```


### Custom Icon Toggle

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


### Header Toolbar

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


### Session Persistence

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



## Properties

| Property       | Attribute       | Description                                                                      | Type                   | Default     |
| -------------- | --------------- | -------------------------------------------------------------------------------- | ---------------------- | ----------- |
| `dataProvider` | `data-provider` | The name of the data provider used to persist the audio setting.                 | `string`               | `'storage'` |
| `inputClass`   | `input-class`   | CSS class name(s) to apply directly to the rendered checkbox `<input>` element.  | `string`, `undefined`  | `undefined` |
| `inputId`      | `input-id`      | The `id` attribute to apply directly to the rendered checkbox `<input>` element. | `string`, `undefined`  | `undefined` |
| `setting`      | `setting`       | Which audio state property this switch controls (`enabled` or `muted`).          | `"enabled"`, `"muted"` | `'enabled'` |


----------------------------------------------

NENT v0.10.11 - Copyright 2022 [all rights reserved]
