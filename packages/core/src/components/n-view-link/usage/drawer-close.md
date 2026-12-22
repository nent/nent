Because `<n-view-link>` allows click events to bubble up while navigating, you can place navigation links inside an `<n-action-activator>` drawer so clicking any link both switches routes and closes the drawer—with zero custom JavaScript.

```html
<n-elements></n-elements>

<n-views>
  <header>
    <n-action-activator activate="on-element-event">
      <button type="button" aria-label="Toggle menu">Menu</button>
      <n-action
        topic="elements"
        command="toggle-class"
        data-selector="#mobile-drawer"
        data-class-name="open"
      ></n-action>
    </n-action-activator>
  </header>

  <aside id="mobile-drawer" class="drawer">
    <n-action-activator
      activate="on-element-event"
      target-element="#mobile-drawer a"
      target-event="click"
    >
      <nav aria-label="Mobile">
        <n-view-link path="/" link-class="drawer-link" exact>Home</n-view-link>
        <n-view-link path="/docs" link-class="drawer-link">Docs</n-view-link>
        <n-view-link path="/pricing" link-class="drawer-link">Pricing</n-view-link>
      </nav>
      <n-action
        topic="elements"
        command="remove-classes"
        data-selector="#mobile-drawer"
        data-classes="open"
      ></n-action>
    </n-action-activator>
  </aside>

  <main>
    <n-view path="/" page-title="Home" exact><h1>Home</h1></n-view>
    <n-view path="/docs" page-title="Docs"><h1>Docs</h1></n-view>
    <n-view path="/pricing" page-title="Pricing"><h1>Pricing</h1></n-view>
  </main>
</n-views>
```
