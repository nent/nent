# N-CONTENT

`<n-content>` is a lightweight wrapper that marks the primary body content of a standalone HTML document so it can be prioritized during single-page application (SPA) navigation. By wrapping your page's main section in `<n-content>`, remote HTML files can remain complete, indexable documents for direct visits and search crawlers while keeping client-side navigation fast and clean.

## Key Concepts

- **Zero layout impact**: `<n-content>` renders in the light DOM with `display: contents`, so it does not introduce an extra layout box or interfere with CSS Grid or Flexbox parents.
- **Hybrid SSG + SPA architecture**: Keep full `<html>`, `<head>`, `<header>`, and `<footer>` markup in each static route file for SEO and direct URL loads, while wrapping the unique page body in `<n-content>` for reuse inside [`<n-view>`](/components/n-view), [`<n-view-prompt>`](/components/n-view-prompt), or [`<n-content-include>`](/components/n-content-include).
- **Single default slot**: Place the primary markup directly between `<n-content>` and `</n-content>`. The element has no required attributes.

## Related

- [`<n-view>`](/components/n-view) & [`<n-view-prompt>`](/components/n-view-prompt) — Load remote route HTML via `src` or `content-src`.
- [`<n-content-include>`](/components/n-content-include) — Embed remote HTML fragments directly in a page.
- [Content Guide](/content) & [Routing Guide](/routing)

<!-- Auto Generated Below -->


## Overview

Surrounds the primary inner content of a remote HTML document so it can be
prioritized and extracted during SPA navigation with `<n-view>`, `<n-view-prompt>`,
or `<n-content-include>`.

## Usage

### Basic

Wrap the primary content of a standalone HTML page in `<n-content>` when loading routes via [`<n-view>`](/components/n-view). Direct requests to `/about/index.html` receive a complete document for SEO, while SPA navigation loads the route content inside the app shell.

#### `/index.html`

```html
<!doctype html>
<html lang="en">
  <head>
    <title>Acme Docs</title>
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
        <n-view path="/" page-title="Home" exact>
          <h1>Welcome to Acme</h1>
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
<!doctype html>
<html lang="en">
  <head>
    <title>About Us — Acme Docs</title>
  </head>
  <body>
    <header>
      <nav>...</nav>
    </header>
    <main>
      <n-content>
        <section>
          <h1>About Us</h1>
          <p>We build fast, HTML-first web applications.</p>
        </section>
      </n-content>
    </main>
  </body>
</html>
```


### Content-include

Use `<n-content>` inside reusable HTML fragments or micro-pages fetched by [`<n-content-include>`](/components/n-content-include) to keep the primary markup clearly delineated without adding an extra CSS layout container.

#### `/pages/dashboard.html`

```html
<section class="dashboard-grid">
  <aside class="sidebar">
    <n-content-include src="/partials/release-notes.html"></n-content-include>
  </aside>
  <div class="workspace">
    <!-- Dashboard content -->
  </div>
</section>
```

#### `/partials/release-notes.html`

```html
<n-content>
  <article class="release-card">
    <h2>What's New</h2>
    <ul>
      <li>Faster route transitions</li>
      <li>Improved markdown syntax highlighting</li>
    </ul>
  </article>
</n-content>
```


### View-prompt

Pair `<n-content>` with [`<n-view-prompt>`](/components/n-view-prompt) when building multi-step onboarding or guided flows where each step is authored as its own HTML file and loaded via `content-src`.

#### `/index.html`

```html
<n-views>
  <n-view path="/onboarding" page-title="Get Started">
    <n-view-prompt
      path="/step-1"
      page-title="Choose a Plan"
      content-src="/onboarding/step-1.html"
    ></n-view-prompt>
    <n-view-prompt
      path="/step-2"
      page-title="Confirm Details"
      content-src="/onboarding/step-2.html"
    ></n-view-prompt>
  </n-view>
</n-views>
```

#### `/onboarding/step-1.html`

```html
<n-content>
  <section class="step-panel">
    <h2>Step 1: Choose Your Plan</h2>
    <p>Select the tier that fits your team's workflow.</p>
  </section>
</n-content>
```



## Slots

| Slot | Description                                                                  |
| ---- | ---------------------------------------------------------------------------- |
|      | Primary page content to render and prioritize during remote HTML navigation. |


----------------------------------------------

NENT v0.10.11 - Copyright 2022 [all rights reserved]
