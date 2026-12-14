# Holographic Card

> کارت هولوگرافیک سه‌بعدی

**Live demo:** [open on CodePen](https://codepen.io/thegeekwithme/pen/jEmorgE)

A trading-card style card that tilts in 3D toward the pointer (or the phone's gyroscope) while a rainbow foil and a glare slide across it.

## How it works

1. `pointermove` gives the pointer position; divided by the card size it becomes two numbers from 0 to 1.
2. `script.js` eases toward that position every frame and writes four CSS variables: `--rx`/`--ry` (tilt in degrees), `--px`/`--py` (pointer in %), plus `--o` (foil strength).
3. CSS does the rest: `perspective` on the wrapper + `rotateX(var(--rx)) rotateY(var(--ry))` tilts the card toward you.
4. The foil is a rainbow `repeating-linear-gradient` at 300% size; `background-position: var(--px) var(--py)` slides it as you move, and `mix-blend-mode: color-dodge` makes it shine only on lit parts.
5. The glare is a white `radial-gradient` centered at `var(--px) var(--py)` with `mix-blend-mode: overlay`.
6. On phones, `deviceorientation` (gamma/beta) feeds the same function, so tilting the phone tilts the card.

## Key techniques

- `CSS 3D transforms (perspective, rotateX/Y)`
- `CSS custom properties from JS`
- `mix-blend-mode color-dodge`
- `repeating-linear-gradient foil`
- `pointer events`
- `DeviceOrientation`

## Use it when

- A premium product, membership or NFT-style collectible card
- Pricing tiers or achievements that should feel special to touch

## Customize

- Tilt strength: MAX in script.js and perspective on .holo-wrap
- Foil colors: the stops of the first repeating-linear-gradient in .holo-foil
- Foil strength: opacity and filter on .holo-foil
- Card content: anything inside .holo-face

## Accessibility

- The card is focusable with an aria-label; arrow keys tilt it, Escape resets it
- Visible focus ring on the card
- prefers-reduced-motion: no 3D tilt and no easing; the foil still follows the pointer
- Decorative foil and glare layers are aria-hidden

## Browser support

Widely available (3D transforms, mix-blend-mode, pointer events); gyroscope on phones, iOS asks for permission

## Files

`index.html`, `style.css`, `script.js`. Open `index.html` in a browser, no build step.

Copy the markup inside `<main class="stage">` (the gyroscope button is optional), the CSS under `/* Component */` and `script.js`.
