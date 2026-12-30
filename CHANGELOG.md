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
- **docs:** restore production build compatibility ([6ae68b4](https://github.com/nent/nent/commit/6ae68b4e1be7cbc0a68c9213efa4c410de5a4982))
- **docs:** show a titled page for unknown paths ([bf6b172](https://github.com/nent/nent/commit/bf6b1723e9757f62f0924e5e4536432832a214de))

### Documentation

- add the 1.0 release notes and full version history ([15361e0](https://github.com/nent/nent/commit/15361e012919bb6a272059f5933b92d7fe528bf9))

### Features

- **content:** add opt-in live HTML example previews to n-content-markdown ([8e9d8f8](https://github.com/nent/nent/commit/8e9d8f81adf0bb53d55804260306700360ecf281))
- **docs:** add pure-NENT component search, live previews, and fix action inputs ([b125867](https://github.com/nent/nent/commit/b1258676edf2cac52db0907ea16c5d706c7997e5))
- **docs:** clean up SEO head, optionalize onboarding, and add skip link ([07c3ff9](https://github.com/nent/nent/commit/07c3ff9af73da8551f9772ce72f21b1665eb293a))
- **routing:** announce route changes and manage focus and OG tags ([a5a4ead](https://github.com/nent/nent/commit/a5a4ead5bea42e1ec0b841a14df17e70c0fe384d))

### Performance Improvements

- **content:** deduplicate repeater fetches and add cache-items ([f9fd0e2](https://github.com/nent/nent/commit/f9fd0e24b4104a837b4540c9b940af313ce38563))
- **core:** lazy-load expression evaluator and optimize hot paths ([b713b33](https://github.com/nent/nent/commit/b713b33bcd0509c95b822f8bd3d2319cf555e645))
- **core:** replace @stencil/store with tree-shakeable store ([90a8303](https://github.com/nent/nent/commit/90a83030cd2354fdedb9f12a5d6ab776fc698a41))

### BREAKING CHANGES

- Expressions run on expr-eval-fork 3.0.3, which blocks
  prototype access and unregistered functions, and JSONata filters moved
  from 1.8.6 to 2.3.3.
- Prompts with a `when` condition only open by themselves
  once data is enabled. Add n-data to pages that use them.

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

### Bug Fixes

- **docs:** let new visitors read the home page straight away ([ed1a69f](https://github.com/nent/nent/commit/ed1a69f975f4d9e4ca1211492a152cd3d5d0d4cc))

### Features

- **docs:** add skip link and announce page changes ([9b070d0](https://github.com/nent/nent/commit/9b070d019492fa71ab03fde72b8e228661931ced))

## [0.10.10](https://github.com/nent/nent/compare/v0.10.9...v0.10.10) (2026-12-23)

### Bug Fixes

- **deps:** update jsonata, howler and mermaid ([fbe6284](https://github.com/nent/nent/commit/fbe62844071f3bfa326cbf8151d77b912b6baaf3))
- **docs:** serve index for deep paths ([e1267f7](https://github.com/nent/nent/commit/e1267f70abbd9197935359b1a97f615ecab2668e))

## [0.10.9](https://github.com/nent/nent/compare/v0.10.8...v0.10.9) (2026-12-22)

### Bug Fixes

- add second yield in ViewLinkList, exclude spec from tsconfig, add ESLint v9 flat config ([25fe512](https://github.com/nent/nent/commit/25fe512b9d77d2483a9867dfb9fdbfdb386bced2))
- audio data merge bug ([20bc91a](https://github.com/nent/nent/commit/20bc91acfe4f4dff309525787d63c0e3a6e2c954))
- **core:** fix action lifecycle, custom app provider binding, and dynamic routing ([44d74a4](https://github.com/nent/nent/commit/44d74a45616648975e8b0379357d5e348c827606))
- **core:** fix emitter wildcards, provider casing, token concurrency, and remote slot ([7420661](https://github.com/nent/nent/commit/74206611f56771a435138c39f676b37549b913de))
- **core:** limit ambient type discovery ([4b8de28](https://github.com/nent/nent/commit/4b8de28110e0fe4764c3e3b19152acbc8c9d2266))
- correct documentation headers and update sass configuration ([a454a8e](https://github.com/nent/nent/commit/a454a8e8ec59fb144cfe700edc650e90fc2d9884))
- **data:** escape token values rendered as html ([74b187f](https://github.com/nent/nent/commit/74b187fb16e23a8bbef78650815ece1ba86e27a1))
- **docs:** add comprehensive component usage guides and mermaid support for markdown ([b417ec9](https://github.com/nent/nent/commit/b417ec96d3e8b13be3212fc31c2efa381ad9fdec))
- **docs:** align icon-only hamburger button flush with content margin ([116e701](https://github.com/nent/nent/commit/116e7013b398e4b31173391c563e5446f11ec218))
- **docs:** deploy generated site to GitHub Pages ([e9d8f8f](https://github.com/nent/nent/commit/e9d8f8fdfd87a7f0a61c14d1afbded588e43076f))
- **docs:** remove ineffective custom domain artifact step ([f410079](https://github.com/nent/nent/commit/f410079aca74a0c4a5fe3a84c1d819fef37442df))
- **docs:** restore analytics custom-event logging and harden n-doc-log ([f6a54da](https://github.com/nent/nent/commit/f6a54dabc6b69ab57b0a124d5f0cafe552d9c111))
- **docs:** restore production build compatibility ([db18465](https://github.com/nent/nent/commit/db18465102a09535203832290dd77c6a8d1efc3e))
- **docs:** restore visible n-app-theme-switch input outside header ([bbc61dd](https://github.com/nent/nent/commit/bbc61dd7c1efdc08b7d88f7bba89508950a04873))
- **docs:** use supported Node version for Pages builds ([a718842](https://github.com/nent/nent/commit/a718842e2dc9b16a3cee623ef980af21dda85da4))
- fix ESM/CJS compatibility for rollup-plugin-visualizer and update jest/workflow versions ([d89b33a](https://github.com/nent/nent/commit/d89b33ac765f82f110ee7ba973f43a9a6522bc6c))
- fix late-router-init race in ViewLinkList and exclude spec files from build ([598c9b3](https://github.com/nent/nent/commit/598c9b3b89ee66a1da001fc897a561dfbe9d1ef1))
- fix test assertions for jest@29 and atomic deduplication for content-reference ([59a8eb3](https://github.com/nent/nent/commit/59a8eb3be4dc6f3f18b93924ba152805396f6dfd))
- replace deprecated source.unsplash.com/random URL ([ba7f4a9](https://github.com/nent/nent/commit/ba7f4a948397c9658b5ff2f7563df729029883bc))
- **router:** fixed the robots link tag updating logic ([#441](https://github.com/nent/nent/issues/441)) ([d3252c8](https://github.com/nent/nent/commit/d3252c8029a23c86a69f891d99d6b3b908bb2cfd))
- **routing:** keep other routes when a view is removed ([00279ef](https://github.com/nent/nent/commit/00279efe776b25052610f73aa7fddaf815ac72b7))
- **tooling:** fix CLI ESM path, CI Node version, ESLint 9, Jest v29, and docs build ([7b4a432](https://github.com/nent/nent/commit/7b4a4329941b682457a7fc5a27bc07d28e6a15d7))
- update test assertions and fix timing issues for jest@29 compatibility ([66f3e77](https://github.com/nent/nent/commit/66f3e77ecd1ff9c906f3da87c895712da4728442))
- yield in ViewLinkList.componentWillRender to fix n-view init race ([85cb8e1](https://github.com/nent/nent/commit/85cb8e18bce481146d8902de0e3558f539e2696d))

### Features

- **core:** add configurable runtime CDN versions and lazy worker loading ([90e9023](https://github.com/nent/nent/commit/90e90234d922987bc3ef83829252076b103624a7))
- **docs:** add pure-NENT hierarchical drawer menu using n-view-link-list ([17fd2a6](https://github.com/nent/nent/commit/17fd2a6c237774768dfd13f6768c21388c5104b4))
- **docs:** refresh documentation visual design, themes, and component explorer ([37fc5f9](https://github.com/nent/nent/commit/37fc5f9c94e384b45b795513e8653d748d4cf9f9))
- **routing:** add tree mode to n-view-link-list and bubble link clicks ([fad2a4c](https://github.com/nent/nent/commit/fad2a4cea52b7f79fd69df6c5c0dc5df6c778732))
- **video:** migrate video player integration and demos to Video.js 10 ([d50abec](https://github.com/nent/nent/commit/d50abec0e4deb1154e82312bf5328a60ae89e9a0))

### BREAKING CHANGES

- **data:** Token values are escaped when rendered in page content.
  Use triple braces, {{{provider:key}}}, to render trusted HTML.

## [0.10.8](https://github.com/nent/nent/compare/v0.10.7...v0.10.8) (2022-08-09)

**Note:** Version bump only for package nent-repo

## [0.10.7](https://github.com/nent/nent/compare/v0.10.6...v0.10.7) (2022-08-04)

### Bug Fixes

- **🔧:** update to the vscode extension ([9704676](https://github.com/nent/nent/commit/970467632aa489a02a1260033d1a2220aceabc7f))

### Reverts

- **🔙:** removed 'not found' title change ([d164c96](https://github.com/nent/nent/commit/d164c967e4f7f4745e698d6be4418b90a2bc8b5c))

## [0.10.6](https://github.com/nent/nent/compare/v0.10.5...v0.10.6) (2022-08-02)

### Bug Fixes

- **🔧:** updated versions on web-workers to force a new hash ([8786f1d](https://github.com/nent/nent/commit/8786f1d0832c4ba5d6e5302ba89cf705abf7cbb5))

## [0.10.5](https://github.com/nent/nent/compare/v0.10.3...v0.10.5) (2022-08-02)

**Note:** Version bump only for package nent-repo

## [0.10.4](https://github.com/nent/nent/compare/v0.10.3...v0.10.4) (2022-08-02)

**Note:** Version bump only for package nent-repo

## [0.10.3](https://github.com/nent/nent/compare/v0.10.2...v0.10.3) (2022-06-29)

### Bug Fixes

- **template:** dedented the graphql query to fix ([432b054](https://github.com/nent/nent/commit/432b0543409561e77f482302940063809dbca75b))

## [0.10.2](https://github.com/nent/nent/compare/v0.10.1...v0.10.2) (2022-06-22)

**Note:** Version bump only for package nent-repo

## [0.10.1](https://github.com/nent/nent/compare/v0.10.0...v0.10.1) (2022-06-06)

**Note:** Version bump only for package nent-repo

## [0.10.0](https://github.com/nent/nent/compare/v0.9.11...v0.10.0) (2022-06-06)

### Features

- initial n-view-detect component implementation
  ([#333](https://github.com/nent/nent/issues/333))
  ([6df7cba](https://github.com/nent/nent/commit/6df7cba5069687dc4a2d9eee01bfad1013687d84))

## [0.9.11](https://github.com/nent/nent/compare/v0.9.10...v0.9.11) (2022-06-02)

**Note:** Version bump only for package nent-repo

## [0.9.10](https://github.com/nent/nent/compare/v0.9.9...v0.9.10) (2022-06-02)

### Bug Fixes

- reverted stencil/core ([24d12fa](https://github.com/nent/nent/commit/24d12fa10ab1e31ce673fc02ff16391830a8fb2a))

## [0.9.9](https://github.com/nent/nent/compare/v0.9.8...v0.9.9) (2022-06-02)

### Bug Fixes

- dependency bug in 9.8 ([ba57f18](https://github.com/nent/nent/commit/ba57f189313583ebd69a4490d874ce0f344e64f8))

## [0.9.8](https://github.com/nent/nent/compare/v0.9.7...v0.9.8) (2022-06-02)

**Note:** Version bump only for package nent-repo

## [0.9.7](https://github.com/nent/nent/compare/v0.9.6...v0.9.7) (2022-06-02)

**Note:** Version bump only for package nent-repo

## [0.9.6](https://github.com/nent/nent/compare/v0.9.5...v0.9.6) (2022-06-02)

**Note:** Version bump only for package nent-repo

## 0.9.5 (2022-06-02)

**Note:** Version bump only for package nent-repo

## 0.9.4 (2022-06-01)

**Note:** Version bump only for package nent-repo

## 0.9.3 (2022-06-01)

**Note:** Version bump only for package nent-repo

## 0.9.2 (2022-05-11)

**Note:** Version bump only for package nent-repo

## 0.9.1 (2022-05-10)

**Note:** Version bump only for package nent-repo

## 0.9.0 (2022-04-15)

### Features

- added `n-views[not-found]`, which replaces the deprecated `n-view-not-found` component

## 0.8.18 (2022-04-14)

**Note:** Version bump only for package nent-repo

## 0.8.17 (2022-04-13)

### Features

- **n-view, n-view-prompt:** manage the meta robots tag
- **n-content-template:** GraphQL support
- **n-content-include, n-content-markdown:** JSONata filtering for remote HTML and Markdown served as JSON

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

### Features

- update the canonical link when the route changes

## 0.8.11 (2022-02-18)

**Note:** Version bump only for package nent-repo

## 0.8.10 (2022-02-16)

### Bug Fixes

- **🔧:** preserved querystring on history replace ([2446ed4](https://github.com/nent/nent/commit/2446ed446b1c79f56a10a75663a059eced5e3e4f))

## 0.8.9 (2022-02-09)

### Bug Fixes

- **🔧:** fix the n-view-link-next title ([3906512](https://github.com/nent/nent/commit/39065120addabdacdc58fd02cbacf5a6b496b884))

## 0.8.8 (2022-02-09)

**Note:** Version bump only for package nent-repo

## 0.8.7 (2022-02-09)

### Bug Fixes

- **🔧:** added mutex to handle concurrency issues in content-ref ([f07a0b5](https://github.com/nent/nent/commit/f07a0b5ae61a9f87dde7680b90cac21defd22e8b))

## 0.8.6 (2022-02-09)

**Note:** Version bump only for package nent-repo

## 0.8.5 (2022-02-02)

**Note:** Version bump only for package nent-repo

## 0.8.4 (2022-01-27)

**Note:** Version bump only for package nent-repo

## 0.8.3 (2022-01-27)

**Note:** Version bump only for package nent-repo

## 0.8.2 (2022-01-26)

### Features

- **✨:** added token support for action data values ([f7418f2](https://github.com/nent/nent/commit/f7418f21cb9652c49fa990704b4c68305034268b))

## 0.8.1 (2022-01-26)

**Note:** Version bump only for package nent-repo

## 0.8.0 (2022-01-26)

**Note:** Version bump only for package nent-repo

## 0.7.8 (2021-10-06)

**Note:** Version bump only for package nent-repo

## 0.7.7 (2021-10-05)

**Note:** Version bump only for package nent-repo

## 0.7.6 (2021-10-05)

### Features

- **✨:** exposed valid and getAction now respects when to provide expression
  functionality ([ddbbadc](https://github.com/nent/nent/commit/ddbbadcea3c5bde799d254f84187c26479a9082f))

## 0.7.5 (2021-10-05)

**Note:** Version bump only for package nent-repo

## 0.7.4 (2021-10-05)

### Bug Fixes

- **🔧:** set content-include to default to NOT resolve tokens ([9aff232](https://github.com/nent/nent/commit/9aff23216135c9020033795a5d55e10f3849e172))

## 0.7.3 (2021-10-04)

### Bug Fixes

- **🔧:** fixed the audio-bug where the action listener was initialized before
  howler is loaded ([2744858](https://github.com/nent/nent/commit/2744858f09cf17cf93df504d48e8b5e6fdeaf7d6))

## 0.7.2 (2021-09-30)

**Note:** Version bump only for package nent-repo

## 0.7.1 (2021-09-29)

**Note:** Version bump only for package nent-repo

## 0.7.0 (2021-09-29)

### Features

- **✨:** added the ability to publish draft releases ([05cd94d](https://github.com/nent/nent/commit/05cd94d6f1ec1e111c10c8d16cd80a6c84c9bfbf))

## 0.6.18 (2021-09-29)

**Note:** Version bump only for package nent-repo

## [0.6.17](https://github.com/nent/nent/compare/v0.6.16...v0.6.17) (2021-09-14)

### Bug Fixes

- fixed the routing bug introduced with route-change-start ([a97df24](https://github.com/nent/nent/commit/a97df24d507422fcee33c9b69d919103c4a19779))
- removed the double-listener for route-service ([e4b542b](https://github.com/nent/nent/commit/e4b542b2a99569a3a9d7fa6c774b05a404d5be08))
- another bug in the sw ([4326bf0](https://github.com/nent/nent/commit/4326bf064ca9a458a473bb27ad7377f6e775971c))
- removed debug statements and moved sw to cache-first ([f65e198](https://github.com/nent/nent/commit/f65e198ac5729165934e4ab9682640a0340701b6))

## [0.6.16](https://github.com/nent/nent/compare/v0.6.15...v0.6.16) (2021-09-11)

### Bug Fixes

- fixed audio-enabled bug and added storage awareness to the player ([5eda33c](https://github.com/nent/nent/commit/5eda33cc4ed28cc2560ec4f6a7600fb9bddf43f6))
- restored audio action functionality ([5b59938](https://github.com/nent/nent/commit/5b59938d7da0385ae9504e6392870f9c030a9282))
- restored on-exit event activation ([1153544](https://github.com/nent/nent/commit/115354435952237d0a852ccfe467b819928600d8))

## [0.6.15](https://github.com/nent/nent/compare/v0.6.14...v0.6.15) (2021-09-11)

### Bug Fixes

- restored npm create @nent functionality with basic sample ([4d0f15d](https://github.com/nent/nent/commit/4d0f15d61a6eff78564424eeca9cc224fe9a89ac))

## [0.6.14](https://github.com/nent/nent/compare/v0.6.13...v0.6.14) (2021-09-11)

**Note:** Version bump only for package nent-repo

## [0.6.13](https://github.com/nent/nent/compare/v0.6.12...v0.6.13) (2021-07-28)

### Bug Fixes

- converted presentation items to IActionElement ([17ce41e](https://github.com/nent/nent/commit/17ce41e39f5edff6ebfc9b2c7a4a0fc5b9f76f76))

### Features

- add 'when' to 'n-action' components (#216) ([2617e71](https://github.com/nent/nent/commit/2617e7142b8a80056709690a92e66b3e5b623abf))

## [0.6.12](https://github.com/nent/nent/compare/v0.6.11...v0.6.12) (2021-07-02)

**Note:** Version bump only for package nent-repo

## [0.6.11](https://github.com/nent/nent/compare/v0.6.10...v0.6.11) (2021-07-02)

**Note:** Version bump only for package nent-repo

## [0.6.10](https://github.com/nent/nent/compare/v0.6.9...v0.6.10) (2021-07-02)

**Note:** Version bump only for package nent-repo

## [0.6.9](https://github.com/nent/nent/compare/v0.6.8...v0.6.9) (2021-07-02)

### Bug Fixes

- restored the render function for the analytics component ([7ce508d](https://github.com/nent/nent/commit/7ce508d6d70aa66008926a8d036c6b706f5c3590))
- more service-worker issues ([aa2af5e](https://github.com/nent/nent/commit/aa2af5edfdeeade1cca470233e989a80b42f9674))
- service worker error fix with 3rd party scripts ([5af5d16](https://github.com/nent/nent/commit/5af5d167928eabcba08a60bcbb814a32aeb89bff))
- analytics was throwing errors ([a3bb88a](https://github.com/nent/nent/commit/a3bb88a849760775f1b1bffcc9d4c31b80ade722))

### Features

- added dark-mode icon display for use with the switch ([53cf181](https://github.com/nent/nent/commit/53cf18167538c0c8029aac7aeab873c78bb2bcd3))

## [0.6.8](https://github.com/nent/nent/compare/v0.6.7...v0.6.8) (2021-06-25)

### Bug Fixes

- test fixes ([5b3171f](https://github.com/nent/nent/commit/5b3171f60adffa92ce92231498679a822ce0692e))

## [0.6.7](https://github.com/nent/nent/compare/v0.6.6...v0.6.7) (2021-06-25)

### Bug Fixes

- fixed the hasToken function ([a48f891](https://github.com/nent/nent/commit/a48f89148139c5586ddea71ceccc57e0aa3f357a))

## [0.6.6](https://github.com/nent/nent/compare/v0.6.5...v0.6.6) (2021-06-25)

### Bug Fixes

- added error handling around howler ([a9591cd](https://github.com/nent/nent/commit/a9591cda226a39027ee497a7a63ad1ed49f9130c))

## [0.6.5](https://github.com/nent/nent/compare/v0.6.4...v0.6.5) (2021-06-25)

### Bug Fixes

- updated expression evaluation to always return unless debugging is enabled ([eaa324f](https://github.com/nent/nent/commit/eaa324f796921cf09e6c58300e48c95d774c6e9f))
- removed the event condition for loading audio as a data provider ([6df4b72](https://github.com/nent/nent/commit/6df4b724ac2f8af1a2e9feec36ba0bb3a7c78f91))
- fixed the dark-mode switch bug ([e47d79d](https://github.com/nent/nent/commit/e47d79d24735e43d9db41d13a753b3fb489bbfd1))
- moved views:start-delay and data:provider-timeout to seconds ([21c6452](https://github.com/nent/nent/commit/21c64526287c385b1e62f0e1a27710ad326e8d2b))
- fixed the dark-mode detection bug ([11b532c](https://github.com/nent/nent/commit/11b532cfce149fb7e37102ee50598e68e8c91a09))

### Features

- updated create-package to use vite ([1f3656b](https://github.com/nent/nent/commit/1f3656bc06f6513009a7001c4d9cf8f88e1b2ded))
- view-links - added link-class to target the inner anchor tag ([1bbc114](https://github.com/nent/nent/commit/1bbc114429f7c773e393cacab6d43948627af7e2))

### BREAKING CHANGES

- moved app-title to n-app from n-views ([1e28467](https://github.com/nent/nent/commit/1e28467aaf022832929d2f676e4d2a9c65e5fc4e))

## [0.6.4](https://github.com/nent/nent/compare/v0.6.3...v0.6.4) (2021-06-07)

### Bug Fixes

- fixed the 'this' issue on start ([c114ef3](https://github.com/nent/nent/commit/c114ef30f21dee5e655589451c053cffbd120cea))

## [0.6.3](https://github.com/nent/nent/compare/v0.6.2...v0.6.3) (2021-06-07)

### Bug Fixes

- fixed the page title if no page-title is declared on a route ([a433446](https://github.com/nent/nent/commit/a4334467b856b6653dd8607373357150c6a13a03))

## [0.6.2](https://github.com/nent/nent/compare/v0.6.1...v0.6.2) (2021-06-07)

### Bug Fixes

- fixed child path on view w/prompt child ([bbf605a](https://github.com/nent/nent/commit/bbf605acfbe65d9e241e6fd43d08d6d044fb58bb))
- fixed the provider-timeout to perform wait in intervals rather than a wholesale wait ([fb0b0c8](https://github.com/nent/nent/commit/fb0b0c8d6f85958c1575faa2caa9bf95248c53a4))

## [0.6.1](https://github.com/nent/nent/compare/v0.6.0...v0.6.1) (2021-06-03)

### Bug Fixes

- reverted route substitution logic ([529d77f](https://github.com/nent/nent/commit/529d77f6bec0417d94543fe7bb14fbf1347818b9))

## [0.6.0](https://github.com/nent/nent/compare/v0.5.10...v0.6.0) (2021-06-03)

### Features

- added start-delay to n-views for a delayed redirect (splash-screen effect) ([39da394](https://github.com/nent/nent/commit/39da39494d8d50fc64543f94b1049591e1ae7a6e))

## [0.5.10](https://github.com/nent/nent/compare/v0.5.9...v0.5.10) (2021-06-02)

**Note:** Version bump only for package nent-repo

## [0.5.9](https://github.com/nent/nent/compare/v0.5.8...v0.5.9) (2021-05-28)

### Bug Fixes

- updated content and view components to only update if they have to ([e04134d](https://github.com/nent/nent/commit/e04134decbf1d2fb2050292c3f724c47c269b379))

## [0.5.8](https://github.com/nent/nent/compare/v0.5.7...v0.5.8) (2021-05-28)

**Note:** Version bump only for package nent-repo

## [0.5.7](https://github.com/nent/nent/compare/v0.5.6...v0.5.7) (2021-05-28)

### Bug Fixes

- fixed jest test explorer ([074f1c2](https://github.com/nent/nent/commit/074f1c2f1cee3a329dfd24dc088a52bf0c0c35c0))

### Features

- updated action-activator ([a2d89f5](https://github.com/nent/nent/commit/a2d89f53b43c18c259b318fa750310463c8518e4))

## [0.5.6](https://github.com/nent/nent/compare/v0.5.5...v0.5.6) (2021-05-18)

### Features

- added nent-create package for boilerplate creation ([3c23784](https://github.com/nent/nent/commit/3c2378422b5a0b50fe003c27b03363d14b29ccf9))

## [0.5.5](https://github.com/nent/nent/compare/v0.5.4...v0.5.5) (2021-05-17)

**Note:** Version bump only for package nent-repo

## [0.5.4](https://github.com/nent/nent/compare/v0.5.3...v0.5.4) (2021-05-17)

**Note:** Version bump only for package nent-repo

## [0.5.3](https://github.com/nent/nent/compare/v0.5.2...v0.5.3) (2021-05-17)

### Bug Fixes

- remove 'src' content from views that aren't active ([02b7dd2](https://github.com/nent/nent/commit/02b7dd24a16ff347f071ca8cc61081379f90a5fc))
- trying to fix the service-worker for stats to show up ([fe80995](https://github.com/nent/nent/commit/fe80995c340b5d9db627cae560020d568483a1cf))

## [0.5.2](https://github.com/nent/nent/compare/v0.5.1...v0.5.2) (2021-04-28)

### Bug Fixes

- bugs: presentation calling start on video, elements not subscribed ([af08cf9](https://github.com/nent/nent/commit/af08cf9dc592ab5d480bbffcf8fee12baa5dd98c))

## [0.5.1](https://github.com/nent/nent/compare/v0.5.0...v0.5.1) (2021-04-27)

### Bug Fixes

- data-listener was not initialized ([c2a37a3](https://github.com/nent/nent/commit/c2a37a36c8a5ac1ca4eef630758ca3d4793400ef))

## [0.5.0](https://github.com/nent/nent/compare/v0.4.1...v0.5.0) (2021-04-27)

### Bug Fixes

- fixed the parent issue with next ([afd27e9](https://github.com/nent/nent/commit/afd27e981b042f26190066734a4300689b1f4a29))

### Features

- added back & next functionality to routing ([46d1ee3](https://github.com/nent/nent/commit/46d1ee36bee8473f6064eda44d89475ceb1e8b52))
- added validation to actions ([e3839ba](https://github.com/nent/nent/commit/e3839ba931cdc0979b1b2a4e754d437f49ee8fda))
- added presentation features ([a92d4b6](https://github.com/nent/nent/commit/a92d4b652e52e005aa2f90573e6d7911cffb3fca))

## [0.4.1](https://github.com/nent/nent/compare/v0.4.0...v0.4.1) (2021-04-07)

**Note:** Version bump only for package nent-repo

## [0.4.0](https://github.com/nent/nent/compare/v0.3.5...v0.4.0) (2021-04-07)

### Bug Fixes

- fixed audio discard and track refresh storing issue ([bcd1ee0](https://github.com/nent/nent/commit/bcd1ee073f5dd4558c17c3f082656ee742413231))
- resolved issue with actions in view-prompt not going away ([e080108](https://github.com/nent/nent/commit/e080108539a3cf2273fa2ab84fcf35d48720ab81))

### Features

- added sibling and child lists for view-link-list ([884585c](https://github.com/nent/nent/commit/884585c06cbff9641b3630a3e93cdd94cefb28b9))

### BREAKING CHANGES

- moved prompt timer actions to new n-presentation element ([b0aa28a](https://github.com/nent/nent/commit/b0aa28a3d2e114abb05876e09fa6684375de4eff))
- updated n-view-link attribute to path ([25fdfb6](https://github.com/nent/nent/commit/25fdfb6e17910a017cccf363e0106b0c4cf53e44))

## [0.3.5](https://github.com/nent/nent/compare/v0.3.4...v0.3.5) (2021-04-06)

**Note:** Version bump only for package nent-repo

## [0.3.4](https://github.com/nent/nent/compare/v0.3.3...v0.3.4) (2021-04-06)

**Note:** Version bump only for package nent-repo

## [0.3.3](https://github.com/nent/nent/compare/v0.3.2...v0.3.3) (2021-04-05)

### Bug Fixes

- add _redirects file to docs output ([4584d9d](https://github.com/nent/nent/commit/4584d9d8c9d0bb0a828c24cfbc4b8832125be9a6))

## [0.3.2](https://github.com/nent/nent/compare/v0.3.1...v0.3.2) (2021-04-01)

**Note:** Version bump only for package nent-repo

## [0.3.1](https://github.com/nent/nent/compare/v0.3.0...v0.3.1) (2021-03-31)

**Note:** Version bump only for package nent-repo

## [0.3.0](https://github.com/nent/nent/compare/v0.2.0...v0.3.0) (2021-03-31)

### Bug Fixes

- added data & route enabled handler to account for delayed enabling ([2610067](https://github.com/nent/nent/commit/26100678426840bdd3d8245d11ac6d03930e4d3b))
- update elements enabled if the action listener is removed ([953a108](https://github.com/nent/nent/commit/953a108995825108d6478d399a103dc63c1d8678))
- added resolution event for already included references to raise event in either case ([dc55854](https://github.com/nent/nent/commit/dc5585491409bdcd7bb1274d8257dc2a2e261fba))

### Features

- added multiple element-targeting for action-activator ([40e6dfa](https://github.com/nent/nent/commit/40e6dfae31a7478eeee3ba6285c45f6760430af1))

### BREAKING CHANGES

- views, view and view-prompt url-attributes renamed to path ([64acb41](https://github.com/nent/nent/commit/64acb414df3738e98dcee724614a400d561b1e3a))

## [0.2.0](https://github.com/nent/nent/compare/v0.1.2...v0.2.0) (2021-03-26)

### Features

- content-share enhancement ([e26ff1c](https://github.com/nent/nent/commit/e26ff1cf4f453a08c50114cfef4f7d466ce3008d))

### BREAKING CHANGES

- x-* to nent w/ n-* ([904b52c](https://github.com/nent/nent/commit/904b52c36d02299f3272643ebe2160ec4a94d9dc))

## [0.1.2](https://github.com/nent/nent/compare/v0.1.1...v0.1.2) (2021-03-24)

**Note:** Version bump only for package nent-repo

## 0.1.1 (2021-03-24)

First release.
