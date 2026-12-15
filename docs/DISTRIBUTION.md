# Distribution

Pages hosts demos, a GitHub Release can hold immutable tagged downloads, and the two registries are separate. One passing channel never proves another.

| Channel | Channel evidence | How to inspect |
| --- | --- | --- |
| GitHub Pages | Live gallery returned HTTP 200; last verified deployment run succeeded. | [Gallery](https://brajesh31-dev.github.io/lumen-weir-ui/) · [Hosted workflow](https://github.com/brajesh31-dev/lumen-weir-ui/actions/runs/49289040437) |
| GitHub Releases | v1.0.0 lists nine package tarballs, a browser ZIP and SHA256SUMS. | [Download v1.0.0](https://github.com/brajesh31-dev/lumen-weir-ui/releases/tag/v1.0.0) |
| GitHub Packages | The registry requires authentication. Check the package and version with a credential that has package read access. | [Repository packages](https://github.com/brajesh31-dev/lumen-weir-ui/packages) |
| Public npmjs.com | The umbrella and all eight component names returned HTTP 404 at the public registry. | [npm registry website](https://www.npmjs.com/) |
| Offline tarballs | Eight component archives and the umbrella packed and installed in isolated local consumer projects. | [Verification](VERIFICATION.md) |

## Pack and consume locally now

From a checkout root, let npm write a package tarball to a separate temporary directory:

```sh
archive_dir="$(mktemp -d)"
npm pack ./weir --pack-destination "$archive_dir"
npm pack . --pack-destination "$archive_dir"
mkdir "$archive_dir/consumer"
cd "$archive_dir/consumer"
npm init -y
npm install --offline --ignore-scripts "$archive_dir"/brajesh31-dev-lumen-weir-ui-weir-*.tgz
```

With a browser bundler, `import "@brajesh31-dev/lumen-weir-ui-weir";` registers only `lumen-weir`. Plain browser scripts should use an explicit module URL, not an unconfigured bare package specifier. The umbrella package registers all eight and has individual subpath exports; a subpath still installs the umbrella. Use the dedicated package to download only one component.

## GitHub Packages when published

Confirm the package and version in the repository Packages tab first. Consumers typically map the scope to the GitHub registry and supply a credential with package read access. Put environment-substituted credentials only in a private, ignored consumer configuration; never paste a token into a command, issue, or README.

```ini
@brajesh31-dev:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

```sh
npm install @brajesh31-dev/lumen-weir-ui-weir
```

## Public npm when published

Use a consumer with no GitHub scope override, then confirm availability against the public registry:

```sh
npm view @brajesh31-dev/lumen-weir-ui-weir version --registry=https://registry.npmjs.org
npm install @brajesh31-dev/lumen-weir-ui-weir
```

The [README collection](../README.md#component-collection) lists each separate name. These commands are an integration contract, not a claim of availability; the offline path above works without either registry.

## Release operator checklist

Follow [release phases](../PHASES.md) and retain the exact git SHA, hosted green checks, release tag, asset hashes, and registry identities. A versioned GitHub Release is a precondition of the independent GitHub Packages workflow. Never reuse a version tag or overwrite an existing registry artifact.
