Wrap your application with `<n-app>` to initialize the NENT event bus, action delegation, logging, and default page metadata.

```html
<n-app
  id="app"
  app-title="My App"
  app-description="Declarative web components for interactive HTML applications"
  app-keywords="web-components, html, nent"
>
  <n-views>
    <n-view path="/" page-title="Home" exact>
      <h1>Welcome</h1>
    </n-view>
  </n-views>
</n-app>
```
