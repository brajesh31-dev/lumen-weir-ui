# Architecture

## Top-level modules

Each instrument has a root-level directory containing a standalone `index.html`, a browser JavaScript module, its own package manifest, and a license. Loading one module registers one custom element. A component embeds its own styles and original SVG in an open Shadow DOM root. Host pages do not need a shared style sheet or an asset server to render a packaged control.

```text
index.html               gallery entry point
lumen-weir-ui.js         imports all eight standalone modules
weir/ … mesh/            independently packable controls and demos
scripts/build-pages.mjs  assembles relative-path static gallery
tests/                   package and Chromium verification
docs/                    integration, motion, and release material
```

The gallery style sheet frames the sample pages and never becomes a runtime requirement. Component demos use direct relative paths so the static build works below a project Pages prefix. The package `files` whitelist keeps galleries and test code out of tarballs.

## Data, semantics, art

```mermaid
flowchart TD
    Input[Keyboard or pointer] --> Native[Native control]
    Native --> State[Normalized component value]
    State --> Render[Readout and decorative SVG]
    State --> Event[Public change event]
    Host[Host property assignment] --> Render
```

1. The native element owns focus, keyboard and pointer behavior.
2. Its event normalizes input into the public value contract. Native interactions send a single composed custom event per user action except the timed purge, which reports completion/reset rather than each progress frame.
3. A render step updates the control state and visible readout; the SVG is decorative. Most instrument motion uses CSS transitions. Gate and purge use finite animation-frame choreography, with drawing driven by elapsed time and actual input.
4. Consumers may set properties directly. This updates the UI without emitting a synthetic user event. See the [API contract](API.md) for ranges, defaults and the dual float array.

## Build and release lines

Pages is built from the exact checked-out source. Repo documentation stays in GitHub; the Pages staging script copies the integration text and the API document alongside the demos. The packaging matrix tests the local archives separately from the hosted Pages workflow. Public registries are distinct [distribution channels](DISTRIBUTION.md).

Do not use the examples as real equipment monitoring or control interfaces; they illustrate UI interaction and do not implement safe hardware interlocks.
