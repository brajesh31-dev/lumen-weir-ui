# Verification

## Reproduce on a source checkout

Use Node.js 24 and an installed Chromium-compatible browser.

```sh
npm test
npm run build:pages
CHROMIUM_BIN=chromium npm run test:browser
```

On systems where the executable is named differently set `CHROMIUM_BIN` to its exact name or path. The browser test serves the built `site/` directory over localhost and does not use a public registry or the live Pages network.

## Assertions

| Gate | Evidence |
| --- | --- |
| Package contracts | 10 local tests: layout/entry checks; each of eight component archives installs and registers just its own tag; the umbrella registers all eight. |
| Browser | Nine routes in real Chromium: gallery and standalone demos; native inputs, disable state, package-independent component registration, keyboard behavior, mobile touch/cancel and 390 px layout. |
| Motion | Held-vs-tap splash intensity, metal moving before water, reversible in-flight gate, exact resting state, purge pressure-before-flow, threshold burst, pause/freeze and resume, no decorative motion in reduced mode. |
| Preview deployment | [Hosted Verify and deploy Pages run 49289040437](https://github.com/brajesh31-dev/lumen-weir-ui/actions/runs/49289040437) succeeded on `110de2ae96ef4cf5c592bc474c6200aefd6c8275`; [gallery](https://brajesh31-dev.github.io/lumen-weir-ui/) returned HTTP 200 during the documentation audit. This establishes the tested preview, not a package release. |

To save browser timing snapshots locally, set `LUMEN_MOTION_EVIDENCE` to a writable path outside the repo when running the browser test. It captures preloading, release peaks, settling, and reduced-motion frames. These are screenshots of interactions, not a benchmark or a cross-browser certification.

## Before a tagged release

Confirm the intended source revision, clean issue and pull request queues, security checks, unchanged past tags, repository license notices, downloadable artifacts, and package verification. Follow [release phases](../PHASES.md). Report Pages, GitHub Releases, GitHub Packages, and npm separately in [distribution](DISTRIBUTION.md).
