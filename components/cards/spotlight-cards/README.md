# Spotlight Cards

> کارت‌هایی با نور دنبال موس

**Live demo:** [open on CodePen](https://codepen.io/thegeekwithme/pen/yybwjZj)

Dark cards with a radial light that follows the pointer across the grid.

## Key techniques

- `radial-gradient`
- `custom properties`
- `pointermove`

## Use it when

- Feature or pricing grids on dark backgrounds
- A subtle hover effect that follows the pointer

## Customize

- Light size and color: radial-gradient(200px circle ..., #a78bfa66 ...) in .c::before
- Columns: grid-template-columns on .grid

## Accessibility

- Purely decorative; it adds no information, so keyboard users miss nothing

## Browser support

Widely available

## Files

`index.html`, `style.css`, `script.js`. Open `index.html` in a browser, no build step.

Copy the markup inside `<main class="stage">` and the CSS under `/* Component */`. The `/* Demo stage */` block only centers the demo on the page.
