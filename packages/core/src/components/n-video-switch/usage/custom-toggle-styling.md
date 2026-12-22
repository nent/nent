Because `<n-video-switch>` renders a standard `<input type="checkbox">` in light DOM, you can style it as a pill toggle switch using `input-id`, `input-class`, and standard CSS without shadow DOM barriers.

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>

<style>
  .toggle-control {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
  }
  .toggle-checkbox {
    appearance: none;
    width: 2.5rem;
    height: 1.4rem;
    border-radius: 999px;
    background: #cbd5e1;
    position: relative;
    transition: background 0.2s ease;
  }
  .toggle-checkbox::after {
    content: '';
    position: absolute;
    top: 2px;
    left: 2px;
    width: 1.15rem;
    height: 1.15rem;
    border-radius: 50%;
    background: #ffffff;
    transition: transform 0.2s ease;
  }
  .toggle-checkbox:checked {
    background: #2563eb;
  }
  .toggle-checkbox:checked::after {
    transform: translateX(1.1rem);
  }
</style>

<label class="toggle-control" for="autoplay-toggle">
  <n-video-switch
    input-id="autoplay-toggle"
    input-class="toggle-checkbox">
  </n-video-switch>
  <span>Auto-advance lessons</span>
</label>
```
