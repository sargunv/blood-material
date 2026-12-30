# Roadmap

Idiomatic Material 3 Expressive (M3E) implementation in Blood on top of `pkg/ui`, targeting all Blood UI backends with Wasm (`ui.web`) as the primary development target.

## Scope & `pkg/ui` Portability

`blood-material` targets `pkg/ui`'s portable primitive set without forking `pkg/ui` (`QuadInst` with `radii`/`corners`/`gradient`/`shadow`, `v.tris`, `v.canvas`, `ImageId`, and `v.stack` clipping) so the library targets portable rendering across Wasm (WebGPU + Canvas 2D), macOS, Linux, Windows, iOS, and Android (subject to backend-specific `pkg/ui` host capabilities tracked in Issue #1).

**In scope (portable across all `pkg/ui` backends):**
- Ambient theming via Blood `service`/`provide` (`material.Theme`)
- Pure-Blood HCT / CAM16 dynamic color schemes and tonal surface elevation
- M3E spatial and effects springs via `pkg/motion` (`MotionScheme.expressive()` / `.standard()`)
- Rounded-rect / squircle / capsule / per-corner (`radii`) shape morphing and animations
- Arbitrary expressive polygons & morphs (`RoundedPolygon`, `Morph`, 35 Material Shapes, `LoadingIndicator`, wavy progress) drawn via `v.tris` and `v.canvas`, plus CPU-masked `ImageId` avatars and Gouraud-triangle (`v.tris`) polygon shadows
- Clipped circular press ripples (`clip_children: true` + `corners: .Circle` + `v.spring` from `v.on_input`)
- Discrete emphasized typography mapped to `ui.Font` `FACE_*` / user font slots

**Out of scope (blocked by `pkg/ui` host ABI without forking):**
- Arbitrary non-rectangular polygon clipping of live child subtrees (`ClipRect` is `{ rect, radii }` only)
- Custom cross-platform fragment shaders / AGSL-style sparkle ripples (`PaintRect.material` is macOS Metal-only; `reload_shaders` is macOS/Windows-only)
- Continuous per-frame variable-font axis animation (`wght`/`wdth`/`ROND`) and uniform cross-platform `letter_spacing` (currently Android-only in `pkg/ui`)
- Platform-native UIKit / SwiftUI / Jetpack Compose widget wrappers

## Foundations & Tokens

