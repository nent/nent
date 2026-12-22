Pass a JSON array string directly to the `items` attribute, or bind it to a [`<n-data>`](/components/n-data) provider token. Add `no-cache` when binding to dynamic provider state so the list re-renders whenever the stored array changes.

#### Inline Primitive Array

Use `{{data:item}}` inside `<template>` when iterating over primitive strings or numbers:

```html live
<n-content-repeat items='["HTML", "CSS", "Web Components"]'>
  <template>
    <span class="badge bg-primary me-1">{{data:item}}</span>
  </template>
</n-content-repeat>
```

#### Dynamic Array from a Data Provider

```html
<n-data>
  <n-data-storage></n-data-storage>
</n-data>

<n-content-repeat
  items="{{storage:cart-items}}"
  when="{{storage:cart-items}}"
  no-cache
>
  <template>
    <li class="cart-row">
      <span>{{data:productName}}</span>
      <strong>${{data:price?0.00}}</strong>
    </li>
  </template>
</n-content-repeat>
```
