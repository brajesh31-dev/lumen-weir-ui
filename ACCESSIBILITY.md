# Accessibility

Lumen Weir uses native browser controls inside each component. The SVG art is decorative; the active state is available from the actual control and the textual readout. Focus styles are visible, and button/select controls have at least a 44 px minimum height in the packaged theme.

| Control | Keyboard operation and semantics |
| --- | --- |
| Weir Gate | Tab to the toggle; Space or Enter activates. Holding Space previews preload before release. Pressed state is exposed with `aria-pressed`. |
| Pressure Head and Yoke Divider | Focus the range; use arrow keys, Home and End. |
| Spillway Selector | Native select: use the platform's selection keys to choose a race. |
| Primer Piston | Tab between Prime and Drain; Space/Enter activates. Prime disables when charged. |
| Twin Float Band | Tab to either boundary range; use arrows, Home or End within that range. |
| Purge Cycle | Space/Enter starts, pauses, resumes or resets. The native `progress` element has an accessible name. |
| Screen Stack | Tab between filters; Space toggles each independently. |

The browser's reduced-motion preference skips the gate's decorative splash, stops the purge's moving rotor and outlet flash, and removes transitions on the smaller controls. State changes and progress remain available. Components expose a `disabled` property/attribute; consumers should supply their own surrounding context and not rely on art or color alone.

## Verified scope

The Chromium suite covers keyboard and focusable native controls, 390 px layout, mobile touch and cancellation on the gate, reduced motion, and timing assertions. This is not a multi-browser, screen-reader, or formal WCAG conformance audit. If a workflow fails in your browser or assistive technology, [report the details](SUPPORT.md).