- [x] **Design Tokens & Theme Service (`material.Theme` via `service`/`provide`)** — [Design tokens](https://m3.material.io/foundations/design-tokens/overview) · [Applying M3 Expressive](https://m3.material.io/foundations/usability/applying-m3-expressive)
- [x] **Color System (HCT, Tonal Palettes, 40+ Roles, Baseline & Contrast)** — [Color system](https://m3.material.io/styles/color/system/overview) · [Color roles](https://m3.material.io/styles/color/roles) · [Baseline scheme](https://m3.material.io/styles/color/static/baseline) · [Contrast](https://m3.material.io/foundations/designing/color-contrast)
- [x] **Dynamic Color Schemes (TonalSpot, Expressive, Vibrant, Fidelity, Neutral)** — [Dynamic color](https://m3.material.io/styles/color/dynamic/choosing-a-source) · [Choosing a scheme](https://m3.material.io/styles/color/choosing-a-scheme)
- [x] **Typography Scale & Editorial Treatments** — [Typography overview](https://m3.material.io/styles/typography/overview) · [Type scale tokens](https://m3.material.io/styles/typography/type-scale-tokens) · [Editorial treatments](https://m3.material.io/styles/typography/editorial-treatments)
- [x] **Shape Scale & Corner Radius Tokens** — [Shape overview](https://m3.material.io/styles/shape/overview-principles) · [Corner radius scale](https://m3.material.io/styles/shape/corner-radius-scale)
- [x] **Expressive Shape Library & Morphing (`RoundedPolygon`, `Morph`, 35 Material Shapes)** — [Shape morph](https://m3.material.io/styles/shape/shape-morph)
- [x] **Motion Physics (`MotionScheme` Expressive & Standard Spatial/Effects Springs)** — [Motion overview](https://m3.material.io/styles/motion/overview/how-it-works) · [Motion specs](https://m3.material.io/styles/motion/overview/specs) · [Transition patterns](https://m3.material.io/styles/motion/transitions/transition-patterns)
- [x] **Elevation & Tonal Surfaces** — [Elevation overview](https://m3.material.io/styles/elevation/overview) · [Elevation tokens](https://m3.material.io/styles/elevation/tokens)
- [x] **Interaction States, State Layers & Ripples** — [States overview](https://m3.material.io/foundations/interaction/states/overview) · [State layers](https://m3.material.io/foundations/interaction/states/state-layers)
- [x] **Icons Integration** — [Icons overview](https://m3.material.io/styles/icons/overview) · [Applying icons](https://m3.material.io/styles/icons/applying-icons)
- [x] **Adaptive Layout, Breakpoints, Density & RTL** — [Layout overview](https://m3.material.io/foundations/layout/layout-overview/overview) · [Breakpoints](https://m3.material.io/foundations/layout/breakpoints/overview) · [Density](https://m3.material.io/foundations/layout/grids-spacing/density) · [RTL](https://m3.material.io/foundations/layout/bidirectionality-rtl)
- [x] **Scaffold & Canonical Layouts** — [Scaffold](https://m3.material.io/foundations/layout/scaffold/overview) · [Canonical layouts](https://m3.material.io/foundations/layout/canonical-examples/overview)
- [x] **Accessibility & Assistive Technology** — [Assistive technology](https://m3.material.io/foundations/overview/assistive-technology)

## Components

### Actions

- [x] **Buttons (Filled, Tonal, Elevated, Outlined, Text, Toggle & Shape Morphing)** — [Overview](https://m3.material.io/components/buttons/overview) · [Specs](https://m3.material.io/components/buttons/specs) · [Guidelines](https://m3.material.io/components/buttons/guidelines)
- [x] **Icon Buttons (Standard, Filled, Tonal, Outlined, Toggle & Widths)** — [Overview](https://m3.material.io/components/icon-buttons/overview) · [Specs](https://m3.material.io/components/icon-buttons/specs) · [Guidelines](https://m3.material.io/components/icon-buttons/guidelines)
- [x] **Split Button** — [Overview](https://m3.material.io/components/split-button/overview) · [Specs](https://m3.material.io/components/split-button/specs) · [Guidelines](https://m3.material.io/components/split-button/guidelines)
- [x] **Button Groups (Standard & Connected)** — [Overview](https://m3.material.io/components/button-groups/overview) · [Specs](https://m3.material.io/components/button-groups/specs) · [Guidelines](https://m3.material.io/components/button-groups/guidelines)
- [x] **Segmented Buttons** — [Overview](https://m3.material.io/components/segmented-buttons/overview) · [Specs](https://m3.material.io/components/segmented-buttons/specs) · [Guidelines](https://m3.material.io/components/segmented-buttons/guidelines)
- [x] **Floating Action Button (Small, Standard, Medium, Large)** — [Overview](https://m3.material.io/components/floating-action-button/overview) · [Specs](https://m3.material.io/components/floating-action-button/specs) · [Guidelines](https://m3.material.io/components/floating-action-button/guidelines)
- [x] **Extended FAB** — [Overview](https://m3.material.io/components/extended-fab/overview) · [Specs](https://m3.material.io/components/extended-fab/specs) · [Guidelines](https://m3.material.io/components/extended-fab/guidelines)
- [x] **FAB Menu** — [Overview](https://m3.material.io/components/fab-menu/overview) · [Specs](https://m3.material.io/components/fab-menu/specs) · [Guidelines](https://m3.material.io/components/fab-menu/guidelines)

### Communication & Progress

- [x] **Loading Indicator (Morphing Polygon & Contained)** — [Overview](https://m3.material.io/components/loading-indicator/overview) · [Specs](https://m3.material.io/components/loading-indicator/specs) · [Guidelines](https://m3.material.io/components/loading-indicator/guidelines)
- [x] **Progress Indicators (Linear, Circular, Wavy Expressive)** — [Overview](https://m3.material.io/components/progress-indicators/overview) · [Specs](https://m3.material.io/components/progress-indicators/specs) · [Guidelines](https://m3.material.io/components/progress-indicators/guidelines)
- [x] **Badges** — [Overview](https://m3.material.io/components/badges/overview) · [Specs](https://m3.material.io/components/badges/specs) · [Guidelines](https://m3.material.io/components/badges/guidelines)
- [x] **Snackbar** — [Overview](https://m3.material.io/components/snackbar/overview) · [Specs](https://m3.material.io/components/snackbar/specs) · [Guidelines](https://m3.material.io/components/snackbar/guidelines)
- [x] **Tooltips (Plain & Rich)** — [Overview](https://m3.material.io/components/tooltips/overview) · [Specs](https://m3.material.io/components/tooltips/specs) · [Guidelines](https://m3.material.io/components/tooltips/guidelines)

### Containment

- [x] **Cards (Elevated, Filled, Outlined)** — [Overview](https://m3.material.io/components/cards/overview) · [Specs](https://m3.material.io/components/cards/specs) · [Guidelines](https://m3.material.io/components/cards/guidelines)
- [x] **Carousel (Multi-browse, Uncontained, Hero)** — [Overview](https://m3.material.io/components/carousel/overview) · [Specs](https://m3.material.io/components/carousel/specs) · [Guidelines](https://m3.material.io/components/carousel/guidelines)
- [x] **Dialogs (Basic & Full-screen)** — [Overview](https://m3.material.io/components/dialogs/overview) · [Specs](https://m3.material.io/components/dialogs/specs) · [Guidelines](https://m3.material.io/components/dialogs/guidelines)
- [x] **Divider (Horizontal, Vertical, Inset)** — [Overview](https://m3.material.io/components/divider/overview) · [Specs](https://m3.material.io/components/divider/specs) · [Guidelines](https://m3.material.io/components/divider/guidelines)
- [x] **Lists** — [Overview](https://m3.material.io/components/lists/overview) · [Specs](https://m3.material.io/components/lists/specs) · [Guidelines](https://m3.material.io/components/lists/guidelines)
- [x] **Bottom Sheets (Standard & Modal)** — [Overview](https://m3.material.io/components/bottom-sheets/overview) · [Specs](https://m3.material.io/components/bottom-sheets/specs) · [Guidelines](https://m3.material.io/components/bottom-sheets/guidelines)
- [x] **Side Sheets (Standard & Modal)** — [Overview](https://m3.material.io/components/side-sheets/overview) · [Specs](https://m3.material.io/components/side-sheets/specs) · [Guidelines](https://m3.material.io/components/side-sheets/guidelines)

### Navigation

- [x] **App Bars (Top App Bar — Small, Medium, Large, Center-aligned)** — [Overview](https://m3.material.io/components/app-bars/overview) · [Specs](https://m3.material.io/components/app-bars/specs) · [Guidelines](https://m3.material.io/components/app-bars/guidelines)
- [x] **Toolbars (Docked & Floating Toolbars)** — [Overview](https://m3.material.io/components/toolbars/overview) · [Specs](https://m3.material.io/components/toolbars/specs) · [Guidelines](https://m3.material.io/components/toolbars/guidelines)
- [x] **Navigation Bar** — [Overview](https://m3.material.io/components/navigation-bar/overview) · [Specs](https://m3.material.io/components/navigation-bar/specs) · [Guidelines](https://m3.material.io/components/navigation-bar/guidelines)
- [x] **Navigation Rail & Expanded Rail** — [Overview](https://m3.material.io/components/navigation-rail/overview) · [Specs](https://m3.material.io/components/navigation-rail/specs) · [Guidelines](https://m3.material.io/components/navigation-rail/guidelines)
- [x] **Navigation Drawer (Standard & Modal)** — [Overview](https://m3.material.io/components/navigation-drawer/overview) · [Specs](https://m3.material.io/components/navigation-drawer/specs) · [Guidelines](https://m3.material.io/components/navigation-drawer/guidelines)
- [x] **Search (Search Bar & Search View)** — [Overview](https://m3.material.io/components/search/overview) · [Specs](https://m3.material.io/components/search/specs) · [Guidelines](https://m3.material.io/components/search/guidelines)
- [x] **Tabs (Primary & Secondary)** — [Overview](https://m3.material.io/components/tabs/overview) · [Specs](https://m3.material.io/components/tabs/specs) · [Guidelines](https://m3.material.io/components/tabs/guidelines)

### Selection & Text Inputs

- [x] **Checkbox (Checked, Unchecked, Indeterminate)** — [Overview](https://m3.material.io/components/checkbox/overview) · [Specs](https://m3.material.io/components/checkbox/specs) · [Guidelines](https://m3.material.io/components/checkbox/guidelines)
- [x] **Chips (Assist, Filter, Input, Suggestion)** — [Overview](https://m3.material.io/components/chips/overview) · [Specs](https://m3.material.io/components/chips/specs) · [Guidelines](https://m3.material.io/components/chips/guidelines)
- [x] **Date Pickers (Docked, Modal, Input)** — [Overview](https://m3.material.io/components/date-pickers/overview) · [Specs](https://m3.material.io/components/date-pickers/specs) · [Guidelines](https://m3.material.io/components/date-pickers/guidelines)
- [x] **Menus (Standard & Vibrant/Expressive)** — [Overview](https://m3.material.io/components/menus/overview) · [Specs](https://m3.material.io/components/menus/specs) · [Guidelines](https://m3.material.io/components/menus/guidelines)
- [x] **Radio Button** — [Overview](https://m3.material.io/components/radio-button/overview) · [Specs](https://m3.material.io/components/radio-button/specs) · [Guidelines](https://m3.material.io/components/radio-button/guidelines)
- [x] **Sliders (Continuous, Centered, Range, Discrete & Expressive Stop Indicators)** — [Overview](https://m3.material.io/components/sliders/overview) · [Specs](https://m3.material.io/components/sliders/specs) · [Guidelines](https://m3.material.io/components/sliders/guidelines)
- [x] **Switch** — [Overview](https://m3.material.io/components/switch/overview) · [Specs](https://m3.material.io/components/switch/specs) · [Guidelines](https://m3.material.io/components/switch/guidelines)
- [x] **Text Fields (Filled & Outlined)** — [Overview](https://m3.material.io/components/text-fields/overview) · [Specs](https://m3.material.io/components/text-fields/specs) · [Guidelines](https://m3.material.io/components/text-fields/guidelines)
- [x] **Time Pickers (Dial & Input)** — [Overview](https://m3.material.io/components/time-pickers/overview) · [Specs](https://m3.material.io/components/time-pickers/specs) · [Guidelines](https://m3.material.io/components/time-pickers/guidelines)

## Showcase & Tooling

- [x] **Workspace Stub & Wasm Demo Harness (`ui.web`)**
- [x] **GitHub Actions CI & GitHub Pages Deployment**
- [x] **Interactive M3E Component Gallery (Theme/Seed Picker, Motion Toggle, Contrast Toggle)**
- [x] **Headless Unit, Focus, Accessibility & Zero-Alloc Test Suite**
- [x] **Multi-target Verification** — Wasm (`ui.web`) and Linux x86_64 verified locally and in CI; macOS arm64 and Windows x86_64 CI jobs configured in `.github/workflows/ci.yml` (verified on push); Android Vulkan and iOS Metal designed for portability via `caps: []` and `pkg/ui`'s portable primitive subset (mobile SDK builds not executed on hosted runners)
