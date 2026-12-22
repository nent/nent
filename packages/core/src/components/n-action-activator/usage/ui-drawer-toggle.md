Build a pure-HTML slide-over navigation drawer without writing any JavaScript by pairing `<n-elements>` with decoupled `<n-action-activator target-element="..." target-event="click">` elements that chain multiple `<n-action topic="elements">` commands to toggle or close both the drawer and its backdrop simultaneously.

```html
<style>
  .drawer-backdrop {
    position: fixed;
    inset: 0;
    background: rgb(15 23 42 / 0.45);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.2s ease;
  }

  .drawer-backdrop.open {
    opacity: 1;
    pointer-events: auto;
  }

  .drawer-panel {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    width: 280px;
    padding: 1.25rem;
    background: #ffffff;
    transform: translateX(-100%);
    transition: transform 0.25s ease;
  }

  .drawer-panel.open {
    transform: translateX(0);
  }
</style>

<n-app>
  <n-elements></n-elements>

  <header>
    <button
      id="menu-toggle"
      type="button"
      aria-controls="site-drawer"
      aria-label="Toggle navigation menu"
    >
      Menu
    </button>
  </header>

  <!-- Toggle drawer and backdrop from the header button -->
  <n-action-activator target-element="#menu-toggle" target-event="click">
    <n-action
      topic="elements"
      command="toggle-class"
      data-selector="#site-drawer"
      data-class-name="open"
    ></n-action>
    <n-action
      topic="elements"
      command="toggle-class"
      data-selector="#drawer-backdrop"
      data-class-name="open"
    ></n-action>
  </n-action-activator>

  <!-- Clicking the backdrop or close button dismisses both elements -->
  <div id="drawer-backdrop" class="drawer-backdrop" aria-hidden="true"></div>
  <n-action-activator
    target-element="#drawer-backdrop, #menu-close"
    target-event="click"
  >
    <n-action
      topic="elements"
      command="remove-classes"
      data-selector="#site-drawer"
      data-classes="open"
    ></n-action>
    <n-action
      topic="elements"
      command="remove-classes"
      data-selector="#drawer-backdrop"
      data-classes="open"
    ></n-action>
  </n-action-activator>

  <aside id="site-drawer" class="drawer-panel" aria-label="Site navigation">
    <button id="menu-close" type="button" aria-label="Close menu">Close</button>
    <nav>
      <a href="/">Home</a>
      <a href="/guides">Guides</a>
      <a href="/components">Components</a>
    </nav>
  </aside>
</n-app>
```
