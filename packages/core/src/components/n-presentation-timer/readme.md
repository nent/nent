# N-PRESENTATION-TIMER

`<n-presentation-timer>` provides a `requestAnimationFrame`-backed timeline for [`<n-presentation>`](/components/n-presentation) when you want to stage animations, reveals, audio cues, or route transitions without a video element.

## Key Concepts

- **Automatic Lifecycle**: Outside a router, the timer starts automatically once loaded. Inside an [`<n-view>`](/components/n-view) or [`<n-view-prompt>`](/components/n-view-prompt), it automatically starts when that route matches exactly and stops when the user navigates away.
- **Duration & Precision**: Set `duration` (in seconds) to define when the timer stops and fires its end event (triggering `at-time-end`, `time="end"`, and `<n-presentation next-after>`). Leave `duration="0"` to run indefinitely. Adjust `interval` (in milliseconds, default `200`) to tune update frequency.
- **Displaying Time & Progress**: Add the `display` attribute to render the elapsed seconds directly inside `<n-presentation-timer>`, or enable [`<n-elements>`](/components/n-elements) to bind live time and completion percentages to any child element using `n-time-to` and `n-percentage-to`.
- **Programmatic Control**: Call `begin()` to start or restart the timer from `0`, and `stop()` to halt it at any time.

> See [`<n-presentation>`](/components/n-presentation), [`<n-presentation-action>`](/components/n-presentation-action), [`<n-elements>`](/components/n-elements), and the [Routing guide](/routing) for related documentation.

<!-- Auto Generated Below -->


## Overview

This element creates an animation-frame timer for `<n-presentation>`
to use in place of a video, enabling timed actions and timed HTML element updates.

## Usage

### Auto-advancing-slide

Build a self-advancing splash screen or timed slide deck inside `<n-views>` by combining `<n-presentation-timer>` with `<n-presentation next-after>` or `<n-action-activator activate="at-time-end">`. The timer starts automatically when the route enters and stops if the user navigates away early.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>
<n-elements></n-elements>

<n-views>
  <n-view path="/intro" exact>
    <n-presentation next-after="/welcome">
      <n-presentation-timer duration="5"></n-presentation-timer>

      <h1 n-in-time="0" n-in-class="fade-in">Welcome to Our Tour</h1>
      <p hidden n-in-time="2" n-in-class="fade-in">
        Advancing automatically in a few seconds...
      </p>

      <n-action-activator activate="at-time-end">
        <n-action
          topic="session"
          command="set-data"
          data-tour-started="true">
        </n-action>
      </n-action-activator>
    </n-presentation>
  </n-view>

  <n-view path="/welcome">
    <h2>Let's Get Started</h2>
  </n-view>
</n-views>
```


### Basic

Use `<n-presentation-timer>` inside `<n-presentation>` to drive timed elements (`n-in-time` / `n-out-time`) without a video. Add `display` to render the elapsed seconds directly in the page.

```html
<n-elements></n-elements>

<n-presentation>
  <n-presentation-timer duration="6" interval="200" display></n-presentation-timer>

  <div hidden n-in-time="1" n-out-time="4" n-in-class="fade-in">
    A temporary message shown from 1s to 4s!
  </div>
  <div hidden n-in-time="4" n-out-time="6" n-in-class="fade-in">
    Now showing the closing message until 6s.
  </div>
</n-presentation>
```


### Manual-controls

Call the `begin()` and `stop()` methods on `<n-presentation-timer>` from JavaScript to pause, stop, or restart a timed presentation on user interaction.

```html
<n-elements></n-elements>

<n-presentation>
  <n-presentation-timer id="slide-timer" duration="10" display></n-presentation-timer>

  <div hidden n-in-time="2" n-out-time="8">
    Active stage content (visible from 2s to 8s)
  </div>

  <button id="restart-btn" type="button">Restart Timer</button>
  <button id="stop-btn" type="button">Stop Timer</button>
</n-presentation>

<script>
  const timer = document.getElementById('slide-timer');
  document.getElementById('restart-btn').addEventListener('click', () => timer.begin());
  document.getElementById('stop-btn').addEventListener('click', () => timer.stop());
</script>
```


### Progress-indicators

With `<n-elements>` installed, bind live elapsed seconds and percentage progress from `<n-presentation-timer>` into standard HTML elements using `n-time-to` and `n-percentage-to` — either as text content or into an attribute such as `value` on `<progress>`.

```html
<n-elements></n-elements>

<n-presentation>
  <n-presentation-timer duration="10" interval="100"></n-presentation-timer>

  <div class="progress-bar">
    <progress max="1" value="0" n-percentage-to="value"></progress>
    <p>
      Elapsed: <strong n-time-to>0</strong>s
      (<span n-percentage-to>0%</span>)
    </p>
  </div>
</n-presentation>
```



## Properties

| Property             | Attribute    | Description                                                                                            | Type      | Default     |
| -------------------- | ------------ | ------------------------------------------------------------------------------------------------------ | --------- | ----------- |
| `debug`              | `debug`      | Enable debug logging for timer ticks and lifecycle events.                                             | `boolean` | `false`     |
| `deferLoad`          | `defer-load` | When `true`, marks the timer to defer initial loading until activated or `begin()` is called.          | `boolean` | `false`     |
| `display`            | `display`    | When `true`, renders the elapsed time in seconds inside the element.                                   | `boolean` | `false`     |
| `duration`           | `duration`   | Duration in seconds before the timer stops and raises the ended event. Set to `0` to run indefinitely. | `number`  | `0`         |
| `interval`           | `interval`   | Interval in milliseconds between animation frame updates, controlling timer precision.                 | `number`  | `200`       |
| `timer` _(required)_ | --           | Normalized `ITimer` instance exposed to `<n-presentation>`.                                            | `ITimer`  | `undefined` |


## Events

| Event   | Description                                                                            | Type               |
| ------- | -------------------------------------------------------------------------------------- | ------------------ |
| `ready` | Emitted once the timer is initialized, signaling `<n-presentation>` that it can begin. | `CustomEvent<any>` |


## Methods

### `begin() => Promise<void>`

Begin the timer. Called automatically on load or when the parent route becomes active.

#### Returns

Type: `Promise<void>`



### `stop() => Promise<void>`

Stop the timer.

#### Returns

Type: `Promise<void>`




----------------------------------------------

NENT v0.10.11 - Copyright 2022 [all rights reserved]
