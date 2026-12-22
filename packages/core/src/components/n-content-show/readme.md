# N-CONTENT-SHOW

This tag conditionally renders child elements based on the configured predicate applied to the when value predicate. To learn more about predicates, check out the [expressions](/data/expressions) documentation.

## Element

```html
<n-content-show 
  when='<expression>'>
  ... contents ...
</n-content-show>
```

<!-- Auto Generated Below -->


## Overview

Conditionally displays child content based on the data predicate
expression provided in the `when` attribute. When the expression
evaluates to `false`, the host element receives the `hidden` attribute.

## Usage

### Basic

Conditionally show or hide child elements using a data predicate expression in the `when` attribute.

#### Boolean Predicates

```html
<n-content-show when="true">
  <p>This content is visible.</p>
</n-content-show>

<n-content-show when="false">
  <p>This content is hidden.</p>
</n-content-show>
```

#### Expressions and Data Tokens

```html
<n-content-show when="1 in [1,2]">
  <p>Shown because 1 is in the array.</p>
</n-content-show>

<n-content-show when="3 in [1,2]">
  <p>Hidden because 3 is not in the array.</p>
</n-content-show>

<n-content-show when="{{session:loggedIn}} == true">
  <p>Welcome back, {{session:name}}!</p>
</n-content-show>
```



## Properties

| Property            | Attribute | Description                                                                                              | Type     | Default     |
| ------------------- | --------- | -------------------------------------------------------------------------------------------------------- | -------- | ----------- |
| `when` _(required)_ | `when`    | The data predicate expression evaluated to conditionally show or hide the inner content of this element. | `string` | `undefined` |


## Slots

| Slot | Description                                                        |
| ---- | ------------------------------------------------------------------ |
|      | Child content shown when the `when` predicate evaluates to `true`. |


----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
