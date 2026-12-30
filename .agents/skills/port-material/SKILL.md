---
name: port-material
description: >-
  Port a Material 3 Expressive feature into blood-material. Use when
  implementing an item from ROADMAP.md.
---

# Port a Material feature

1. **Research.** Study the Material 3 Expressive guidelines and specs linked in
   `ROADMAP.md`, along with the corresponding Compose Material 3, Flutter
   Material 3, and Blood `pkg/ui` APIs.
2. **Design.** Design an idiomatic Blood API rather than translating Compose or
   Flutter literally, staying within `ROADMAP.md`'s scope and portability
   boundaries.
3. **Implement & showcase.** Build the feature in `lib/` with tests, add it to
   `demo/`, and update `ROADMAP.md`. Enforce M3E fidelity without epicycles:
   - **Micro-motion parity:** Drive container/ink/border cross-fades via
     `v.spring` + `ui.Color.mix_srgb`, progressive path-draw/retract/morph
     animations on checkmarks & indicators, smooth determinate progress springs,
     exact Compose Bézier/step curves, staggered menu reveals, and tactile
     ripples (M3 start radius, quick-tap expansion hold, clean rapid re-press
     restart) — keeping `Style.transition: .Inherit` and 0 warm-frame heap
     allocations.
   - **Keyboard focus parity:** Bind `focus_for: id` to the visible rounded
     container on every interactive control in `lib/` and `demo/`, and verify
     Light & Dark focus-ring contrast via keyboard Tab navigation.
   - Verify with `blood check`, `blood lint`, `blood test`, and a Wasm build
     (`./scripts/build-web.sh`).
4. **Adversarial review.** Run a read-only Neon council of one (Gemini Neon,
   high effort) reviewing for epicycles, simplicity, elegance, M3E guideline
   fidelity (verifying **presented geometry (`shown.presented`)**, emitted
   focus-ring quad bounds vs clip/viewport, **actual rendered pixels**,
   **elapsed cycle durations in the running demo**, and **pinned Compose
   Material 3 references** — never letting declared animation properties
   substitute for observable movement), and—when visual—comparison against real
   Compose Material 3 renders. **Rejection gate:** Reject any shortcut or
   omitted animation cleanly expressible in `pkg/ui` without epicycles; log any
   verified upstream `pkg/ui` or `ui.web` blocker on `sargunv/blood-material#1`
   instead of silently downgrading. Address valid findings, re-verify, and
   re-review until satisfied.
5. **End-of-batch Astra alignment review.** At the end of a feature batch, run a
   read-only GPT Astra review at high effort auditing the entire batch (library
   and demo) against pinned Compose M3 references, presented micro-motion &
   unclipped keyboard focus parity, real elapsed cycle timings, WCAG/ARIA,
   upstream `#1` triage, and cross-feature consistency before moving to the next
   batch.

## References

- **M3E guidelines & specs:** `m3.material.io` links in `ROADMAP.md`
- **Compose Material 3 & shapes:** `androidx/androidx` (`compose/material3`, `graphics/graphics-shapes`)
- **Flutter Material 3:** `flutter/flutter` (`packages/flutter/lib/src/material`)
- **Color math & tokens:** `material-foundation/material-color-utilities`
- **Blood UI:** `blood map --sig 'ui.*'`, `blood show --docs`, or `anomalyco/blood` (`pkg/ui`, `pkg/motion`, `pkg/color`)
