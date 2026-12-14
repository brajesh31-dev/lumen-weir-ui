# API

Components expose an integer property `value`, except Twin Float Band, which returns a two-number array. The `value` attribute sets an initial or programmatic value; the property reflects current interactive state and does not rewrite the markup attribute. Setting either draws the new state without emitting a user event. Invalid values are ignored; finite values are rounded and clamped. Set `disabled` as a boolean attribute or property to disable the native control.

- `lumen-weir`: 0 is sealed, 1 lifts the gate. Uses a native button with `aria-pressed`. A held activation primes the drawbar and scales the short splash at release without changing the 0/1 API. Reversing direction blends from the visible pose.
- `lumen-head`: an integer 0–100 cm, defaults to 42. Uses a native range input.
- `lumen-race`: 0 left, 1 center (default), and 2 right. Uses a native select.

- `lumen-divider`: integer 0–100 for left share; the right share is complementary. Defaults to 50.
- `lumen-primer`: integer 0–4 completed strokes. Prime adds one stroke and disables itself at four; Drain clears the count.
- `lumen-float`: sorted pair `[lo, hi]` in 0–100. Supply the HTML form as `value="28,72"`. Lower and upper native ranges never cross each other; the getter returns a defensive copy.
- `lumen-purge`: integer progress 0–100; a three-second run can be paused/resumed/reset. Setting the property pauses first. The component emits on reaching completion or reset, not for each animation frame; disabling or detaching it stops the timer.
- `lumen-mesh`: bitmask 0–7. Coarse is bit 1, Fine is bit 2, Polish is bit 4. Use bitwise OR to combine screens.

A user change emits the composed, bubbling `lumen-value-change` event with `detail.value`. Each package self-registers its one tag in a browser. SVG is decorative and inaccessible as needed; the native controls supply accessible descriptions and state. Motion is interruptible. Reduced-motion mode snaps the gate and removes its peak effects; the purge maintains its readable progress and stops decorative rotor, streak, and flash motion.
