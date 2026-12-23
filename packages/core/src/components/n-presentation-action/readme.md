# N-PRESENTATION-ACTION

`<n-presentation-action>` is a timed shorthand action designed exclusively for use inside [`<n-presentation>`](/components/n-presentation). It combines [`<n-action>`](/components/n-action) with a `time` trigger so you can dispatch commands to any NENT action topic at a specific elapsed timestamp or when the presentation finishes — without wrapping each action in an [`<n-action-activator>`](/components/n-action-activator).

## Key Concepts

- **Elapsed Seconds or Completion**: Set `time` to a number of seconds (for example, `time="3"`) to fire once the presentation timer reaches that point, or `time="end"` to fire when the timer or video finishes.
- **Executes Once**: Each `<n-presentation-action>` tracks its `sent` state internally and executes at most once per presentation lifecycle.
- **Flexible Payloads**: Pass arguments via `data-*` attributes, a child `<script type="application/json">` block, or nested form controls (`input`, `select`, `textarea`). When [`<n-data>`](/components/n-data) is enabled, tokens inside `data-*` values are resolved automatically before dispatch.
- **Conditional Execution**: Add a `when` predicate (requiring [`<n-data>`](/components/n-data)) to guard whether the timed action should fire when its timestamp is reached.

> See [`<n-presentation>`](/components/n-presentation), [`<n-action>`](/components/n-action), [`<n-action-activator>`](/components/n-action-activator), and the [Actions guide](/actions) for available topics and commands.

<!-- Auto Generated Below -->


## Overview

This specialized action includes a `time` attribute, allowing it to be
activated directly within an `<n-presentation>` element without needing
an `<n-action-activator>` wrapper.

## Usage

### Basic

Place `<n-presentation-action>` directly inside `<n-presentation>` to fire an action at a given timestamp in seconds (`time="2"`) or when the presentation finishes (`time="end"`).

```html
<n-elements></n-elements>

<n-presentation>
  <n-video videojs-version="10.10.0">
    <video-player>
      <video-skin>
        <video src="/media/intro.mp4" playsinline></video>
      </video-skin>
    </video-player>
  </n-video>

  <div id="highlight">Key Takeaway</div>

  <n-presentation-action
    time="2"
    topic="elements"
    command="add-classes"
    data-selector="#highlight"
    data-classes="fade-in active">
  </n-presentation-action>

  <n-presentation-action
    time="end"
    topic="navigation"
    command="go-next">
  </n-presentation-action>
</n-presentation>
```


### Chaining Timeline Events

Sequence multiple `<n-presentation-action>` elements inside a single `<n-presentation>` to coordinate UI classes, state persistence, and navigation across an automated splash or guided intro slide.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>
<n-elements></n-elements>

<n-presentation>
  <n-presentation-timer duration="8"></n-presentation-timer>

  <h1 id="headline">Introducing NENT</h1>
  <p id="subhead">Declarative HTML applications without the boilerplate.</p>

  <n-presentation-action
    time="1"
    topic="elements"
    command="add-classes"
    data-selector="#headline"
    data-classes="visible slide-up">
  </n-presentation-action>

  <n-presentation-action
    time="3"
    topic="elements"
    command="add-classes"
    data-selector="#subhead"
    data-classes="visible fade-in">
  </n-presentation-action>

  <n-presentation-action
    time="end"
    topic="session"
    command="set-data"
    data-intro-watched="true">
  </n-presentation-action>

  <n-presentation-action
    time="end"
    topic="navigation"
    command="go-to"
    data-path="/dashboard">
  </n-presentation-action>
</n-presentation>
```


### Conditional When

Combine `<n-presentation-action>` with a `when` predicate and `<n-data>` so timed actions only fire when application state matches — for example, automatically advancing to the next route only if the viewer has autoplay enabled.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>
<n-elements></n-elements>

<n-presentation>
  <n-presentation-timer duration="6"></n-presentation-timer>

  <div id="first-visit-tip" hidden>
    Tip: You can turn off auto-advance at any time in settings.
  </div>

  <!-- Show onboarding tip only on the user's first visit -->
  <n-presentation-action
    time="1"
    when="!{{storage:seenTip}}"
    topic="elements"
    command="remove-attribute"
    data-selector="#first-visit-tip"
    data-attribute="hidden">
  </n-presentation-action>

  <!-- Only navigate at the end if auto-advance is not disabled -->
  <n-presentation-action
    time="end"
    when="{{storage:autoplay?true}} == true"
    topic="navigation"
    command="go-next">
  </n-presentation-action>
</n-presentation>
```


### Video Checkpoint and Payloads

Pause a video at a mid-roll checkpoint to reveal an interactive quiz or CTA, and pass structured JSON payloads using a child `<script type="application/json">` tag.

```html
<n-elements></n-elements>

<n-presentation>
  <n-video videojs-version="10.10.0">
    <video-player>
      <video-skin>
        <video src="/media/interactive-demo.mp4" playsinline></video>
      </video-skin>
    </video-player>
  </n-video>

  <div id="checkpoint-card" hidden>
    <h3>Quick Checkpoint</h3>
    <p>Ready to continue to the second half?</p>
    <n-action-activator activate="on-element-event">
      <button type="button">Resume Video</button>
      <n-action
        topic="elements"
        command="set-attribute"
        data-selector="#checkpoint-card"
        data-attribute="hidden"
        data-value="">
      </n-action>
      <n-action topic="video" command="resume"></n-action>
    </n-action-activator>
  </div>

  <!-- Pause video and reveal checkpoint at 15 seconds -->
  <n-presentation-action
    time="15"
    topic="video"
    command="pause">
  </n-presentation-action>

  <n-presentation-action
    time="15"
    topic="elements"
    command="remove-attribute">
    <script type="application/json">
      {
        "selector": "#checkpoint-card",
        "attribute": "hidden"
      }
    </script>
  </n-presentation-action>
</n-presentation>
```



## Properties

| Property               | Attribute | Description                                                                                                            | Type                           | Default     |
| ---------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------ | ----------- |
| `command` _(required)_ | `command` | The command to execute.                                                                                                | `string`                       | `undefined` |
| `time`                 | `time`    | The elapsed time in seconds at which this action should execute, or `'end'` to execute when the presentation finishes. | `"end"`, `number`, `undefined` | `undefined` |
| `topic` _(required)_   | `topic`   | The topic this action command is targeting.                                                                            | `string`                       | `undefined` |
| `when`                 | `when`    | A predicate expression to evaluate prior to sending the action.                                                        | `string`, `undefined`          | `undefined` |


## Methods

### `getAction() => Promise<EventAction<any> | null>`

Get the underlying action event instance.

#### Returns

Type: `Promise<EventAction<any> | null>`



### `sendAction(data?: Record<string, any>) => Promise<void>`

Send this action to the action messaging system (executes at most once).

#### Parameters

| Name   | Type                               | Description                                                            |
| ------ | ---------------------------------- | ---------------------------------------------------------------------- |
| `data` | `Record<string, any>`, `undefined` | Optional key-value data merged into the action payload before sending. |

#### Returns

Type: `Promise<void>`




----------------------------------------------

NENT v0.10.11 - Copyright 2022 [all rights reserved]
