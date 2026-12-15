![Lumen Weir UI field sheet: a brass yoke above glass and luminous water](docs/visuals/hero.svg)

# Lumen Weir UI

[![Verify and deploy Pages](https://github.com/brajesh31-dev/lumen-weir-ui/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/brajesh31-dev/lumen-weir-ui/actions/workflows/pages.yml)
[MIT License](LICENSE) · [Live gallery](https://brajesh31-dev.github.io/lumen-weir-ui/) · [API](docs/API.md) · [Distribution](docs/DISTRIBUTION.md)

Eight framework-free Web Components that behave like a small hydraulic bench. Raise a gate and the water follows a beat later; hold a little longer and the first splash is stronger. Brass, steel, glass, and water are drawn in layered SVG. The interaction underneath is a real button, range, select, or checkbox.

**Try first:** [Weir Gate](https://brajesh31-dev.github.io/lumen-weir-ui/weir/) rewards a held Space or pointer press; [Purge Cycle](https://brajesh31-dev.github.io/lumen-weir-ui/purge/) shows the difference between building pressure, the outlet burst, and the quiet state after the cycle.

## Contents

[Motion study](#motion-study) · [Component collection](#component-collection) · [Quickstart](#quickstart) · [Documentation](#documentation-hub) · [Verification](#verification-and-release-status) · [License](#license)

## Motion study

![Three actuation studies: preload, threshold splash, and steady discharge](docs/visuals/motion-study.svg)

The lift must clear the passage before the stream reaches the basin. At the threshold, spray, rings, and reflected light peak together; the head then drops and the spray disappears while discharge remains. Closing halfway through blends from the current pose. [Read the motion design and implementation notes](docs/MOTION.md).

## Component collection

[Download v1.0.0](https://github.com/brajesh31-dev/lumen-weir-ui/releases/tag/v1.0.0) for the browser ZIP, individual package tarballs and checksums. For registry installs, configure the `@brajesh31-dev` scope for GitHub Packages as described in the [distribution guide](docs/DISTRIBUTION.md).

| Live demo | Browser tag | Interaction | Install from GitHub Packages |
| --- | --- | --- | --- |
| [Weir Gate](https://brajesh31-dev.github.io/lumen-weir-ui/weir/) | `<lumen-weir>` | Toggle button. Hold to preload; release lifts the gate and opens flow. | `npm install @brajesh31-dev/lumen-weir-ui-weir` |
| [Pressure Head](https://brajesh31-dev.github.io/lumen-weir-ui/head/) | `<lumen-head>` | Range. Raise or lower a visible waterline against etched depth marks. | `npm install @brajesh31-dev/lumen-weir-ui-head` |
| [Spillway Selector](https://brajesh31-dev.github.io/lumen-weir-ui/race/) | `<lumen-race>` | Select. Route the feed left, through the middle, or right. | `npm install @brajesh31-dev/lumen-weir-ui-race` |
| [Yoke Divider](https://brajesh31-dev.github.io/lumen-weir-ui/divider/) | `<lumen-divider>` | Range. Balance complementary left and right flume shares. | `npm install @brajesh31-dev/lumen-weir-ui-divider` |
| [Primer Piston](https://brajesh31-dev.github.io/lumen-weir-ui/primer/) | `<lumen-primer>` | Two buttons. Build pressure over four strokes or drain the chamber. | `npm install @brajesh31-dev/lumen-weir-ui-primer` |
| [Twin Float Band](https://brajesh31-dev.github.io/lumen-weir-ui/float/) | `<lumen-float>` | Two ranges. Set lower and upper limits without crossing. | `npm install @brajesh31-dev/lumen-weir-ui-float` |
| [Purge Cycle](https://brajesh31-dev.github.io/lumen-weir-ui/purge/) | `<lumen-purge>` | Buttons and progress. Start, pause, resume, or reset a three-second cycle. | `npm install @brajesh31-dev/lumen-weir-ui-purge` |
| [Screen Stack](https://brajesh31-dev.github.io/lumen-weir-ui/mesh/) | `<lumen-mesh>` | Three checkboxes. Select any combination of coarse, fine, and polish screens. | `npm install @brajesh31-dev/lumen-weir-ui-mesh` |

## Quickstart

Run the live demos for a no-install preview, or serve the source checkout locally:

```sh
git clone https://github.com/brajesh31-dev/lumen-weir-ui.git
cd lumen-weir-ui
npm run build:pages
python3 -m http.server 8080 --directory site
```

Open `http://localhost:8080/` for all controls, or `http://localhost:8080/weir/` for one. No runtime dependencies are required. To **test a package built from your checkout**, run `npm pack ./weir` at the checkout root and install its tarball from a separate consumer project. See [offline and registry recipes](docs/DISTRIBUTION.md) for exact commands.

### Wire up the event

An individual browser module registers one element. The example below is an HTML file in an extracted source checkout served over HTTP.

```html
<lumen-weir value="0"></lumen-weir>
<p id="flow">Flow is sealed</p>
<script type="module">
  import "./weir/weir.js";
  const gate = document.querySelector("lumen-weir");
  gate.addEventListener("lumen-value-change", ({ detail }) => {
    document.querySelector("#flow").textContent =
      detail.value === 1 ? "Flow is open" : "Flow is sealed";
  });
</script>
```

Set the `value` property to update from application state without replaying a user event. Pull in the umbrella for all eight tags, or import only the individual control. [Reference all values, events, and attributes](docs/API.md).

## Documentation hub

| Topic | Where to go |
| --- | --- |
| Structure, package boundaries, build pipeline | [Architecture](docs/ARCHITECTURE.md) |
| Gate and purge choreography | [Motion design](docs/MOTION.md) |
| Native semantics, keyboard, reduced motion | [Accessibility](ACCESSIBILITY.md) |
| Offline, GitHub Packages, and public npm | [Distribution](docs/DISTRIBUTION.md) |
| Verification, release gates, exact hosted revision | [Verification](docs/VERIFICATION.md) · [Release phases](PHASES.md) · [Changelog](CHANGELOG.md) |
| Development or reporting | [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Security](SECURITY.md) |
| Upgrade checklist decisions | [Project checklist](docs/CHECKLIST.md) |
| Integration index | [llms.txt](llms.txt) |

## Verification and release status

- **Pages:** [Live preview](https://brajesh31-dev.github.io/lumen-weir-ui/); tested Pages workflow run [49289040437](https://github.com/brajesh31-dev/lumen-weir-ui/actions/runs/49289040437).
- **Packaging:** eight independent package archives and one umbrella verified through local offline installs. [Verification](docs/VERIFICATION.md) details the assertions.
- **GitHub Releases:** [v1.0.0 archives and checksums](https://github.com/brajesh31-dev/lumen-weir-ui/releases/tag/v1.0.0).
- **GitHub Packages:** the umbrella and all eight component packages list `1.0.0` as their latest version. [Browse the nine packages](https://github.com/brajesh31-dev/lumen-weir-ui/packages).
- **Public npm registry:** all nine package names returned HTTP 404 at verification.

## License

Original code and artwork, copyright (c) 2026 Brajesh Kumar, under the [MIT License](LICENSE). No external media or fonts are required. See [notices](NOTICE.md).
