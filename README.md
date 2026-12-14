# Lumen Weir UI

Three responsive, browser-native hydraulic controls. Original SVG art layers cast light over brushed steel, brass guides, glass reflections, and luminous water. The shutters release with a second beat, the pressure marker follows the pool, and the selector opens one spillway at a time.

[GitHub Pages gallery (after deployment)](https://brajesh31-dev.github.io/lumen-weir-ui/) · [API](docs/API.md) · [Release phases](PHASES.md)

| Control | Tag | Independent npm command after publication |
| --- | --- | --- |
| Weir Gate | `lumen-weir` | `npm install @brajesh31-dev/lumen-weir-ui-weir` |
| Pressure Head | `lumen-head` | `npm install @brajesh31-dev/lumen-weir-ui-head` |
| Spillway Selector | `lumen-race` | `npm install @brajesh31-dev/lumen-weir-ui-race` |

Workbench: `npm run build:pages`, then `python3 -m http.server 8080 --directory site`. Open the gallery or a component's own route. Published packages have no runtime dependencies and do not register unrelated controls.

```js
import "@brajesh31-dev/lumen-weir-ui-weir";
```

```html
<lumen-weir value="0"></lumen-weir>
```

Run `npm test` for contracts and offline installs, then `npm run test:browser` with system Chromium or `CHROMIUM_BIN`. No external art, fonts, scripts, or audio. MIT, original work copyright (c) 2026 Brajesh Kumar.
