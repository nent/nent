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
