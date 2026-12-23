# Text Behind

> متنی که می‌ره پشت کوه

**Live demo:** [open on CodePen](https://codepen.io/thegeekwithme/pen/Eamqmxb)

Text standing inside a picture: behind the mountain, in front of the sky. Layers move by depth with the pointer.

## How it works

1. The picture is split into layers, from the sky to the trees, stacked in HTML order.
2. The text is one more layer in the middle, so everything after it covers it.
3. Every layer has a depth `--d`. `translate` multiplies it by the pointer position, so close layers move more.
4. `script.js` only writes `--x` and `--y`, from -1 to 1, and eases them.

## Key techniques

- `stacked layers`
- `custom properties (--x, --y, --d)`
- `translate + calc()`
- `container query units`
- `pointermove`

## Use it when

- Hero sections with a landscape, a product or a person
- Posters and covers that need depth without 3D

## Customize

- Depth of a layer: --d (0 is far, 1 is close)
- Strength: --move on .depth
- Your own photo: use the photo as the back layer and a cut-out PNG of the subject as the front layer
- Text position: padding-top on .depth-text

## Accessibility

- The scene has role="img" and one label that describes it
- prefers-reduced-motion: the layers stay still
- The effect is only decoration, nothing depends on the pointer

## Browser support

All modern browsers (container query units: Baseline since February 2023)

## Files

`index.html`, `style.css`, `script.js`. Open `index.html` in a browser, no build step.

Copy the markup inside `<main class="stage">`, the CSS under `/* Component */` and `script.js`. Keep the layer order: back to front.
