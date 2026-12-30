# Developer Guide

This guide covers everything you need to develop, test, document, and release **NENT**. For contribution etiquette and pull request guidelines, see [CONTRIBUTING.md](./CONTRIBUTING.md).

---

## 1. Repository Layout

NENT is a Yarn Workspaces monorepo managed with Lerna (`lerna.json`):

```text
nent/
├── packages/
│   ├── core/            # @nent/core — 40 Stencil v4 Web Components & runtime services
│   └── create/          # @nent/create — `npm create @nent` starter scaffolding CLI
├── tools/
│   ├── docs/            # @nent/docs — nent.dev documentation & live demo site (built with NENT)
│   ├── vscode/          # nent — VS Code extension (HTML custom data + snippets)
│   └── gcp/             # CORS config helper scripts for GCP static hosting
├── examples/
│   └── basic/           # Standalone HTML example loading @nent/core from jsDelivr
├── docs/                # Gitignored build output served locally & deployed to GitHub Pages
└── .github/workflows/   # CI, npm publishing, GitHub Pages, CodeQL, diagram automation
```

### Workspaces

Defined in root `package.json`:

| Workspace | Package Name | Shortcut | Purpose |
| :--- | :--- | :--- | :--- |
| `packages/core` | `@nent/core` | `yarn core` | Core Web Components library published to npm |
| `packages/create` | `@nent/create` | `yarn creator` | Project initializer CLI published to npm |
| `tools/docs` | `@nent/docs` | `yarn docs` | Documentation site & interactive examples |
| `tools/vscode` | `nent` | `yarn vscode` | VS Code HTML autocomplete & snippets extension |

---

## 2. Architecture (`@nent/core`)

### Stencil v4 Web Components

All 40 custom elements (`n-*`) live under `packages/core/src/components/<tag>/` and are compiled by Stencil (`packages/core/stencil.config.ts`) into:

- **Lazy-loaded dist** (`dist/nent/nent.esm.js` + per-component entry chunks) — tiny initial loader; each element downloads only when rendered.
- **Custom elements bundle** (`dist/components/`) — tree-shakeable ESM exports.
- **Generated docs & metadata** — per-component `readme.md`, `dist/components.json`, `dist/nent.html-data.json`, and Rollup bundle visualizer (`dist/stats.html`).

### Opt-In Subsystems & Shared State

Subsystems activate automatically when their tag is placed in HTML and coordinate loosely through two primitives:

1. **Feature-flag & subsystem stores (`@stencil/store`)**:
   - `packages/core/src/services/common/state.ts` (`commonState`): tracks `debug`, `analyticsEnabled`, `dataEnabled`, `elementsEnabled`, `routingEnabled`, `audioEnabled`.
   - Subsystem stores such as `services/data/state.ts` (`dataState`), `components/n-views/services/state.ts` (`routingState`), and `components/n-audio/services/state.ts` (`audioState`).
2. **Dual Pub/Sub Buses (`packages/core/src/services/actions/index.ts`)**:
   - `actionBus` — command requests emitted by `<n-action>` / `<n-action-activator>` (or externally via `nent:actions` DOM CustomEvents bridged by `<n-app>`).
   - `eventBus` — notifications emitted by subsystems (bridged out to the DOM as `nent:events` by `<n-app>`).
   - Both use the custom `EventEmitter` in `packages/core/src/services/common/emitter.ts` supporting exact listeners, global `'*'`, and prefix wildcards (`'prefix.*'` / `'prefix*'`).

### Service Layer (`packages/core/src/services/`)

- **`common/`** — `EventEmitter`, `commonState`, `CommonStateSubscriber`, logging, mutex, promise/string/value utilities, and `cdn.ts` (CDN version validation and script URL resolution).
- **`actions/`** — `actionBus`, `eventBus`, `ActionService` (form validation, predicate evaluation, token resolution, action emission).
- **`data/`** — Data provider registry (`factory.ts`), `{{provider:key.prop?default}}` interpolation (`tokens.ts`), predicate/expression evaluation (`expressions.ts`), reactive `n-show-when` / `n-hide-when` / `n-class-when` / `n-value-from` DOM attributes (`elements.ts`), and Web Workers (`evaluate.worker.ts`, `jsonata.worker.ts`).
- **`content/`** — Remote HTML/JSON fetching (`remote.ts`), DOM replacement (`elements.ts`), and deduplicated script/style reference tracking (`references.ts`).

### Runtime CDN Dependencies & Web Workers

