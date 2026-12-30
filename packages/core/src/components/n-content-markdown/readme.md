# N-CONTENT-MARKDOWN

`<n-content-markdown>` converts Markdown into HTML directly in the browser using [Remarkable](https://github.com/jonschlinkert/remarkable) running inside a Web Worker. Author documentation, blog posts, release notes, or help articles inline or in standalone `.md` files—or pull Markdown fields from a JSON API—without a build-time static site generator.

## Key Concepts

- **Three content sources**:
  - **Inline Markdown**: Omit `src` and place a child `<script type="text/markdown">` element inside `<n-content-markdown>`. Leading indentation is automatically stripped so your HTML stays readable.
  - **Remote Markdown**: Set `src` to fetch a `.md` file (supporting data tokens in the URL when [`<n-data>`](/components/n-data) is active).
  - **JSON API extraction**: Combine `src` with a [JSONata](https://try.jsonata.org) `json` expression to extract a Markdown field from a JSON payload.
- **Remarkable runtime & defaults**: Remarkable is loaded on demand at runtime from jsDelivr CDN (pinned via `remarkable-version`, default `'2.0.1'`, or self-hosted via `remarkable-src`). It runs with `html`, `typographer`, `breaks`, and `linkify` enabled, and automatically adds `target="_blank" rel="noopener noreferrer"` to external `http(s)://` links.
- **Styling, PrismJS & Mermaid diagrams**: No CSS is bundled, so rendered HTML inherits your site's typography inside `<div class="rendered-content">`. If [PrismJS](https://prismjs.com) is available on `window.Prism` (for example, loaded via [`<n-content-reference>`](/components/n-content-reference)), fenced code blocks are highlighted automatically after each render. Fenced `mermaid` blocks are also rendered on demand via Mermaid (loaded from jsDelivr CDN using `mermaid-version`, default `'11.17.2'`, or `mermaid-src`) and automatically re-render when [`<n-app>`](/components/n-app) switches dark mode.
- **Caching, routing & data reactivity**: Rendered output is cached per source key unless `no-cache` or `resolve-tokens` is enabled. Internal links are captured by [`<n-views>`](/components/n-views), and [`<n-elements>`](/components/n-elements) attributes inside rendered HTML are resolved automatically.

## Related

- [`<n-content-reference>`](/components/n-content-reference) — Lazy-load PrismJS CSS and JS for syntax highlighting.
- [`<n-content-include>`](/components/n-content-include) — Fetch and inject raw HTML fragments.
- [`<n-content-template>`](/components/n-content-template) — Interpolate structured JSON or GraphQL data into HTML.
- [Content Guide](/content) & [Data Guide](/data)

<!-- Auto Generated Below -->


## Overview

This element converts markdown text to HTML. It can render
from an inline-template or from a remote source.

## Usage

### CDN Versions

Control which CDN version or self-hosted script URL provides Remarkable, JSONata, and Mermaid at runtime:

- `remarkable-version` (default `'2.0.1'`) / `remarkable-src` — Markdown renderer loaded in a Web Worker.
- `jsonata-version` (default `'2.3.3'`) / `jsonata-src` — Used with `json` to extract Markdown from a JSON response (inherits defaults from [`<n-data>`](/components/n-data)).
- `mermaid-version` (default `'11.17.2'`) / `mermaid-src` — Loaded on demand when rendered Markdown contains fenced `mermaid` diagram blocks.

#### Pinning CDN Versions

```html
<n-content-markdown
  src="/api/article.json"
  json="article.bodyMarkdown"
  remarkable-version="2.0.1"
  jsonata-version="2.3.3"
  mermaid-version="11.17.2"
></n-content-markdown>
```

#### Custom / Self-Hosted Script URLs

```html
<n-content-markdown
  src="/api/article.json"
  json="article.bodyMarkdown"
  remarkable-src="/vendor/remarkable/remarkable.min.js"
  jsonata-src="/vendor/jsonata/jsonata.min.js"
  mermaid-src="/vendor/mermaid/mermaid.min.js"
></n-content-markdown>
```


### Data Tokens

Add `resolve-tokens` when [`<n-data>`](/components/n-data) is active to interpolate data tokens directly inside inline or remote Markdown and automatically re-render when provider values change.

#### Inline Markdown with Data Tokens

```html
<n-data>
  <n-data-session></n-data-session>
</n-data>

<n-content-markdown resolve-tokens>
  <script type="text/markdown">
    # Welcome back, **{{session:name?Guest}}**

    Your current workspace is `{{session:workspace?default}}`.
  </script>
</n-content-markdown>
```

#### Dynamic Remote URL with `when` Guard

Pair a tokenized `src` with `when` so the file is only fetched once the required token has a value:

```html
<n-content-markdown
  src="/docs/{{session:locale}}/welcome.md"
  when="{{session:locale}}"
  resolve-tokens
></n-content-markdown>
```


### Inline

Embed Markdown directly inside an HTML page using a child `<script type="text/markdown">` tag (omit `src`). Leading whitespace is stripped automatically, external links open in a new tab with `rel="noopener noreferrer"`, and inline HTML is supported.

```html live
<!-- Omit `src` when providing inline markdown -->
<n-content-markdown>
  <script type="text/markdown">
    ### Getting Started

    Write **bold**, _italic_, and [external links](https://example.com) directly in HTML.

    - Automatic typographer quotes & line breaks
    - Auto-linked URLs like https://nent.dev
    - Inline HTML tags such as <kbd>Cmd</kbd> + <kbd>K</kbd> work out of the box
  </script>
</n-content-markdown>
```


### Live Examples

Add `live-examples` to `<n-content-markdown>` to render fenced `html live` code blocks as working live previews directly above their syntax-highlighted source code—ideal for interactive component documentation and style guides.

```html
<n-content-markdown live-examples src="/docs/button.md"></n-content-markdown>
```

Inside your Markdown file, tag standalone HTML examples with `html live`:

````markdown
```html live
<button type="button" class="btn btn-primary">Try Me</button>
```
````


### Mermaid Diagrams

Fenced `mermaid` code blocks inside Markdown are automatically converted into themed SVG diagrams by lazy-loading [Mermaid](https://mermaid.js.org/) at runtime (only when a `mermaid` block is present). Diagrams also re-render automatically when `<n-app-theme>` toggles dark/light mode.

````html
<n-content-markdown>
  <script type="text/markdown">
    ## Request Flow

    ```mermaid
    flowchart LR
      Browser --> NENT["<n-views>"]
      NENT --> View["<n-view content-src>"]
      View --> Markdown["<n-content-markdown>"]
    ```
  </script>
</n-content-markdown>
````


### Remote

Set `src` to fetch and render a remote `.md` file. Combine with `defer-load` to avoid fetching off-screen or inactive route content upfront, or add `no-cache` when you want updates on every data or route change.

```html
<n-content-markdown src="/docs/changelog.md"></n-content-markdown>
```

#### Lazy-Loading Inside a Route View

When nested inside [`<n-view>`](/components/n-view) or [`<n-view-prompt>`](/components/n-view-prompt), `defer-load` is removed automatically when the route activates.

```html
<n-views>
  <n-view path="/guide" page-title="Guide">
    <n-content-markdown
      src="/docs/guide.md"
      defer-load
    ></n-content-markdown>
  </n-view>
</n-views>
```

#### Triggering a Deferred Load Programmatically

Remove `defer-load` from JavaScript to start fetching on demand:

```html
<n-content-markdown
  id="release-notes"
  src="/docs/release-notes.md"
  defer-load
></n-content-markdown>

<script>
  document
    .querySelector('#release-notes')
    .removeAttribute('defer-load')
</script>
```


### Syntax Highlighting

Pair `<n-content-markdown>` with [`<n-content-reference>`](/components/n-content-reference) to load [PrismJS](https://prismjs.com) CSS and JavaScript on demand. Whenever `window.Prism` is present, `<n-content-markdown>` automatically calls `Prism.highlightAllUnder()` on its rendered output.

````html
<n-content-reference
  style-src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/themes/prism-tomorrow.min.css"
  script-src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/prism.min.js"
></n-content-reference>

<n-content-markdown>
  <script type="text/markdown">
    ## Example Snippet

    ```html
    <n-content-include src="/partials/banner.html"></n-content-include>
    ```
  </script>
</n-content-markdown>
````



## Properties

| Property            | Attribute            | Description                                                                                                                                                                     | Type                                                 | Default     |
| ------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ----------- |
| `deferLoad`         | `defer-load`         | If set, disables auto-rendering of this instance. To fetch the contents change to false or remove attribute.                                                                    | `boolean`                                            | `false`     |
| `json`              | `json`               | The JSONata expression to select the markdown from a json response. see <https://try.jsonata.org> for more info.                                                                | `string`, `undefined`                                | `undefined` |
| `jsonataSrc`        | `jsonata-src`        | Custom script URL for `jsonata` when using the `json` filter. Overrides `jsonata-version` and `<n-data jsonata-src>`. Useful for self-hosting or custom CDN/bundle paths.       | `string`, `undefined`                                | `undefined` |
| `jsonataVersion`    | `jsonata-version`    | The version of `jsonata` to load at runtime from jsDelivr CDN when using the `json` filter. Falls back to `<n-data jsonata-version>` or `'2.3.3'`. Overridden by `jsonata-src`. | `string`, `undefined`                                | `undefined` |
| `liveExamples`      | `live-examples`      | When enabled, fenced `html live` code blocks render a live HTML preview container (`.live-example`) directly above their syntax-highlighted source code.                        | `boolean`                                            | `false`     |
| `mermaidSrc`        | `mermaid-src`        | Custom script URL for `mermaid` when markdown contains fenced `mermaid` diagram blocks (overrides `mermaid-version`). Useful for self-hosting.                                  | `string`, `undefined`                                | `undefined` |
| `mermaidVersion`    | `mermaid-version`    | The version of `mermaid` to load at runtime from jsDelivr CDN when markdown contains fenced `mermaid` diagram blocks. Overridden by `mermaid-src`.                              | `string`                                             | `'11.17.2'` |
| `mode`              | `mode`               | Cross Origin Mode                                                                                                                                                               | `"cors"`, `"navigate"`, `"no-cors"`, `"same-origin"` | `'cors'`    |
| `noCache`           | `no-cache`           | Force render with data & route changes.                                                                                                                                         | `boolean`                                            | `false`     |
| `remarkableSrc`     | `remarkable-src`     | Custom script URL for `remarkable` (overrides `remarkable-version`). Useful for self-hosting or custom CDN/bundle paths.                                                        | `string`, `undefined`                                | `undefined` |
| `remarkableVersion` | `remarkable-version` | The version of `remarkable` to load at runtime from jsDelivr CDN for rendering markdown. Overridden by `remarkable-src`.                                                        | `string`                                             | `'2.0.1'`   |
| `resolveTokens`     | `resolve-tokens`     | Before rendering HTML, replace any data-tokens with their resolved values. This also commands this element to re-render its HTML for data-changes. This can affect performance. | `boolean`                                            | `false`     |
| `src`               | `src`                | Remote Template URL                                                                                                                                                             | `string`, `undefined`                                | `undefined` |
| `when`              | `when`               | A data-token predicate to advise this element when to render (useful if used in a dynamic route or if tokens are used in the 'src' attribute)                                   | `string`, `undefined`                                | `undefined` |


----------------------------------------------

NENT v1.0.0 - Copyright 2022 [all rights reserved]
