# N-VIEW-LINK-BACK

This component automatically links to the previous route, as defined in the HTML. It first goes to the previous sibling route. If none, then it links to the parent route.



<!-- Auto Generated Below -->


## Overview

Renders a navigation link to the previous view in the route hierarchy.
Automatically displays the previous route's page title when neither
`text` nor default slot content is provided.

## Usage

### Auto

When no `text` attribute is provided, `<n-view-link-back>` automatically displays the previous route's `page-title` as its label.

```html
<n-view-link-back link-class="btn-back"></n-view-link-back>
```


### Wrapped

Use `text` to set a custom label and the `start` or `end` slots to place icons or badges around it. Default slot content is used as a fallback when neither `text` nor a previous route `page-title` is set.

```html
<n-view-link-back text="Back" link-class="btn-back">
  <span slot="start" aria-hidden="true">&larr;</span>
</n-view-link-back>
```



## Properties

| Property    | Attribute    | Description                                                                   | Type                  | Default     |
| ----------- | ------------ | ----------------------------------------------------------------------------- | --------------------- | ----------- |
| `linkClass` | `link-class` | CSS class name(s) applied to the inner anchor tag.                            | `string`, `undefined` | `undefined` |
| `text`      | `text`       | Explicit link label text. Overrides the previous route's resolved page title. | `string`, `undefined` | `undefined` |


## Slots

| Slot      | Description                                                                               |
| --------- | ----------------------------------------------------------------------------------------- |
|           | Fallback link label rendered when neither `text` nor a resolved route title is available. |
| `"end"`   | Content placed after the link label.                                                      |
| `"start"` | Content placed before the link label (for example, a back icon).                          |


## Dependencies

### Depends on

- [n-view-link](../n-view-link)

### Graph
```mermaid
graph TD;
  n-view-link-back --> n-view-link
  style n-view-link-back fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
