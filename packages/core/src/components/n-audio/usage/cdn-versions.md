Pin a specific runtime jsDelivr CDN version of Howler.js using `howler-version` (default `'2.2.4'`), or point to a self-hosted or custom CDN bundle with `howler-src` (which overrides `howler-version`) for offline apps or strict Content Security Policies.

```html
<!-- Pin a specific Howler.js version from jsDelivr -->
<n-audio howler-version="2.2.4"></n-audio>
```

```html
<!-- Load a self-hosted Howler.js build (overrides howler-version) -->
<n-audio howler-src="/vendor/howler/howler.core.min.js"></n-audio>
```
