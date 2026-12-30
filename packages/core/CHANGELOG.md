# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [1.1.0](https://github.com/nent/nent/compare/v1.0.0...v1.1.0) (2026-12-30)

### Bug Fixes

- **core:** keep data, actions and audio state in sync ([b255622](https://github.com/nent/nent/commit/b255622eccccc2a9854efccbaf926d907fe4df3c))

### Features

- **n-video:** support YouTube, Vimeo and any other player ([40bf357](https://github.com/nent/nent/commit/40bf3576ac38c71d2bb2ef481cbc02a4e42c4f2c))

# [1.0.0](https://github.com/nent/nent/compare/v0.11.1...v1.0.0) (2026-12-30)

### Bug Fixes

- **content:** block all data: URLs in live-examples sanitizer ([f657c21](https://github.com/nent/nent/commit/f657c219fda102a87b8a96262552ca6d89304439))
- **content:** sanitize live-examples via inert template without DOM XSS ([f9e1270](https://github.com/nent/nent/commit/f9e127052b2a99866c52b8fbb593d68caafeba3e)), closes [#5](https://github.com/nent/nent/issues/5)
- **core:** pass additional arguments to call-method ([4f8badc](https://github.com/nent/nent/commit/4f8badc73d3a97eade0203411283fcf997c23e8d))
- **core:** prevent prototype-polluting handler lookups in store ([4cd8a90](https://github.com/nent/nent/commit/4cd8a9098d883c3bd6adfc2dee8668a2fa2b7c13)), closes [#6](https://github.com/nent/nent/issues/6)
- **core:** resolve CodeQL DOM XSS alerts and Code Quality findings ([41c650c](https://github.com/nent/nent/commit/41c650c174fe4d599c1e1a6fd65dd9ee1ae4fd20)), closes [#3](https://github.com/nent/nent/issues/3) [#4](https://github.com/nent/nent/issues/4)
- **core:** wait for the navigation before showing not-found ([f348034](https://github.com/nent/nent/commit/f348034fcf56f02ccbe1167bd2cddf99f299beb8))
- **docs:** deduplicate post-merge skip links, styles, and regenerated readmes ([a6a28a0](https://github.com/nent/nent/commit/a6a28a04670d34579c51a8eed70724f5bde5808a))

### Features

- **content:** add opt-in live HTML example previews to n-content-markdown ([8e9d8f8](https://github.com/nent/nent/commit/8e9d8f81adf0bb53d55804260306700360ecf281))
- **routing:** announce route changes and manage focus and OG tags ([a5a4ead](https://github.com/nent/nent/commit/a5a4ead5bea42e1ec0b841a14df17e70c0fe384d))

### Performance Improvements

- **content:** deduplicate repeater fetches and add cache-items ([f9fd0e2](https://github.com/nent/nent/commit/f9fd0e24b4104a837b4540c9b940af313ce38563))
- **core:** lazy-load expression evaluator and optimize hot paths ([b713b33](https://github.com/nent/nent/commit/b713b33bcd0509c95b822f8bd3d2319cf555e645))
- **core:** replace @stencil/store with tree-shakeable store ([90a8303](https://github.com/nent/nent/commit/90a83030cd2354fdedb9f12a5d6ab776fc698a41))

## [0.11.1](https://github.com/nent/nent/compare/v0.11.0...v0.11.1) (2026-12-24)

### Bug Fixes

- **🐛:** handle updates during renders & refresh views without entering ([fa14fb7](https://github.com/nent/nent/commit/fa14fb7d6e05e4c81054513cb3f210ae6af8b129))
- **🐛:** resolve view & markdown content when data is enabled late ([913c818](https://github.com/nent/nent/commit/913c818c8b83c4de13f280ce5db67f495629566c))

# [0.11.0](https://github.com/nent/nent/compare/v0.10.12...v0.11.0) (2026-12-23)

### Bug Fixes

- **core:** resolve open audio, routing and link issues ([4ae4ecc](https://github.com/nent/nent/commit/4ae4ecc9b9460107ad0df3c9da50481bf24c3d41))

### Features

- **core:** use display contents for layout-neutral elements ([88eb93e](https://github.com/nent/nent/commit/88eb93e70789d764ff4b6ab04fcc8427c24b4577))

### BREAKING CHANGES

- **core:** n-app and n-views need display: block in page styles to
  have a size, background or padding.

## [0.10.12](https://github.com/nent/nent/compare/v0.10.11...v0.10.12) (2026-12-23)

### Bug Fixes

- **🐛:** evaluate content when data is enabled late ([1fe86b5](https://github.com/nent/nent/commit/1fe86b52eaeecd0ae816f3de7d6c6f26d3f3e9a5))
- **core:** run the elements call-method action ([972f79f](https://github.com/nent/nent/commit/972f79fdc82a4c5de30ff747ff0ba0e531d93115))
- **core:** send route-change-finish once per navigation ([a824260](https://github.com/nent/nent/commit/a824260a210adcb803ac2753fab209ac4dda14b5))
- **deps:** replace expr-eval with expr-eval-fork ([86959db](https://github.com/nent/nent/commit/86959db8421c21cf5c58377eca40a03ff5c11f27))

## [0.10.11](https://github.com/nent/nent/compare/v0.10.10...v0.10.11) (2026-12-23)

**Note:** Version bump only for package @nent/core

## [0.10.10](https://github.com/nent/nent/compare/v0.10.9...v0.10.10) (2026-12-23)

### Bug Fixes

- **deps:** update jsonata, howler and mermaid ([fbe6284](https://github.com/nent/nent/commit/fbe62844071f3bfa326cbf8151d77b912b6baaf3))

## [0.10.9](https://github.com/nent/nent/compare/v0.10.8...v0.10.9) (2026-12-22)

### Bug Fixes

- audio data merge bug ([20bc91a](https://github.com/nent/nent/commit/20bc91acfe4f4dff309525787d63c0e3a6e2c954))
- **core:** fix action lifecycle, custom app provider binding, and dynamic routing ([44d74a4](https://github.com/nent/nent/commit/44d74a45616648975e8b0379357d5e348c827606))
- **core:** fix emitter wildcards, provider casing, token concurrency, and remote slot ([7420661](https://github.com/nent/nent/commit/74206611f56771a435138c39f676b37549b913de))
- **core:** limit ambient type discovery ([4b8de28](https://github.com/nent/nent/commit/4b8de28110e0fe4764c3e3b19152acbc8c9d2266))
- correct documentation headers and update sass configuration ([a454a8e](https://github.com/nent/nent/commit/a454a8e8ec59fb144cfe700edc650e90fc2d9884))
- **data:** escape token values rendered as html ([74b187f](https://github.com/nent/nent/commit/74b187fb16e23a8bbef78650815ece1ba86e27a1))
- **docs:** add comprehensive component usage guides and mermaid support for markdown ([b417ec9](https://github.com/nent/nent/commit/b417ec96d3e8b13be3212fc31c2efa381ad9fdec))
- fix ESM/CJS compatibility for rollup-plugin-visualizer and update jest/workflow versions ([d89b33a](https://github.com/nent/nent/commit/d89b33ac765f82f110ee7ba973f43a9a6522bc6c))
- fix late-router-init race in ViewLinkList and exclude spec files from build ([598c9b3](https://github.com/nent/nent/commit/598c9b3b89ee66a1da001fc897a561dfbe9d1ef1))
- fix test assertions for jest@29 and atomic deduplication for content-reference ([59a8eb3](https://github.com/nent/nent/commit/59a8eb3be4dc6f3f18b93924ba152805396f6dfd))
- **router:** fixed the robots link tag updating logic ([#441](https://github.com/nent/nent/issues/441)) ([d3252c8](https://github.com/nent/nent/commit/d3252c8029a23c86a69f891d99d6b3b908bb2cfd))
- **routing:** keep other routes when a view is removed ([00279ef](https://github.com/nent/nent/commit/00279efe776b25052610f73aa7fddaf815ac72b7))
- **tooling:** fix CLI ESM path, CI Node version, ESLint 9, Jest v29, and docs build ([7b4a432](https://github.com/nent/nent/commit/7b4a4329941b682457a7fc5a27bc07d28e6a15d7))
- update test assertions and fix timing issues for jest@29 compatibility ([66f3e77](https://github.com/nent/nent/commit/66f3e77ecd1ff9c906f3da87c895712da4728442))
- yield in ViewLinkList.componentWillRender to fix n-view init race ([85cb8e1](https://github.com/nent/nent/commit/85cb8e18bce481146d8902de0e3558f539e2696d))

### Features

- **core:** add configurable runtime CDN versions and lazy worker loading ([90e9023](https://github.com/nent/nent/commit/90e90234d922987bc3ef83829252076b103624a7))
- **routing:** add tree mode to n-view-link-list and bubble link clicks ([fad2a4c](https://github.com/nent/nent/commit/fad2a4cea52b7f79fd69df6c5c0dc5df6c778732))
- **video:** migrate video player integration and demos to Video.js 10 ([d50abec](https://github.com/nent/nent/commit/d50abec0e4deb1154e82312bf5328a60ae89e9a0))

### BREAKING CHANGES

- **data:** Token values are escaped when rendered in page content.
  Use triple braces, {{{provider:key}}}, to render trusted HTML.

## [0.10.8](https://github.com/nent/nent/compare/v0.10.7...v0.10.8) (2022-08-09)

**Note:** Version bump only for package @nent/core

## [0.10.7](https://github.com/nent/nent/compare/v0.10.6...v0.10.7) (2022-08-04)

### Bug Fixes

- **🔧:** update to the vscode extension ([9704676](https://github.com/nent/nent/commit/970467632aa489a02a1260033d1a2220aceabc7f))

### Reverts

- **🔙:** removed 'not found' title change ([d164c96](https://github.com/nent/nent/commit/d164c967e4f7f4745e698d6be4418b90a2bc8b5c))

## [0.10.6](https://github.com/nent/nent/compare/v0.10.5...v0.10.6) (2022-08-02)

### Bug Fixes

- **🔧:** updated versions on web-workers to force a new hash ([8786f1d](https://github.com/nent/nent/commit/8786f1d0832c4ba5d6e5302ba89cf705abf7cbb5))

## [0.10.5](https://github.com/nent/nent/compare/v0.10.3...v0.10.5) (2022-08-02)

**Note:** Version bump only for package @nent/core

## [0.10.4](https://github.com/nent/nent/compare/v0.10.3...v0.10.4) (2022-08-02)

**Note:** Version bump only for package @nent/core

## [0.10.3](https://github.com/nent/nent/compare/v0.10.2...v0.10.3) (2022-06-29)

### Bug Fixes

- **template:** dedented the graphql query to fix ([432b054](https://github.com/nent/nent/commit/432b0543409561e77f482302940063809dbca75b))

## [0.10.2](https://github.com/nent/nent/compare/v0.10.1...v0.10.2) (2022-06-22)

**Note:** Version bump only for package @nent/core

## [0.10.1](https://github.com/nent/nent/compare/v0.10.0...v0.10.1) (2022-06-06)

**Note:** Version bump only for package @nent/core

## [0.10.0](https://github.com/nent/nent/compare/v0.9.11...v0.10.0) (2022-06-06)

### Features

- initial n-view-detect component implementation
  ([#333](https://github.com/nent/nent/issues/333))
  ([6df7cba](https://github.com/nent/nent/commit/6df7cba5069687dc4a2d9eee01bfad1013687d84))

## [0.9.11](https://github.com/nent/nent/compare/v0.9.10...v0.9.11) (2022-06-02)

**Note:** Version bump only for package @nent/core

## [0.9.10](https://github.com/nent/nent/compare/v0.9.9...v0.9.10) (2022-06-02)

### Bug Fixes

- reverted stencil/core ([24d12fa](https://github.com/nent/nent/commit/24d12fa10ab1e31ce673fc02ff16391830a8fb2a))

## [0.9.9](https://github.com/nent/nent/compare/v0.9.8...v0.9.9) (2022-06-02)

### Bug Fixes

- dependency bug in 9.8 ([ba57f18](https://github.com/nent/nent/commit/ba57f189313583ebd69a4490d874ce0f344e64f8))

## [0.9.8](https://github.com/nent/nent/compare/v0.9.7...v0.9.8) (2022-06-02)

**Note:** Version bump only for package @nent/core

## [0.9.7](https://github.com/nent/nent/compare/v0.9.6...v0.9.7) (2022-06-02)

**Note:** Version bump only for package @nent/core

## [0.9.6](https://github.com/nent/nent/compare/v0.9.5...v0.9.6) (2022-06-02)

**Note:** Version bump only for package @nent/core

## 0.9.5 (2022-06-02)

**Note:** Version bump only for package @nent/core

## 0.9.4 (2022-06-01)

**Note:** Version bump only for package @nent/core

## 0.9.3 (2022-06-01)

**Note:** Version bump only for package @nent/core

## 0.9.2 (2022-05-11)

**Note:** Version bump only for package @nent/core

## 0.9.1 (2022-05-10)

**Note:** Version bump only for package @nent/core

## 0.9.0 (2022-04-15)

**Note:** Version bump only for package @nent/core

## 0.8.18 (2022-04-14)

**Note:** Version bump only for package @nent/core

## 0.8.17 (2022-04-13)

**Note:** Version bump only for package @nent/core

## 0.8.16 (2022-04-13)

### Features

- **✨:** added graphql support to n-content-template ([32405cf](https://github.com/nent/nent/commit/32405cf9f2c2afbcc13b4d082103e0c2be88abc0))

## 0.8.15 (2022-04-13)

### Features

- **✨:** added the ability to use JSON for HTML and Markdown content ([1186e42](https://github.com/nent/nent/commit/1186e4270cd6bf3eafc4c9dd04dd533898f25804))

## 0.8.14 (2022-04-05)

### Bug Fixes

- **🔧:** moved getAction's data resolution to an awaitable format ([c3dea79](https://github.com/nent/nent/commit/c3dea79a96f864ed2f4e9f945bc2199b7ebbeb89))

## 0.8.13 (2022-04-02)

### Bug Fixes

- **🔧:** removed automatic stripping of the trailing slash ([23fbc02](https://github.com/nent/nent/commit/23fbc02454239a07174b3a1b8bae0b54e4213b0c))

## 0.8.12 (2022-03-22)

**Note:** Version bump only for package @nent/core

## 0.8.11 (2022-02-18)

**Note:** Version bump only for package @nent/core

## 0.8.10 (2022-02-16)

### Bug Fixes

- **🔧:** preserved querystring on history replace ([2446ed4](https://github.com/nent/nent/commit/2446ed446b1c79f56a10a75663a059eced5e3e4f))

## 0.8.9 (2022-02-09)

### Bug Fixes

- **🔧:** fix the n-view-link-next title ([3906512](https://github.com/nent/nent/commit/39065120addabdacdc58fd02cbacf5a6b496b884))

## 0.8.8 (2022-02-09)

**Note:** Version bump only for package @nent/core

## 0.8.7 (2022-02-09)

### Bug Fixes

- **🔧:** added mutex to handle concurrency issues in content-ref ([f07a0b5](https://github.com/nent/nent/commit/f07a0b5ae61a9f87dde7680b90cac21defd22e8b))

## 0.8.6 (2022-02-09)

**Note:** Version bump only for package @nent/core

## 0.8.5 (2022-02-02)

**Note:** Version bump only for package @nent/core

## 0.8.4 (2022-01-27)

**Note:** Version bump only for package @nent/core

## 0.8.3 (2022-01-27)

**Note:** Version bump only for package @nent/core

## 0.8.2 (2022-01-26)

### Features

- **✨:** added token support for action data values ([f7418f2](https://github.com/nent/nent/commit/f7418f21cb9652c49fa990704b4c68305034268b))

## 0.8.1 (2022-01-26)

**Note:** Version bump only for package @nent/core

## 0.8.0 (2022-01-26)

**Note:** Version bump only for package @nent/core

## 0.7.8 (2021-10-06)

**Note:** Version bump only for package @nent/core

## 0.7.7 (2021-10-05)

**Note:** Version bump only for package @nent/core

## 0.7.6 (2021-10-05)

### Features

- **✨:** exposed valid and getAction now respects when to provide expression
  functionality ([ddbbadc](https://github.com/nent/nent/commit/ddbbadcea3c5bde799d254f84187c26479a9082f))

## 0.7.5 (2021-10-05)

**Note:** Version bump only for package @nent/core

## 0.7.4 (2021-10-05)

### Bug Fixes

- **🔧:** set content-include to default to NOT resolve tokens ([9aff232](https://github.com/nent/nent/commit/9aff23216135c9020033795a5d55e10f3849e172))

## 0.7.3 (2021-10-04)

### Bug Fixes

- **🔧:** fixed the audio-bug where the action listener was initialized before
  howler is loaded ([2744858](https://github.com/nent/nent/commit/2744858f09cf17cf93df504d48e8b5e6fdeaf7d6))

## 0.7.2 (2021-09-30)

**Note:** Version bump only for package @nent/core

## 0.7.1 (2021-09-29)

**Note:** Version bump only for package @nent/core

## 0.7.0 (2021-09-29)

### Features

- **✨:** added the ability to publish draft releases ([05cd94d](https://github.com/nent/nent/commit/05cd94d6f1ec1e111c10c8d16cd80a6c84c9bfbf))

## 0.6.18 (2021-09-29)

**Note:** Version bump only for package @nent/core
