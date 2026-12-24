Use the `text` attribute to inject inline values from any registered [`<n-data>`](/components/n-data) provider, or nest a `<template>` element for multi-tag HTML. Host `data-*` attributes are also exposed through the `data:` token prefix.

#### Inline Text Token

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<p>
  <n-content-template text="Hello, {{session:name?Guest}}!"></n-content-template>
</p>
```

#### Child `<template>` with Host `data-*` Attributes

```html live
<n-content-template data-greeting="Welcome back" data-role="Editor">
  <template>
    <div class="profile-banner">
      <strong>{{data:greeting}}, {{storage:name?Friend}}</strong>
      <span class="badge bg-secondary ms-2">{{data:role}}</span>
    </div>
  </template>
</n-content-template>
```

> Note: HTML template interpolation is supported only inside a child `<template>` element.
