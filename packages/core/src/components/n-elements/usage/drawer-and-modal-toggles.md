Build navigation drawers, slide-over panels, and modals declaratively using `toggle-class`, `add-classes`, and `remove-classes` without writing click handlers.

```html
<n-elements></n-elements>

<n-action-activator activate="on-element-event" target-event="click">
  <button type="button">Open Menu</button>
  <n-action
    topic="elements"
    command="add-classes"
    data-selector="#nav-drawer"
    data-classes="open visible">
  </n-action>
  <n-action
    topic="elements"
    command="toggle-class"
    data-selector="#backdrop"
    data-class-name="active">
  </n-action>
</n-action-activator>

<div id="backdrop" class="drawer-backdrop"></div>

<aside id="nav-drawer" class="drawer">
  <n-action-activator activate="on-element-event" target-event="click">
    <button type="button">Close</button>
    <n-action
      topic="elements"
      command="remove-classes"
      data-selector="#nav-drawer"
      data-classes="open visible">
    </n-action>
    <n-action
      topic="elements"
      command="remove-classes"
      data-selector="#backdrop"
      data-classes="active">
    </n-action>
  </n-action-activator>
</aside>
```
