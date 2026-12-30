Place a YouTube or Vimeo embed inside `<n-video>`. Its time drives `<n-presentation>`, and the `video` actions control it, the same as any other player. No extra scripts are loaded.

```html
<n-elements></n-elements>
<n-presentation>
  <n-video>
    <iframe
      width="560"
      height="315"
      src="https://www.youtube.com/embed/aqz-KE-bpKQ"
      title="Big Buck Bunny"
      allow="autoplay; encrypted-media; picture-in-picture"
      allowfullscreen
    ></iframe>
  </n-video>

  <div hidden n-in-time="3" n-out-time="6">
    <p>This content appears from 3 to 6 seconds.</p>
  </div>
</n-presentation>
```

For Vimeo, use its embed URL:

```html
<n-video>
  <iframe
    width="560"
    height="315"
    src="https://player.vimeo.com/video/32001208"
    title="Earth"
    allow="autoplay; fullscreen; picture-in-picture"
    allowfullscreen
  ></iframe>
</n-video>
```

Browsers can block a `play` action until the visitor interacts with the page or the player.
