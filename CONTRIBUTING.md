# Contributing

Use the [live gallery](https://brajesh31-dev.github.io/lumen-weir-ui/) to reproduce the specific instrument first. Open an issue for a bug or compatibility problem, or discuss a substantial new behavior before changing an existing value/event contract.

1. Make a focused branch from current main.
2. Keep exactly one file per commit. For example, commit a control change, its tests, and its documentation as separate one-file commits in the same branch.
3. Check both the root gallery and the component's standalone URL. Changes to markup or motion should preserve native keyboard, touch where applicable, and reduced-motion behavior.
4. Run `npm test`, `npm run build:pages`, and `npm run test:browser`. Use `CHROMIUM_BIN` if Chromium is not on the path. Attach exact commands and results to the PR.
5. For a packaging change, independently pack/install the component and verify no unrelated tags register. For a visual change, include a short preview showing state before input, the transition, and the settled result.

Keep artwork original, retain the [license](LICENSE), and note any proposed external assets before inclusion. Never put secrets in examples or screenshots. Read the [security policy](SECURITY.md) for private reporting.
