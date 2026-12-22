Render a single text expression with tokens from any registered data provider using the `text` attribute.

```html
<n-content-template text="Hello, {{session:name}}!"></n-content-template>
```

#### Template Interpolation

Provide a child `<template>` element to render interpolated HTML. Tokens inside the `<template>` are resolved against registered data providers, `data-*` attributes, inline JSON, or remote `src` data.

```html
<n-content-template>
  <template>
    <h1>Hello {{session:name}}!</h1>
  </template>
</n-content-template>
```

> Note: HTML template interpolation is supported only inside a child `<template>` element.
