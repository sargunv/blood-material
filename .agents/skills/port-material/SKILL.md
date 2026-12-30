---
name: port-material
description: >-
  Port a Material 3 Expressive (M3E) foundation, token set, or component into
  blood-material. Use when implementing a feature from ROADMAP.md.
---

# Port a Material 3 Expressive feature

Implement one M3E foundation or component from `ROADMAP.md` as an idiomatic
Blood library on top of `pkg/ui`, wire it into the Wasm demo app, verify it,
and put it through an adversarial review pass for simplicity and elegance.

## 1. Research

Before designing any API, gather facts from all four sources:

1. **Material 3 Expressive guidelines & specs (`m3.material.io`):** Read the
   relevant section of `ROADMAP.md` (including **Scope & `pkg/ui` Portability**)
   and fetch/review the linked `m3.material.io` **overview, guidelines, and
   specs** pages—anatomy, variants, sizing/density, touch targets, color roles,
   elevation, shape/morph tokens, motion tokens, interaction states, and
   accessibility rules.
2. **Compose Material 3:** Inspect the corresponding API and reference behavior
   in `androidx/compose/material3` (and `graphics-shapes` when shapes/morphing
   are involved) for state hoisting, slots, defaults, M3E parameters, and
   visual reference renders.
3. **Flutter Material 3:** Inspect the corresponding widget/theme in
   `flutter/packages/flutter/lib/src/material` to cross-check ergonomics,
   edge cases, and defaults where Compose and Flutter diverge.
4. **Blood `pkg/ui` primitives:** Inspect the exact `ui`, `ui.kit`, `motion`,
   and `color` APIs (`blood map --sig`, `blood show --docs`, or the Blood repo)
   to see what the engine already handles natively (e.g., Paint-only
   `hover_bg`/`pressed_bg`, `Style.radii`/`corners`/`transition`/`animate`,
   `v.spring`, `v.tris`, `v.canvas`, `v.on_input`, `v.describe_*`).

Stay inside `ROADMAP.md`'s portable `pkg/ui` boundary: do not rely on
macOS-only material shaders, `reload_shaders`, arbitrary-polygon subtree
clipping, or continuous variable-font axes.

## 2. Design an idiomatic Blood API

Do not transliterate Kotlin `@Composable` or Flutter `Widget` classes. Design
for Blood's ownership, effect, and TEA model:

- **Theme via `service` / `provide`:** Read tokens through `needs { material.Theme }`
  rather than passing theme objects into every call; support subtree overrides
  via `provide`.
- **TEA / MVI state & messages:** `draw` functions borrow state and take
  `mut v: ui.View<Msg>`, emitting typed `Msg` values (or closures returning
  `Msg`). Hoist interactive state (open/closed, highlight index, scroll,
  selection, text) into plain, explicit state structs with pure transition
  methods.
- **Idiomatic Blood types & ergonomics:**
  - Prefer flat defaulted option structs (`Spec`/`Style`/`Config`), dot-inferred
    enums (`.Filled`, `.Tonal`, `.Outlined`), and trailing brace blocks
    `{ mut v => ... }` for container/slot content.
  - Omit `@derive(Copy)` on structs >64 bytes (`large_copy_struct`); Blood
    parameters borrow by default.
  - Require stable sibling keys (`key: str`) wherever focus, springs, or
    interactive identity matter.
  - Keep warm frames allocation-free: hoist reused `v.style(...)` calls out of
    loops, never cache `StyleId` across frames, and mark pure geometry/math
    helpers `@budget(max_heap_allocs: 0)` where appropriate.

## 3. Implement, test, and add to the demo

1. **Library (`lib/`):** Implement the feature cleanly under `namespace material`
   (or a focused sub-namespace like `material.color`, `material.motion`,
   `material.shape`). Keep `lib/package.blood` at `caps: []`.
2. **Tests (`lib/*_tests.blood`):**
   - Pure logic/tokens/math (HCT, springs, polygon geometry, state machines):
     unit tests + `verify.property` invariants where applicable.
   - UI components: headless `ui.Scene` + `ui.FakeShell` + `ui.OutlineText` /
     `ui.TestText` tests verifying layout bounds, pointer/keyboard interaction,
     focus & disabled behavior, `A11yNode` roles/flags, `ui.lint_layout`, and
     zero warm-frame heap allocations (`std.perf.heap_allocs()`).
3. **Demo (`demo/`):** Add the feature to the showcase in `demo/app.blood` (and
   cover the new interactive controls in `demo/app_tests.blood`) so the live
   Wasm demo exercises its variants, states, light/dark themes, and motion.
4. **Roadmap:** Check off the completed item(s) in `ROADMAP.md`.
5. **Verify before review:**
   ```sh
   blood check
   blood lint
   blood test
   ./scripts/build-web.sh dist
   ```
   (On hosts where mise's default `clang`/`wasm-ld` shims differ, set
   `BLOOD_CC` / `PATH` to the system Clang and `wasm-ld`.)

## 4. Adversarial Neon council of one

After checks, tests, and the Wasm build pass, run a **read-only adversarial
review** with a single **Gemini Neon (High)** reviewer (in T3 Code: resolve via
`orchestrator_capabilities`, then `delegate_task` with `role: "review"`;
elsewhere use the harness's subagent tool). Give the reviewer the M3E
guidelines/spec links, the diff/files, and—for any visual feature—rendered
screenshots from the Wasm demo (covering variants, light/dark, and key
interactive states) alongside M3E spec / real Compose Material 3 reference
renders. Use this explicit rubric:

1. **Epicycles:** Are there local workarounds fighting Blood's TEA/ownership
   model or `pkg/ui`'s 4-phase engine? Could changing the underlying data
   model or API contract delete layers of machinery?
2. **Simplicity:** Is every type, option field, state struct, and helper
   earning its keep, or is Compose/Flutter boilerplate leaking in?
3. **Elegance & Blood idioms:** Does the API read naturally in Blood
   (`needs { material.Theme }`, borrowed params, trailing blocks, minimal
   ceremony, zero warm-frame allocs)?
4. **M3E guideline & visual parity:** Verify tokens, anatomy, proportions,
   states, touch targets, motion behavior, and accessibility against the
   Material 3 Expressive guidelines and—when visual—against real Compose
   Material 3 renders (flagging visual drift outside documented `pkg/ui`
   portability limits).
5. **Correctness & portability:** Any subtle `pkg/ui` traps (stale `StyleId`,
   missing keys, broken keyboard/a11y order, Web/native parity gaps)?

Ask for a score out of 10 and concrete, prioritized findings (do not deduct for
narrow/redundant tests when verification proof exists).

- Evaluate every finding critically—fix real design flaws, epicycles, and bugs
  immediately, while pushing back on scope creep or optional nits.
- After fixes, re-run `blood check`, `blood lint`, `blood test`, and
  `./scripts/build-web.sh dist`, then run a fresh review round until satisfied.
- Record the review round scores in the PR description (or final reply if there
  is no PR).
