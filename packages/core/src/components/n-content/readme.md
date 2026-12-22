# N-CONTENT

This component should surround the inner-content of a remote HTML file that can be prioritized during SPA navigation. When pulled in using `n-content-include`, `n-view`, or `n-view-prompt` the content area inside will be fetched with the rest of the HTML ignored. This provides a hybrid SSG+SPA approach to navigation for great SEO scores and snappy navigation.

## Example
#### /index.html
```html
<html>
  <head>
    ...
  </head>
  <body>
    <header>
      <nav>...</nav>
    </header>
    <main>
      <n-views>
        <n-view path="/" 
          page-title="Home">
          Home Page Content
        </n-view>
        <n-view path="about-us"
          page-title="About Us" 
          src="/about-us/index.html">
          <!-- Only the n-content's innerHTML is rendered:
          <section>
            My page's content.
          </section>
           -->
        </n-view>
      </n-views>
    </main>
    <footer>
      ...
    </footer>
  </body>
```

#### /about-us/index.html
```html
<html>
  <head>
    ...
  </head>
  <body>
    <header>
      <nav>...</nav>
    </header>
    <main>
      <n-content>
        <section>
          My page's content.
        </section>
      </n-content>
    </main>
    <footer>
      ...
    </footer>
  </body>
```

```html
<>
```

<!-- Auto Generated Below -->


## Overview

Surrounds the primary inner content of a remote HTML document so it can be
prioritized and extracted during SPA navigation with `<n-view>`, `<n-view-prompt>`,
or `<n-content-include>`.

## Usage

### Basic

Wrap the primary content of a standalone remote HTML page in `<n-content>` so `<n-view>`, `<n-view-prompt>`, or `<n-content-include>` can prioritize and extract just the main content during SPA navigation while preserving a complete HTML document for direct loads and SEO.

#### `/index.html`

```html
<html>
  <head>
    <title>My Site</title>
  </head>
  <body>
    <header>
      <nav>
        <a href="/">Home</a>
        <a href="/about">About</a>
      </nav>
    </header>
    <main>
      <n-views>
        <n-view path="/" page-title="Home">
          <h1>Welcome</h1>
        </n-view>
        <n-view
          path="/about"
          page-title="About Us"
          src="/about/index.html"
        ></n-view>
      </n-views>
    </main>
  </body>
</html>
```

#### `/about/index.html`

```html
<html>
  <head>
    <title>About Us</title>
  </head>
  <body>
    <header>
      <nav>...</nav>
    </header>
    <main>
      <n-content>
        <section>
          <h1>About Us</h1>
          <p>Only the inner content of n-content is injected into the view.</p>
        </section>
      </n-content>
    </main>
  </body>
</html>
```



## Slots

| Slot | Description                                                                  |
| ---- | ---------------------------------------------------------------------------- |
|      | Primary page content to render and prioritize during remote HTML navigation. |


----------------------------------------------

NENT v0.10.8 - Copyright 2022 [all rights reserved]
