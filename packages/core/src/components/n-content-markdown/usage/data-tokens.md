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
