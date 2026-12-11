# Black Hole Grid

> شبکه‌ای که سیاه‌چاله خمش می‌کنه

**Live demo:** [open on CodePen](https://codepen.io/thegeekwithme/pen/WbjWMNE)

A spacetime grid that bends toward a black hole under the pointer, with a click shockwave, built from gravity plus springs on a canvas.

## How it works

1. The background is a grid of points. Each point keeps its home position, its current position and a velocity.
2. Gravity: every frame each point is pulled toward the hole with a force of `MASS / d²` (softened by `+1600` so it never explodes near the center, and capped).
3. Spring: each point is also pulled back toward home by `(home - now) * SPRING`. Gravity against the spring is what makes the dent.
4. Damping: the velocity is multiplied by `DAMPING` every frame, so the grid wobbles like jelly and then settles.
5. Shockwave: a click adds a ring whose radius grows every frame. Points whose home sits on the ring get kicked outward.
6. Lines are colored by how far their point was pulled, so the dent glows.

## Key techniques

- `canvas 2D`
- `inverse-square gravity`
- `spring physics`
- `pointer and keyboard events`

## Use it when

- A space, science or dark-theme hero that reacts to the cursor
- Teaching forces, springs and damping with a few lines of code

## Customize

- Grid density: CELL in script.js
- Pull strength and wobble: MASS, SPRING and DAMPING
- Shockwave speed: WAVE_SPEED
- Colors (hex): --warp-calm, --warp-hot and --warp-ring on .warp

## Accessibility

- The canvas has role=img, an aria-label and tabindex=0: arrow keys move the hole (Shift = faster), Enter or Space sends a shockwave
- Shockwave and Heavier are real buttons with a visible focus ring
- prefers-reduced-motion: no animation loop and no idle drift; the bent grid is solved to rest and drawn once after each action

## Browser support

Widely available (canvas 2D, pointer events)

## Files

`index.html`, `style.css`, `script.js`. Open `index.html` in a browser, no build step.

Copy the markup inside `<main class="stage">`, the CSS under `/* Component */` and `script.js`. The `/* Demo stage */` block only centers the demo on the page.