NENT intentionally **does not bundle** heavy optional libraries (`expr-eval-fork`, `jsonata`, `remarkable`, `mermaid`, `howler`, `@videojs/cdn`) into `@nent/core` so the core bundle stays lightweight:

- **Web Workers** (`evaluate.worker.ts`, `jsonata.worker.ts`, `remarkable.worker.ts`) are ~1–2 KB chunks that lazily call `importScripts(scriptSrc)` on first use and cache the loaded script in the worker thread.
- **Audio** (`<n-audio>`) loads Howler.js via `<n-content-reference>` only when `<n-audio>` is present and enabled.
- **End-user version & URL control**: `packages/core/src/services/common/cdn.ts` resolves every CDN script URL with strict semver/tag validation (`/^[0-9A-Za-z._-]+$/`) and supports full `*-src` URL overrides for self-hosting or custom bundle paths:

| Library | Default Version | App / Component Attributes |
| :--- | :--- | :--- |
| `expr-eval-fork` | `3.0.3` | `<n-data expr-eval-version="..." expr-eval-src="...">` |
| `jsonata` | `2.3.3` | `<n-data jsonata-version="..." jsonata-src="...">` (overridable per element on `<n-content-markdown>`, `<n-content-repeat>`, `<n-content-include>`, `<n-content-template>`) |
| `remarkable` | `2.0.1` | `<n-content-markdown remarkable-version="..." remarkable-src="...">` |
| `mermaid` | `11.17.2` | `<n-content-markdown mermaid-version="..." mermaid-src="...">` |
| `howler` | `2.2.4` | `<n-audio howler-version="..." howler-src="...">` |
| `@videojs/cdn` | `10.10.0` | `<n-video videojs-version="..." videojs-skin="..." videojs-src="...">` |

- **Worker mocks in tests**: Jest runs in Node without browser Web Workers, so each `.worker.ts` has a sibling `__mocks__/*.worker.ts` backed by the npm package installed in `packages/core/package.json`. Keep worker signatures and default versions in sync with their mocks and `packages/core/package.json`.

---

## 3. Prerequisites & Local Development

### Prerequisites

