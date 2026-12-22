# N-AUDIO-SWITCH

The [`n-audio-switch`](/components/n-audio-switch) element exposes a checkbox to enable or disable global audio, for background sounds and video components.


<!-- Auto Generated Below -->


## Overview

This element renders a checkbox to enable/disable or mute/unmute global audio
for background sounds and video, persisting the preference via a data provider.

## Usage

### Basic

Display a checkbox that lets users toggle global audio (`setting="enabled"`, the default) or mute/unmute active audio (`setting="muted"`). The preference is persisted using the configured `data-provider` (default `storage`).

```html
<n-data></n-data>
<n-audio></n-audio>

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
```



## Properties

| Property       | Attribute       | Description                                                                      | Type                   | Default     |
| -------------- | --------------- | -------------------------------------------------------------------------------- | ---------------------- | ----------- |
| `dataProvider` | `data-provider` | The name of the data provider used to persist the audio setting.                 | `string`               | `'storage'` |
| `inputClass`   | `input-class`   | CSS class name(s) to apply directly to the rendered checkbox `<input>` element.  | `string`, `undefined`  | `undefined` |
| `inputId`      | `input-id`      | The `id` attribute to apply directly to the rendered checkbox `<input>` element. | `string`, `undefined`  | `undefined` |
| `setting`      | `setting`       | Which audio state property this switch controls (`enabled` or `muted`).          | `"enabled"`, `"muted"` | `'enabled'` |


----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
