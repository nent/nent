Preload multiple clips with distinct `track-id` values for interactive quizzes, flashcards, or soundboards. Starting any clip on the sound channel stops the previously playing clip automatically, while `discard="none"` keeps every clip reusable.

```html
<n-audio></n-audio>

<!-- Preload multiple reusable feedback clips -->
<n-audio-action-sound-load
  track-id="sfx-correct"
  src="/audio/correct.mp3"
  mode="load"
  discard="none">
</n-audio-action-sound-load>

<n-audio-action-sound-load
  track-id="sfx-incorrect"
  src="/audio/incorrect.mp3"
  mode="load"
  discard="none">
</n-audio-action-sound-load>

<n-audio-action-sound-load
  track-id="sfx-hint"
  src="/audio/hint.mp3"
  mode="load"
  discard="next">
</n-audio-action-sound-load>

<div role="group" aria-label="Quiz audio cues">
  <n-action-activator target-event="click">
    <n-audio-action-sound command="start" track-id="sfx-correct"></n-audio-action-sound>
    <button type="button">Correct Answer</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-audio-action-sound command="start" track-id="sfx-incorrect"></n-audio-action-sound>
    <button type="button">Try Again</button>
  </n-action-activator>

  <n-action-activator target-event="click">
    <n-audio-action-sound command="start" track-id="sfx-hint"></n-audio-action-sound>
    <button type="button">One-Time Hint</button>
  </n-action-activator>
</div>
```
