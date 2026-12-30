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
   `demo/`, and update `ROADMAP.md`. Verify with checks, tests, and a Wasm
   build (`./scripts/build-web.sh`).
4. **Adversarial review.** Run a read-only Neon council of one (Gemini Neon,
   high effort) reviewing for epicycles, simplicity, elegance, M3E guideline
   fidelity, and—when visual—comparison against real Compose Material 3
   renders. Address valid findings, re-verify, and re-review until satisfied.
5. **End-of-batch Astra alignment review.** At the end of a feature batch, run a
   read-only GPT Astra review at high effort auditing the entire batch (library
   and demo) against M3E guidelines, WCAG/ARIA, and cross-feature consistency
   before moving to the next batch.

## References

- **M3E guidelines & specs:** `m3.material.io` links in `ROADMAP.md`
- **Compose Material 3 & shapes:** `androidx/androidx` (`compose/material3`, `graphics/graphics-shapes`)
- **Flutter Material 3:** `flutter/flutter` (`packages/flutter/lib/src/material`)
- **Color math & tokens:** `material-foundation/material-color-utilities`
- **Blood UI:** `blood map --sig 'ui.*'`, `blood show --docs`, or `anomalyco/blood` (`pkg/ui`, `pkg/motion`, `pkg/color`)
