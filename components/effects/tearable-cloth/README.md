# Tearable Cloth

> پارچه‌ای که با موس پاره می‌شه

**Live demo:** [open on CodePen](https://codepen.io/thegeekwithme/pen/pvPYBqa)

A hanging cloth mesh simulated with Verlet physics: drag to pull it, swipe fast to tear it apart.

## How it works

1. The cloth is a grid of points. Each point stores its position now and last frame, nothing else.
2. Verlet step: the velocity is `now - before`, so `next = now + (now - before) * 0.99 + gravity`.
3. Every pair of neighbours is joined by a stick of fixed length. A few times per frame each stick moves both its ends back toward that length, which keeps the cloth in shape.
4. Tearing is just deleting sticks: the ones whose middle lies on the pointer's path during a fast swipe, and any stick stretched past `TEAR_AT` times its length.

## Key techniques

- `canvas 2D`
- `Verlet integration`
- `distance constraints`
- `pointer events`

## Use it when

- A playful hero, 404 or empty state that rewards the visitor for touching it
- Teaching game-style physics with very little code

## Customize

- Cloth size and detail: COLS and ROWS in script.js
- Weight and stiffness: GRAVITY and ITERATIONS
- How easily it tears: TEAR_AT and FAST_SWIPE
- Colors: --cloth-top, --cloth-bottom and --cloth-pin on .cloth

## Accessibility

- The canvas has role=img and an aria-label that explains the interaction
- Cut it and Reset are real buttons with a visible focus ring, so the demo works from the keyboard
- prefers-reduced-motion: no animation loop; the cloth is drawn at rest and only changes after an action

## Browser support

Widely available (canvas 2D, pointer events)

## Files

`index.html`, `style.css`, `script.js`. Open `index.html` in a browser, no build step.

Copy the markup inside `<main class="stage">`, the CSS under `/* Component */` and `script.js`. The `/* Demo stage */` block only centers the demo on the page.