- **Node.js**: `22.x` LTS (recommended `>= 22.15.0` due to `glob-parent@7`; see [Troubleshooting](#8-troubleshooting--gotchas) if running `22.14.x`).
- **Yarn**: `1.x` (Classic Yarn).

### Install Dependencies

```bash
yarn install
```

### Start Local Development (`@nent/core` + `@nent/docs`)

```bash
yarn start
```

This runs `start:core` and `start:docs` in parallel:
- Builds `@nent/core`, copies its `dist/` and component docs into `./docs/`, and watches `packages/core/src` for TypeScript/TSX changes.
- Compiles `@nent/docs` (Stencil + Sass + PostCSS/PurgeCSS), watches `tools/docs/src`, and serves the live documentation & demo site at **`http://localhost:3002`**.

### Useful Development Commands

```bash
# Run core or docs individually
yarn start:core               # Build & watch @nent/core
yarn start:docs               # Watch & serve @nent/docs at http://localhost:3002
yarn watch:core               # Watch @nent/core without initial build
yarn serve                    # Serve already-built ./docs on port 3002

# Scaffold a new Stencil component in @nent/core
yarn core run new

# Full production builds
yarn build                    # Clean, format, build @nent/core, then build @nent/docs
yarn build:core               # Build @nent/core + regenerate readmes & VS Code data
yarn build:docs               # Build @nent/docs into ./docs
yarn build:ssg                # Build @nent/core + prerendered @nent/docs

# Local Docker preview of built ./docs (serves on http://localhost:8181)
yarn docker:build
yarn docker:run
```

---

## 4. Testing, Linting & Formatting

### Unit Tests

`@nent/core` uses Stencil's Jest spec runner (`packages/core/package.json`):

```bash
yarn test                     # Run all spec tests with coverage (stencil test --spec --coverage)
yarn core run test:watch      # Watch mode for active development
```

To run a single spec file quickly:

```bash
yarn core run stencil test --spec -- src/services/data/tokens.spec.ts
```

Coverage reports are written to `packages/core/coverage/` (gitignored) and uploaded to Coveralls on `main`.

### Linting & Formatting

- **ESLint 9** flat config lives in `eslint.config.js` (loading `@stencil/eslint-plugin` asynchronously for ESM compatibility).
- **Prettier** settings live in `.prettierrc.js` (single quotes, no semicolons, 2-space indent, trailing commas).

```bash
yarn lint                     # Lint packages/core/src/**/*.{ts,tsx}
yarn format                   # Auto-fix ESLint issues in packages/core/src/**/*.{ts,tsx}
```

### Git Hooks & Commit Conventions

Husky hooks in `.husky/` enforce quality checks automatically:

- **`commit-msg`**: Runs `commitlint` against `commitlint.config.js` (`@commitlint/config-conventional`). Allowed types: `build`, `chore`, `ci`, `docs`, `feat`, `fix`, `perf`, `refactor`, `revert`, `style`, `test`, `release`.
- **`pre-push`**: Runs `yarn build:core`, `yarn lint`, and `yarn test` before pushing.

---

## 5. Element Documentation Workflow

Every component's documentation is generated from source and rendered both on GitHub and live at `https://nent.dev/components/<tag>`:

1. **Component JSDoc (`packages/core/src/components/<tag>/*.tsx`)**:
   - Document the class description, every `@Prop()`, `@Event()`, `@Method()`, and every `<slot>` (`@slot - ...` for default slot, `@slot name - ...` for named slots).
   - Use literal default values on `@Prop()` (e.g., `'2.0.1'`) so Stencil renders clean defaults in generated tables.
2. **Usage Examples (`packages/core/src/components/<tag>/usage/*.md`)**:
   - Every element has a `usage/` folder containing one or more `.md` files (e.g., `basic.md`, `cdn-versions.md`).
   - Stencil automatically injects each file as a `### <Filename>` section under `## Usage` inside the component's `readme.md`. Write a brief explanation + fenced ` ```html ` snippet without a top-level `#` heading.
3. **Interactive Guide Pages (`tools/docs/src/pages/`)**:
   - Narrative guides and live interactive demos live under `tools/docs/src/pages/<subsystem>/`.
   - When adding or changing element attributes or behavior, update both the component's JSDoc + `usage/*.md` **and** the relevant guide page under `tools/docs/src/pages/`.
4. **Regenerating Artifacts**:
   - Never hand-edit below `<!-- Auto Generated Below -->` in any component `readme.md`.
   - Run `yarn build:core` after doc/prop changes. The build runs:
     - `stencil build --docs-readme --dist` → updates `packages/core/src/components/*/readme.md` and `packages/core/src/components.d.ts`.
     - `node .build` (`packages/core/.build/readme.js` & `vsdocs.js`) → cleans markdown union pipes and updates `tools/vscode/nent.html-data.json` with doc/source links.
     - `npm run copy` → copies `dist/` and component readmes into `./docs/`.

---

## 6. Examples & Companion Packages

### Basic Example (`examples/basic`)

A standalone static HTML application demonstrating routing, dark mode, partial pages, and Markdown using `@nent/core` via CDN:

```bash
cd examples/basic
yarn install
yarn dev                      # Builds to dist/ and launches live-server with watch
# or
yarn serve                    # Builds once and serves dist/
```

> **macOS note:** `examples/basic/package.json` uses GNU `cp -ru ... -t dist`. On macOS BSD `cp`, either install GNU `coreutils` (`gcp`) or copy `public/*` and `src/*` into `dist/` and run `npx live-server dist --entry-file=index.html`.

### Project Initializer (`packages/create` / `@nent/create`)

Scaffolds a new NENT app from `packages/create/templates/default` via `npm create @nent my-app`.

- Entry point: `packages/create/src/cli.js` (ESM, `"type": "module"`).
- To test locally without publishing:

```bash
node packages/create/src/cli.js
```

### VS Code Extension (`tools/vscode`)

Provides HTML tag/attribute IntelliSense (`tools/vscode/nent.html-data.json`) and snippets (`tools/vscode/snippets/snippets.code-snippets`):

```bash
yarn build:core               # Regenerates tools/vscode/nent.html-data.json from @nent/core
yarn vscode:build             # Packages a .vsix into tools/vscode/dist/ via vsce
yarn workspace nent run publish
```

---

## 7. CI/CD & Release Process

### GitHub Actions Workflows (`.github/workflows/`)

| Workflow | Trigger | What It Does |
| :--- | :--- | :--- |
| `test.yml` | Pull requests | Runs `yarn lint`, `yarn build`, and `yarn test` on Node `22.x`. |
| `main.yml` | Push to `main` touching `packages/core/**` or `packages/create/**`, or manual `workflow_dispatch` (`patch`/`minor`/`major`/`from-package`) | 1. **Tests**: `yarn lint` + `yarn test` + Coveralls upload.<br>2. **Version**: `yarn lerna version [increment] --yes` commits and tags the new version.<br>3. **Publish @nent/core** and **Publish @nent/create**: run in parallel, and skip a version that is already on npm.<br>4. **Artifact Metadata** (optional): SLSA build provenance attestation (`actions/attest-build-provenance@v4`), and GitHub Organization Linked Artifacts storage record upload (`POST /orgs/nent/artifacts/metadata/storage-record`).<br>5. **Publish Docs**, after `@nent/core`: `yarn build` and deploys `./docs` to GitHub Pages. |
| `docs.yml` | Manual `workflow_dispatch` | Rebuilds `./docs` and deploys to GitHub Pages without publishing npm packages. |
| `announce.yml` | GitHub Release `published` | Posts release announcement. |
| `codeql.yml` | Push / PR / schedule | GitHub CodeQL static security analysis. |
| `diagram.yml` | Push to `main` / manual | Updates root `diagram.svg` repo visualizer. |

### Publishing & Canary Testing

- **Standard release**: Merge to `main` (for changes under `packages/core/**` or `packages/create/**`) to publish a version determined from the conventional commits: `fix` → patch, `feat` → minor, and `BREAKING CHANGE:` footers → minor until `1.0.0` (to graduate `0.x` to `1.0.0`, trigger the **`main`** workflow manually and choose `major`). Or trigger the **`main`** workflow manually in GitHub Actions and choose `patch`, `minor`, or `major`.
- **Retrying a failed publish**: The version commit and tag are pushed *before* publishing to npm. `@nent/core` and `@nent/create` are published separately, so one can fail without the other. Fix the cause, then run the **`main`** workflow manually with `from-package`. It publishes only what npm does not have yet. npm can take several minutes to show a new version, so wait for the packages that did publish before you retry.
- **Artifact provenance & Linked Artifacts metadata**: After a package is published, `.github/scripts/publish-artifact-metadata.mjs` waits for the new version to show up, fetches its tarball from `registry.npmjs.org`, verifies its `sha512` integrity, computes its `sha256` digest, attests SLSA build provenance via `actions/attest-build-provenance@v4`, and registers the storage record with GitHub's Organization Artifact Metadata API (`POST /orgs/nent/artifacts/metadata/storage-record`). These steps are optional: if one fails, the packages and the docs are still published, so check the run for warnings.
- **npm authentication**: The workflow supports [trusted publishing](https://docs.npmjs.com/trusted-publishers). On npmjs.com, add a GitHub Actions trusted publisher to both `@nent/core` and `@nent/create` with repository `nent/nent` and workflow `main.yml`. Without it, the `NPM_PUBLISH` token is used.
- **Required secrets**: `NPM_PUBLISH` (npm publish token, unless using trusted publishing) and `GH_PAT` (GitHub token with push/tag permissions for Lerna).
- **Release notes**: The docs page `/releases` shows the hand-written notes in `tools/docs/src/pages/releases/1.0.md`, followed by every version in the root `CHANGELOG.md`. The docs build generates that history, so new versions appear without extra work.
- **Canary publish** (maintainer local test):

```bash
yarn publish:test             # Runs: lerna publish bump --canary --preid beta --yes
```

- **Pre-publish sync**: `prebuild:core` automatically copies root `README.md` into `packages/core/README.md` so the npm package page stays in sync with the repository README.

---

## 8. Troubleshooting & Gotchas

- **`glob-parent@7.0.0: The engine "node" is incompatible` on `yarn install`**: Upgrade to Node `>= 22.15.0`, or run `yarn install --ignore-engines`.
- **`Please install supported versions of dev dependencies ... jest-cli@29`**: Stencil v4's integrated test runner requires `jest` and `jest-cli` to both be on major version `29.x`. Do not upgrade `jest-cli` to `30.x` independently while using Stencil's Jest runner.
- **`Cannot find type definition file for 'parse-path'`**: Workspace `tsconfig.json` files (`packages/core/tsconfig.json`, `tools/docs/tsconfig.json`) explicitly set `"types": [...]` so TypeScript does not auto-discover broken ambient `@types/*` packages in `node_modules`.
- **`.stencil/.build/` untracked logs**: Running `yarn build:core` writes Stencil optimizer logs under `packages/core/.stencil/.build/`. Clean untracked build logs before committing if needed (`git clean -f packages/core/.stencil/.build/`).
- **Why `tools/docs/stencil.config.ts` does not use `tailwindcss` directly**: `@nent/docs` imports Bootstrap 5 in `tools/docs/src/index.scss` and uses `@stencil/postcss` with `@fullhuman/postcss-purgecss`.
