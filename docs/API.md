# API

All components expose an integer property `value`. The `value` attribute sets an initial or programmatic value; the property reflects current interactive state and does not rewrite the markup attribute. Setting either draws the new state without emitting a user event. Invalid values are ignored; finite values are rounded and clamped. Set `disabled` as a boolean attribute or property to disable the native control.

- `lumen-weir`: 0 is sealed, 1 lifts the gate. Uses a native button with `aria-pressed`.
- `lumen-head`: an integer 0–100 cm, defaults to 42. Uses a native range input.
- `lumen-race`: 0 left, 1 center (default), and 2 right. Uses a native select.

A user change emits the composed, bubbling `lumen-value-change` event with `detail.value`. Each package self-registers its one tag in a browser. SVG is decorative and inaccessible as needed; the native controls supply accessible descriptions and state. Motion is CSS-only, interruptible, and disabled for `prefers-reduced-motion: reduce`.
