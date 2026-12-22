# N-ELEMENTS


Child Attribute Detection & Resolution

## Install `<n-elements\>`

```html
<n-elements></n-elements>
```

## [n-hide-when]

For each child element with this attribute, the value of the attribute is evaluated for a predicate – and if TRUE, the element is hidden. This evaluation occurs whenever data changes.

```html
<any n-hide-when='predicate' />
```

## [n-show-when]

For each child element with this attribute, the value of the attribute is evaluated for a predicate – and if FALSE, the element is shown. This evaluation occurs whenever data changes.

```html
<any n-show-when='predicate' hidden />
```

> ℹ️ Note: To initially hide the element, be sure to include the ‘hidden’ attribute.

## Conditioned Classes: [n-class-when] && [n-class]

This pair of attributes conditionally toggle the class specified in the `n-class` attribute using the `n-class-where` expression.

```html
<any n-class='class' 
  n-class-when='predicate'></any>
```

## Value From: [n-value-from]

Input-type elements (input, textarea, and select) can specify a data expression for its value. This informs the route container to update this value when it changes.

```html
<any n-class='class' n-class-when='predicate'></any>
```

<!-- Auto Generated Below -->


## Overview

This element enables declarative DOM manipulation through `<n-action topic="elements">`
actions (such as `toggle-class`, `add-classes`, `remove-classes`, `set-attribute`,
`remove-attribute`, and `call-method`), the `elements` data provider, and reactive
element attributes (`n-show-when`, `n-hide-when`, `n-class-when`, `n-value-from`).

## Usage

### Basic

Add `<n-elements>` to enable reactive element attributes (`n-show-when`, `n-hide-when`, `n-class-when`, `n-value-from`) and declarative DOM manipulation via `<n-action topic="elements">`.

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>
<n-elements></n-elements>

<!-- Reactive attributes evaluated against data expressions -->
<p n-show-when="{{session:loggedIn}} == true">Welcome back!</p>
<p n-hide-when="{{session:loggedIn}} == true">Please sign in.</p>
<div id="banner" n-class="highlight" n-class-when="{{session:featured}} == true">
  Featured announcement
</div>
<input type="text" n-value-from="{{session:username}}" />

<!-- Declarative DOM actions -->
<n-action-activator activate="on-element-event">
  <button type="button">Toggle Panel</button>
  <n-action
    topic="elements"
    command="toggle-class"
    data-selector="#panel"
    data-class-name="open"
  ></n-action>
  <n-action
    topic="elements"
    command="set-attribute"
    data-selector="#panel"
    data-attribute="aria-expanded"
    data-value="true"
  ></n-action>
</n-action-activator>
```



## Properties

| Property | Attribute | Description                                                  | Type      | Default |
| -------- | --------- | ------------------------------------------------------------ | --------- | ------- |
| `debug`  | `debug`   | Turn on debug statements for load, update and render events. | `boolean` | `false` |


----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
