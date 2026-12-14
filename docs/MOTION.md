# Motion design

The artwork uses three cues to explain state: moving metal, water that follows the metal with a delay, and light that peaks at the moment of release. Color supports those cues but does not carry the state on its own.

![Weir Gate illustrated in preload, crest, and settle poses](visuals/motion-study.svg)

## Weir Gate

| Phase | What happens | What the user can read |
| --- | --- | --- |
| Preload | Holding the native button powers the drawbar and halo. It does not open the gate or change `value`. | The button is still “Lift gate”; the visual preload grows before release. |
| Travel | Release commits the toggle. The plate travels first and catches on a short brake. The stream follows only once there is clearance. | Plate position separates movement from flow. |
| Crest | Spray, ripples, and reflected light build and dissipate separately. A longer hold makes the threshold splash larger than a quick tap. | The initial impact is visibly stronger than the settled stream. |
| Settle | The upstream level falls and surface ripples die off. The gate stops at the open rest pose and no animation frames continue. | The open state remains legible without a looping effect. |

A pointer cancellation or leave before activation never opens the gate. Reverse a committed in-flight movement and the animation starts from its current visible pose. Keyboard users can hold/release Space for preload and still use standard button activation. Reduced motion draws the final gate position and skips the decorative crest.

## Purge Cycle

A timed cycle winds up its pressure core first, opens a seat to admit water, and then sends a short jet crown past the outlet. Dashes and light distinguish actual flow from pressure building. The crown flashes once; the valve closes and the conduits dry as the readable progress finishes. Pause freezes the rotor and the stage, resume continues the same cycle, and reset clears it.

Reduced motion retains numeric progress and discrete valve state without the moving rotor, streaming dashes, or outlet flash. None of the idle controls run an endless animation.

## Smaller instruments

The waterline and pressure marker track one range; the divider shifts complementary channel widths; the primer reveals one additional stroke at a time; twin floats constrain each other; spillway branches and mesh screens switch graphic paths as their native choices change. Those effects do not change how the controls are operated.
