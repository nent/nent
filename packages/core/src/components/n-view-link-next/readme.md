# N-VIEW-LINK-NEXT

This component automatically links to the next route, as defined in the HTML. It first goes to the next sibling route. If none, then it links to the parent route.

<!-- Auto Generated Below -->


## Overview

Renders a navigation link to the next view in the route sequence,
validating any form inputs in the current view before navigating.
Automatically displays the next route's page title when neither
`text` nor default slot content is provided.

## Usage

### Auto

When no `text` attribute is provided, `<n-view-link-next>` automatically displays the next route's `page-title` and validates inputs in the current view before navigating.

```html
<n-view-link-next link-class="btn-next"></n-view-link-next>
```


### Wrapped

Use `text` to set a custom label and the `start` or `end` slots to place icons or badges around it. Default slot content is used as a fallback when neither `text` nor a next route `page-title` is set.

```html
<n-view-link-next text="Next" link-class="btn-next">
  <span slot="end" aria-hidden="true">&rarr;</span>
</n-view-link-next>
```



## Properties

| Property    | Attribute    | Description                                                               | Type                  | Default     |
| ----------- | ------------ | ------------------------------------------------------------------------- | --------------------- | ----------- |
| `linkClass` | `link-class` | CSS class name(s) applied to the inner anchor tag.                        | `string`, `undefined` | `undefined` |
| `text`      | `text`       | Explicit link label text. Overrides the next route's resolved page title. | `string`, `undefined` | `undefined` |


## Slots

| Slot      | Description                                                                               |
| --------- | ----------------------------------------------------------------------------------------- |
|           | Fallback link label rendered when neither `text` nor a resolved route title is available. |
| `"end"`   | Content placed after the link label (for example, a forward icon).                        |
| `"start"` | Content placed before the link label.                                                     |


## Dependencies

### Depends on

- [n-view-link](../n-view-link)

### Graph
```mermaid
graph TD;
  n-view-link-next --> n-view-link
  style n-view-link-next fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
