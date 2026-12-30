# NENT: Web Application Elements

![MIT](https://badgen.net/github/license/nent/nent?icon=github)
![ts](https://badgen.net/badge/icon/typescript?icon=typescript&label)
[![webnamespaces.org](https://badgen.net/badge/webnamespaces.org/n-*)](https://webnamespaces.org)
[![npm](https://badgen.net/npm/v/@nent/core?icon)](https://www.npmjs.com/package/@nent/core)
[![coverall](https://badgen.net/coveralls/c/github/nent/nent?icon=codecov)](https://coveralls.io/github/nent/nent)
[![jsdeliver](https://data.jsdelivr.com/v1/package/npm/@nent/core/badge)](https://www.jsdelivr.com/package/npm/@nent/core)
[![codacy](https://app.codacy.com/project/badge/Grade/8e52f7ee9e654e87bd569b83f79578f4)](https://app.codacy.com/project/badge/Grade/8e52f7ee9e654e87bd569b83f79578f4)
[![coverage](https://github.com/nent/nent/actions/workflows/main.yml/badge.svg)](https://github.com/nent/nent/actions/workflows/main.yml)
[![open-collective](https://opencollective.com/nent/tiers/badge.svg)](https://opencollective.com/nent)

![NENT](https://files.nent.dev/assets/logo-white-bg.png)

NENT is a set of Web Components that enables designers and developers to add rich application functionality directly to static HTML. No framework, no build process, just declarative custom elements.

> **NENT 1.0 is stable.** Breaking changes only come with a new major version. Upgrading from an earlier version? Read the [release notes](https://nent.dev/releases) first.

## Why use NENT?

NENT is a lightweight, lazy-loaded library that brings routing, data binding, dynamic content, actions, and media orchestration to static HTML pages. Drop in a single `<script>` tag and add elements where you need functionality—within the semantics of HTML.

## Declared Functionality

Each element encapsulates a focused feature and is lazy-loaded only when rendered, so you never pull in an entire framework or unused dependencies.

Declarative applications are:

* Easy to understand and reason about
* Easy to maintain, with reduced side-effects
* Deterministic and testable with static analysis
* Approachable to a wide range of skill levels
* FUN! HTML as it was meant to be.

### Element Groups

Elements are named and grouped by subsystem. Opt-in system elements unlock shared services that automatically enhance other elements (for example, adding `<n-data>` enables `{{provider:key}}` token resolution and conditional predicates across routing, actions, and content).

#### App: `<n-app>`, `<n-app-*>`

Application-level elements with no required dependencies:

* App console logging and DOM event bridging (`nent:actions` / `nent:events`)
* Theme detection & dark/light mode control (`<n-app-theme>`, `<n-app-theme-switch>`)
* Native Web Share integration (`<n-app-share>`)
* Analytics event forwarding (`<n-app-analytics>`) for page views, view times, and custom events

#### View Router: `<n-views>`, `<n-view-*>`, `<n-view>`

In-page routing and navigation elements with no required dependencies:

* Single Page Application routing & History API navigation
* Nested views, layouts, transitions, and 404 handling (`<n-view-not-found>`)
* Active-route detection (`<n-view-detect>`, `<n-view-link>`)
* Navigation lists for navbars, child menus, and breadcrumbs (`<n-view-link-list>`)
* Guided & conditional navigation (`<n-view-prompt>`, `<n-view-link-next>`, `<n-view-link-back>`)

#### Content: `<n-content>`, `<n-content-*>`

Independent elements for managing dynamic HTML and data-driven content:

* Remote HTML partials & prioritized content (`<n-content-include>`, `<n-content>`)
* Data-bound templates & repeating lists with JSONata filtering (`<n-content-template>`, `<n-content-repeat>`)
* Markdown rendering from inline scripts or remote sources (`<n-content-markdown>`)
* Conditional rendering, scroll reveals, and deduplicated asset loading (`<n-content-show>`, `<n-content-reveal>`, `<n-content-reference>`)

#### Actions: `<n-action>`, `<n-action-activator>`

Declarative commands and triggers:

* Declared actions with `data-*`, JSON script, form input, and token payloads
* Reactive activation on DOM events, render, route enter/exit, or presentation timestamps
* Extensible with custom async action listeners

#### Data: `<n-data>`, `<n-data-*>`

Optional data providers and expression engine:

* Session, localStorage, and consent-gated Cookie providers (`<n-data-session>`, `<n-data-storage>`, `<n-data-cookie>`)
* Token interpolation (`{{provider:key.prop?default}}`)
* Conditional predicate & expression evaluation via `expr-eval-fork`

#### Elements: `<n-elements>`

Optional DOM enhancement extension:

* Declarative DOM manipulation actions (`toggle-class`, `add-classes`, `remove-classes`, `set-attribute`, `remove-attribute`, `call-method`)
* Reactive HTML attributes on any element (`n-show-when`, `n-hide-when`, `n-class-when`, `n-value-from`)

#### Audio: `<n-audio>`, `<n-audio-*>`

Optional declarative audio orchestration powered by Howler.js:

* Background music queues, event sound effects, and voice-over tracks
* Route-driven loading/playback and global mute/enable switches (`<n-audio-switch>`)

#### Video & Presentations: `<n-video>`, `<n-video-switch>`, `<n-presentation-*>`

Optional media and timeline orchestration:

* Normalized timer events across HTML5 `<video>`, custom players, or standalone countdown timers (`<n-presentation-timer>`)
* Synchronized time-based action activation (`<n-presentation-action>`), timed element reveals (`n-in-time` / `n-out-time`), and automatic route progression (`next-after`)

## Get Started

Scaffold a new NENT starter project:

```bash
npm create @nent my-nent-app
```

Or add NENT directly to any existing HTML file.

## Installation

Add a single module script tag to your `<head>` and every `<n-*>` element is ready to use.

**The initial loader is under 1 KB!** Each component you use is lazy-loaded on demand.

> ℹ️ [Component Sizes](https://nent.dev/dist/stats.html)

### CDN

```html
<head>
  <script
    type="module"
    src="https://cdn.jsdelivr.net/npm/@nent/core/dist/nent/nent.esm.js"
  ></script>
</head>
```

### NPM

```bash
npm i @nent/core
# or
yarn add @nent/core
```

```html
<head>
  <script
    type="module"
    src="./node_modules/@nent/core/dist/nent/nent.esm.js"
  ></script>
</head>
```

### Runtime CDN Dependencies

Heavy optional libraries (`expr-eval-fork`, `jsonata`, `remarkable`, `mermaid`, `howler`, and Video.js 10 via `@videojs/cdn`) are **not bundled** into `@nent/core`—they are loaded at runtime from jsDelivr only when those features are used. You can pin specific versions or point to self-hosted bundles directly in HTML:

```html
<!-- Configure expr-eval-fork and app-wide jsonata defaults -->
<n-data
  expr-eval-version="3.0.3"
  jsonata-version="2.3.3"
></n-data>

<!-- Configure Remarkable and Mermaid (or override jsonata per element) -->
<n-content-markdown
  remarkable-version="2.0.1"
  mermaid-version="11.17.2"
  src="/content/post.md"
></n-content-markdown>

<!-- Configure Howler.js -->
<n-audio howler-version="2.2.4"></n-audio>

<!-- Configure Video.js 10 -->
<n-video videojs-version="10.10.0">
  <video-player>
    <video-skin>
      <video src="/media/intro.mp4" playsinline></video>
    </video-skin>
  </video-player>
</n-video>
```

Each also supports a full custom URL override (`expr-eval-src`, `jsonata-src`, `remarkable-src`, `mermaid-src`, `howler-src`, `videojs-src`) for self-hosting or custom CDN paths.

## Learn More & Documentation

* **Interactive Docs & Live Demo:** [nent.dev](https://nent.dev) (built as a NENT app!)
* **Element Reference & Examples:** Browse `packages/core/src/components/<tag>/readme.md` or [nent.dev/components](https://nent.dev/components)
* **VS Code Extension:** Install the **NENT** extension (`tools/vscode`) for HTML tag/attribute IntelliSense and snippets
* **Developer Guide:** See [DEVELOPER.md](./DEVELOPER.md) for monorepo architecture, local development, testing, documentation workflow, examples, and releases
* **Contributing:** See [CONTRIBUTING.md](./CONTRIBUTING.md)

[![Take the Tour](https://badgen.net/badge/Demo/NENT?color=purple)](https://nent.dev)

### Show your Love

If you use NENT and want to help spread the word, add a NENT badge to your README or site:

[![NENT](https://badgen.net/badge/Powered%20by/NENT/purple)](https://nent.dev)

```markdown
[![NENT](https://badgen.net/badge/Powered%20by/NENT/purple)](https://nent.dev)
```

```html
<a href="https://nent.dev" target="_blank" rel="noopener noreferrer">
  <img alt="Powered by NENT" src="https://badgen.net/badge/Powered%20by/NENT/purple" />
</a>
```

## Contact

If you like the idea, join us or give the repo a star!

[![github](https://badgen.net/badge/github/★?icon=github&color=purple)](https://github.com/nent/nent)
[![Twitter](https://badgen.net/badge/tweet/me?icon=twitter&color=purple)](https://twitter.com/NENT_dev)

## Attribution

### Built on the shoulders of giants

Thank you to the Ionic team and their fabulous [**Stencil.js** SDK](https://stenciljs.com) for making fast, standards-based Web Components a joy to build.

Thank you also to the creators and contributors of the open-source libraries used at runtime by NENT's optional elements:

* **expr-eval-fork**: [declarative expression parser](https://github.com/jorenbroekema/expr-eval) used by `<n-data>`
* **jsonata**: [declarative JSON query/filter/transformation](https://jsonata.org/) used by `<n-content-repeat>`, `<n-content-template>`, `<n-content-include>`, and `<n-content-markdown>`
* **howler**: [audio playback library](https://github.com/goldfire/howler.js) used by `<n-audio>`
* **remarkable**: [fast Markdown parser](https://github.com/jonschlinkert/remarkable) used by `<n-content-markdown>`
* **mermaid**: [diagram & flowchart renderer](https://mermaid.js.org/) lazy-loaded by `<n-content-markdown>` when `mermaid` blocks are present
* **Video.js 10**: [Web Components video player](https://videojs.org/) (`@videojs/cdn`) supported by `<n-video>`

[Release notes](https://nent.dev/releases) | [Changelog](./CHANGELOG.md)
