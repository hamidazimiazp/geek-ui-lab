---
name: geek-ui-lab
description: A categorized kit of modern, dependency-free UI components (plain HTML and CSS, minimal JavaScript) from geek.with.me. Use it when building or styling web UI such as buttons, cards, forms, navigation, popovers and modals, toasts and steppers, accordions and tables, layouts, hover or scroll effects and typography, and you want a tested modern-CSS pattern to copy and adapt instead of writing it from scratch.
---

# Geek UI Lab

A kit of small, framework-free UI components. Each one is a folder with plain `index.html`, `style.css`, an optional `script.js`, a `README.md` and a machine-readable `meta.json`.

## How to use this kit

1. **Find a candidate.** Look at the component index below, or read `catalog.json` for the full data (category, techniques, `use_when`, support). Pick by category first, then by `use_when`.
2. **Read the component.** Open `components/<category>/<id>/meta.json`, then `index.html`, `style.css` and `script.js` if it exists.
3. **Copy only the component.**
   - Markup: everything inside `<main class="stage">`.
   - CSS: everything under the `/* Component */` comment. The `/* Demo stage */` block only centers the demo on its page; do not copy it.
   - JS: `script.js` when present. It is always short and framework-free.
4. **Adapt it to the project.**
   - Rename classes to the project's naming (BEM, utility classes, CSS Modules). Short demo class names like `.c` or `.t` should become descriptive.
   - Replace hard-coded colors, radii and fonts with the project's design tokens. If the project has none, use `tokens/tokens.css` from this kit.
   - For React, Vue, Svelte or similar, turn the markup into a component and keep the CSS as a stylesheet or module. Event listeners in `script.js` become effects or handlers.
   - Keep every point in the component's `a11y` list (labels, `aria-*`, `:focus-visible`, `prefers-reduced-motion`).
5. **Check support.** Read `support` in `meta.json`. If a feature is recent (Baseline 2024 or newer), mention it to the user and add a fallback when the project targets older browsers.

## Rules

- Prefer the platform: these components use native HTML and modern CSS (`:has()`, container queries, Popover API, `details[name]`, scroll-driven animations) instead of libraries. Do not add a dependency to reproduce one.
- Only components listed in the index exist. Items in `roadmap.json` that have no folder yet are planned, not available.
- Don't copy the demo text ("Fast", "Ships in 2 days" and so on) into a real product; use the project's content.
- When you use a component, tell the user its id so they can open the original demo.

## Component index

<!-- index:start -->
### Cards

- `container-query-card` (components/cards/container-query-card): A card that changes layout from the width of its container, not the screen.
- `holo-card` (components/cards/holo-card): A trading-card style card that tilts in 3D toward the pointer (or the phone's gyroscope) while a rainbow foil and a glare slide across it.
- `rotating-gradient-border` (components/cards/rotating-gradient-border): A card with an animated conic-gradient border.
- `spotlight-cards` (components/cards/spotlight-cards): Dark cards with a radial light that follows the pointer across the grid.

### Forms

- `floating-labels` (components/forms/floating-labels): Inputs whose labels float up, with CSS-only validation colors, a check mark and an error hint.

### Navigation

- `magnetic-dock` (components/navigation/magnetic-dock): A macOS style dock: icons grow under the pointer and push their neighbours aside, smoothly.

### Overlays

- `popover-share-sheet` (components/overlays/popover-share-sheet): Share sheet built with the Popover API and an entry animation.

### Feedback

- `css-counter-stepper` (components/feedback/css-counter-stepper): Checkout stepper numbered by CSS counters.
- `dynamic-island` (components/feedback/dynamic-island): A black pill that springs into any size to show music, a call or a finished task, and splits into two blobs like a drop of water.
- `stacked-toasts` (components/feedback/stacked-toasts): Toast stack that fans out on hover, driven by one --i variable.

### Data display

- `before-after-compare` (components/data-display/before-after-compare): Image compare slider powered by clip-path and a range input.
- `details-faq` (components/data-display/details-faq): Exclusive accordion with <details name>, zero JavaScript.

### Layout

- `bento-grid` (components/layout/bento-grid): Dashboard bento layout from grid-template-areas, remapped in small containers.

### Effects

- `animated-underlines` (components/effects/animated-underlines): Link underlines drawn with background-size gradients.
- `ascii-lens` (components/effects/ascii-lens): A photo, upload or live webcam redrawn as colored text characters on a canvas, with a round lens that reveals the real picture under the pointer.
- `audio-visualizer` (components/effects/audio-visualizer): A circular visualizer that turns any sound (a built-in beat, your own song or the microphone) into bars around a ring, with a waveform and a core that pulses with the bass.
- `black-hole-grid` (components/effects/black-hole-grid): A spacetime grid that bends toward a black hole under the pointer, with a click shockwave, built from gravity plus springs on a canvas.
- `dust-delete` (components/effects/dust-delete): Delete any HTML element by turning it into dust, column by column, and bring it back with undo. No canvas and no screenshot, only an SVG filter.
- `liquid-metal` (components/effects/liquid-metal): A word made of chrome that melts into drops and follows the pointer. One small WebGL shader, no 3D model and no library.
- `logo-marquee` (components/effects/logo-marquee): Infinite logo strip with faded edges and pause on hover.
- `particle-text` (components/effects/particle-text): Text drawn as canvas particles that scatter from the pointer, spring back, and morph into a new word.
- `tearable-cloth` (components/effects/tearable-cloth): A hanging cloth mesh simulated with Verlet physics: drag to pull it, swipe fast to tear it apart.
- `text-behind` (components/effects/text-behind): Text standing inside a picture: behind the mountain, in front of the sky. Layers move by depth with the pointer.
- `view-transition-gallery` (components/effects/view-transition-gallery): A picture grid where the small picture grows into the open view and back, with the View Transition API and no position math.
<!-- index:end -->

## Files

- `catalog.json`: generated list of every ready component with its metadata.
- `components/<category>/<id>/`: the components.
- `tokens/tokens.css`: the kit's design tokens (colors, radius, spacing, motion).
- `roadmap.json`: planned components and the publishing schedule.
- `docs/component-schema.json`: the shape of `meta.json`.
