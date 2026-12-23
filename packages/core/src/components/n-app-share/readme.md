# N-APP-SHARE

The `<n-app-share>` element wraps any button, icon, or label to invoke the browser's native [Web Share API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Share_API) on click. Users can share a page headline, summary text, and URL directly to OS share targets such as Messages, Mail, AirDrop, or installed mobile apps.

## How It Works

- **Automatic Fallbacks**: If `headline` is omitted, `<n-app-share>` uses `document.title`. If `url` is omitted, it reads `<link rel="canonical">` when present, falling back to `document.location.href`.
- **Safe Graceful Degradation**: The Web Share API requires a secure context (HTTPS) and user activation, and is not supported in every desktop browser. When `navigator.share` is unavailable, clicking `<n-app-share>` is a safe no-op that will not throw. For browsers without native share support, feature-detect `'share' in navigator` to hide the trigger or fall back to copying the link to the clipboard.
- **Programmatic Sharing**: Call `element.share({ title, text, url })` from JavaScript to override the element's attributes dynamically at share time.
- **Dynamic Tokens**: When rendered inside a token-resolving container such as [`<n-view resolve-tokens>`](/components/n-view) or [`<n-content-template>`](/components/n-content-template), `headline`, `text`, and `url` can be populated from route parameters or data providers.

**Related:** [`<n-app>`](/components/n-app) · [`<n-view>`](/components/n-view) · [`<n-content-template>`](/components/n-content-template) · [Data Guide](/data)

<!-- Auto Generated Below -->


## Overview

This element leverages the browser's Web Share API
to share a title, text, and URL using native share targets.

## Usage

### Basic

Wrap any button or label inside `<n-app-share>` with explicit `headline`, `text`, and `url` attributes to open the device's native share sheet when clicked.

```html live
<n-app-share
  headline="Check out NENT"
  text="Functional web components to super-charge your HTML."
  url="https://nent.dev"
>
  <button type="button" class="btn btn-sm btn-primary">Share this page</button>
</n-app-share>
```


### Dynamic-route-data

Place `<n-app-share>` inside a token-resolving [`<n-view resolve-tokens>`](/components/n-view) to populate `headline`, `text`, and `url` from route parameters or data providers, or call the `share(data)` method programmatically to share dynamic items from a list.

```html
<!-- Declarative dynamic route URL via resolve-tokens -->
<n-view path="/articles/:slug" page-title="Article" resolve-tokens>
  <n-app-share
    headline="Article: {{route:slug}}"
    text="Read {{route:slug}} on Acme Blog"
    url="https://example.com/articles/{{route:slug}}"
  >
    <button type="button">Share Article</button>
  </n-app-share>
</n-view>

<!-- Programmatic override with the share() method -->
<n-app-share id="dynamic-share"></n-app-share>
<button id="share-invite" type="button">Share Invite Link</button>

<script>
  const shareEl = document.getElementById('dynamic-share')
  document.getElementById('share-invite').addEventListener('click', () => {
    shareEl.share({
      title: 'Join our workspace',
      text: 'Use my invite link to join the team.',
      url: `${window.location.origin}/invite?code=TEAM42`,
    })
  })
</script>
```


### Icon-trigger

Omit `headline` and `url` to automatically share the current page's `document.title` and canonical (or current) URL. Place an SVG icon inside the default slot for a compact header or article toolbar button.

```html
<n-app-share
  class="icon-share-btn"
  text="Thought you might enjoy this article."
  title="Share this page"
  aria-label="Share this page"
>
  <button type="button" aria-label="Share">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      aria-hidden="true"
    >
      <circle cx="18" cy="5" r="3"></circle>
      <circle cx="6" cy="12" r="3"></circle>
      <circle cx="18" cy="19" r="3"></circle>
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
    </svg>
    <span>Share</span>
  </button>
</n-app-share>
```


### Styling-and-fallback

Style `<n-app-share>` directly as an inline-flex host element, and progressively enhance unsupported desktop browsers by falling back to `navigator.clipboard.writeText()` (or hiding the button) when `navigator.share` is unavailable.

```html
<style>
  .share-chip {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.45rem 0.9rem;
    border: 1px solid #cbd5e1;
    border-radius: 999px;
    background: #f8fafc;
    font: inherit;
  }

  .share-chip:hover {
    background: #e2e8f0;
  }

  .share-chip:focus-visible {
    outline: 2px solid #2563eb;
    outline-offset: 2px;
  }
</style>

<n-app-share
  id="page-share"
  class="share-chip"
  role="button"
  tabindex="0"
  headline="NENT Documentation"
  text="Declarative HTML web components."
>
  <span id="share-label">Share</span>
</n-app-share>

<script>
  const shareEl = document.getElementById('page-share')
  const label = document.getElementById('share-label')

  // Provide a clipboard fallback on desktop browsers without navigator.share
  if (!navigator.share) {
    label.textContent = 'Copy Link'
    shareEl.addEventListener('click', async () => {
      await navigator.clipboard?.writeText(shareEl.url || window.location.href)
      label.textContent = 'Copied!'
      setTimeout(() => (label.textContent = 'Copy Link'), 2000)
    })
  }
</script>
```



## Properties

| Property   | Attribute  | Description                                                                               | Type                  | Default     |
| ---------- | ---------- | ----------------------------------------------------------------------------------------- | --------------------- | ----------- |
| `headline` | `headline` | Title or headline for the shared content. Falls back to `document.title` when omitted.    | `string \| undefined` | `undefined` |
| `text`     | `text`     | Descriptive text body for the shared content.                                             | `string \| undefined` | `undefined` |
| `url`      | `url`      | The URL to share. Defaults to the page's canonical link or current location when omitted. | `string \| undefined` | `undefined` |


## Methods

### `share(data?: { title?: string; text?: string; url?: string; } | null) => Promise<void>`

Programmatically invoke the Web Share API with optional overrides.

#### Parameters

| Name   | Type                                                                                                           | Description                                                                           |
| ------ | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `data` | `{ title?: string \| undefined; text?: string \| undefined; url?: string \| undefined; } \| null \| undefined` | - Optional share payload overriding the element's headline, text, and url properties. |

#### Returns

Type: `Promise<void>`




## Slots

| Slot | Description                                                                           |
| ---- | ------------------------------------------------------------------------------------- |
|      | Trigger content (such as a button, icon, or label) that invokes sharing when clicked. |


----------------------------------------------

NENT v0.10.11 - Copyright 2022 [all rights reserved]
