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
   build.
4. **Adversarial review.** Run a read-only Neon council of one (Gemini Neon,
   high effort) reviewing for epicycles, simplicity, elegance, M3E guideline
   fidelity, and—when visual—comparison against real Compose Material 3
   renders. Address valid findings, re-verify, and re-review until satisfied.
