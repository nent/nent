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
