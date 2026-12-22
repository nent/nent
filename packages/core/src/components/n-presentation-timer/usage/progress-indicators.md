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
