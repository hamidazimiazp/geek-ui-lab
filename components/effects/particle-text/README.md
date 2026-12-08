# Particle Text

> متنی که از هزاران نقطه ساخته شده

**Live demo:** [open on CodePen](https://codepen.io/thegeekwithme/pen/ogWVdVv)

Text drawn as canvas particles that scatter from the pointer, spring back, and morph into a new word.

## How it works

1. Draw the word with `ctx.fillText()` on the canvas.
2. Read the pixels back with `ctx.getImageData()` and keep every Nth pixel whose alpha is above 128. Each one is a dot with a home position.
3. Every frame, a dot near the pointer gets pushed away, then a spring pulls it back home with some friction: `v = (v + (home - pos) * 0.05) * 0.85`.
4. `setText()` gives the same dots new homes, so they fly into the next word.

## Key techniques

- `canvas fillText`
- `getImageData`
- `spring physics`
- `requestAnimationFrame`

## Use it when

- A hero title or 404 page that people want to play with
- Morphing between short words, numbers or a logo mark

## Customize

- Dot density: GAP in script.js (smaller = more dots, more CPU)
- Push strength and range: RADIUS and the force factor in tick()
- Colors: --pt-from and --pt-to on .particle-text
- Words: the buttons in .pt-words, or call setText() yourself

## Accessibility

- The canvas has role=img and an aria-label that always holds the current word
- Word buttons are real buttons with aria-pressed and a visible focus ring
- prefers-reduced-motion: dots sit still and never fly or scatter

## Browser support

Widely available (canvas 2D)

## Files

`index.html`, `style.css`, `script.js`. Open `index.html` in a browser, no build step.

Copy the markup inside `<main class="stage">`, the CSS under `/* Component */` and `script.js`. The `/* Demo stage */` block only centers the demo on the page.
