Add `<n-elements>` to enable reactive element attributes (`n-show-when`, `n-hide-when`, `n-class-when`, `n-value-from`) and declarative DOM manipulation via `<n-action topic="elements">`.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>
<n-elements></n-elements>

<!-- Reactive attributes evaluated against data expressions -->
<p hidden n-show-when="{{session:loggedIn}} == true">Welcome back!</p>
<p n-hide-when="{{session:loggedIn}} == true">Please sign in.</p>
<div id="banner" n-class="highlight" n-class-when="{{session:featured}} == true">
  Featured announcement
</div>
<input type="text" n-value-from="{{session:username}}" />

<!-- Declarative DOM actions -->
<n-action-activator activate="on-element-event">
  <button type="button">Toggle Panel</button>
  <n-action
    topic="elements"
    command="toggle-class"
    data-selector="#panel"
    data-class-name="open">
  </n-action>
  <n-action
    topic="elements"
    command="set-attribute"
    data-selector="#panel"
    data-attribute="aria-expanded"
    data-value="true">
  </n-action>
</n-action-activator>
```
