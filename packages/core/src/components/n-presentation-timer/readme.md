# N-PRESENTATION-TIMER

The `n-presentation-timer` is useful when you want to create a timeline to stage animations and sound or any other HTML-wizardy as part of a non-video presentation. The element takes a duration and begins when you'd expect: on-route enter (if within a route) OR when the parent element renders to the page. It will run, firing all configure timed actions and elements until the duration is reached.

<!-- Auto Generated Below -->


## Overview

This element creates an animation-frame timer for `<n-presentation>`
to use in place of a video, enabling timed actions and timed HTML element updates.

## Usage

### Basic

Use `<n-presentation-timer>` inside `<n-presentation>` to drive timed elements (`n-in-time` / `n-out-time`) and timed actions without a video. Add `display` to render the elapsed seconds.

```html
<n-elements></n-elements>

<n-presentation>
  <n-presentation-timer duration="5" interval="200" display></n-presentation-timer>
  <div hidden n-in-time="1" n-out-time="4">
    A temporary message shown from 1s to 4s!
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

NENT v0.10.8 - Copyright 2022 [all rights reserved]
