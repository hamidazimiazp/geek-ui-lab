# Dynamic Island

> کپسول زنده مثل Dynamic Island آیفون

**Live demo:** [open on CodePen](https://codepen.io/thegeekwithme/pen/bNWXEOb)

A black pill that springs into any size to show music, a call or a finished task, and splits into two blobs like a drop of water.

## How it works

1. All views are stacked in the middle of the island, each at its natural size, and only the active one is visible.
2. `script.js` measures the next view with `offsetWidth` / `offsetHeight` and writes `--w` and `--h`.
3. CSS transitions the size with `linear()`: the list of numbers is a sampled damped spring, so it goes past 1 and comes back. That is the bounce.
4. Meanwhile the old content blurs and shrinks out and the new one sharpens in, which hides the swap.
5. For the split, a small black circle leaves the body. The goo filter blurs both shapes, then a color matrix makes the alpha hard again, so they stretch and snap apart like liquid. Only the black shapes are filtered; the content above stays sharp.

## Key techniques

- `CSS linear() spring easing`
- `offsetWidth / offsetHeight measuring`
- `SVG goo filter (feGaussianBlur + feColorMatrix)`
- `blur + scale crossfade`
- `CSS custom properties from JS`

## Use it when

- Live status in a web app: uploads, deploys, calls, now playing
- A compact notification that grows only when it has something to say

## Customize

- Bounce: the --spring linear() curve and --time on .island
- Distance between the two blobs: --gap
- New state: add an .island-view with a data-name, no size needed, it is measured
- Goo thickness: stdDeviation in the #island-goo filter

## Accessibility

- Views live in a role="status" region; hidden views use visibility: hidden, so only the active one is read
- State buttons are real buttons with aria-pressed and a visible focus ring
- prefers-reduced-motion: the island switches instantly, no spring and no looping bars

## Browser support

Baseline since December 2023 (linear() easing); SVG filters on HTML work in all modern browsers

## Files

`index.html`, `style.css`, `script.js`. Open `index.html` in a browser, no build step.

Copy the `.island` markup, the hidden `<svg>` with the `island-goo` filter, the CSS under `/* Component */` and `script.js`. The `/* Demo stage */` block only draws the screen and buttons.
