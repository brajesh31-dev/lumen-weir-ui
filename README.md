# Lumen Weir UI

Eight responsive, browser-native hydraulic controls. Original SVG art layers cast light over brushed steel, brass guides, glass reflections, and luminous water. The gate stores effort under a held press, then lifts before a brief splash, and draws down the head; a quick tap makes a quieter impact. Purge charges before opening its valve, hits a bright threshold, then drains and settles. The pressure marker follows the pool, and the selector opens one spillway at a time.

[GitHub Pages gallery (after deployment)](https://brajesh31-dev.github.io/lumen-weir-ui/) · [API](docs/API.md) · [Release phases](PHASES.md)

| Control | Tag | Independent npm command after publication |
| --- | --- | --- |
| Weir Gate | `lumen-weir` | `npm install @brajesh31-dev/lumen-weir-ui-weir` |
| Pressure Head | `lumen-head` | `npm install @brajesh31-dev/lumen-weir-ui-head` |
| Spillway Selector | `lumen-race` | `npm install @brajesh31-dev/lumen-weir-ui-race` |
| Yoke Divider | `lumen-divider` | `npm install @brajesh31-dev/lumen-weir-ui-divider` |
| Primer Piston | `lumen-primer` | `npm install @brajesh31-dev/lumen-weir-ui-primer` |
| Twin Float Band | `lumen-float` | `npm install @brajesh31-dev/lumen-weir-ui-float` |
| Purge Cycle | `lumen-purge` | `npm install @brajesh31-dev/lumen-weir-ui-purge` |
| Screen Stack | `lumen-mesh` | `npm install @brajesh31-dev/lumen-weir-ui-mesh` |

Workbench: `npm run build:pages`, then `python3 -m http.server 8080 --directory site`. Open the gallery or a component's own route. Published packages have no runtime dependencies and do not register unrelated controls.

```js
import "@brajesh31-dev/lumen-weir-ui-weir";
```

```html
<lumen-weir value="0"></lumen-weir>
```

Run `npm test` for contracts and offline installs, then `npm run test:browser` with system Chromium or `CHROMIUM_BIN`. No external art, fonts, scripts, or audio. MIT, original work copyright (c) 2026 Brajesh Kumar.
