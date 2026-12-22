# N-APP

This element enables application installation features for progressive web applications.

It also handles event/action delegation between the HTML DOM and NENT bus.

Additionally, this element is required to add external elements that need to be activated using actions.

## Element Description

```html
<n-app
  name=""
  description="" 
  keywords=""
  short-name=""
  icon-src=""
  theme-color=""
  background-color=""
  
  disable-manifest
  disable-meta-tags
  disable-actions
  debug>
</n-app>
```


<!-- Auto Generated Below -->


## Overview

This component enables app services. These are console logging,
theming and event-delegation. As well as a plugin system to
manage a UI kit to add components like Modals, Drawers,
menus, etc.

## Usage

### Basic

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



## Properties

| Property         | Attribute         | Description                                                                                              | Type                  | Default     |
| ---------------- | ----------------- | -------------------------------------------------------------------------------------------------------- | --------------------- | ----------- |
| `appDescription` | `app-description` | The default page description for the application.                                                        | `string`, `undefined` | `undefined` |
| `appKeywords`    | `app-keywords`    | The default page keywords for the application.                                                           | `string`, `undefined` | `undefined` |
| `appTitle`       | `app-title`       | The application or site title. When child views define a page title, this value is appended as a suffix. | `string`, `undefined` | `undefined` |
| `debug`          | `debug`           | Turn on debugging to log messages from the app, routing, data, and action systems.                       | `boolean`             | `false`     |


## Events

| Event          | Description                                                                                                                            | Type               |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `nent:actions` | Emitted when command actions are dispatched on the NENT action bus. External handlers that process the action should cancel the event. | `CustomEvent<any>` |
| `nent:events`  | Emitted when events occur within the NENT event bus.                                                                                   | `CustomEvent<any>` |


----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
