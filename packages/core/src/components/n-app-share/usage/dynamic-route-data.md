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
