# Dust Delete

> حذفی که پودر می‌شه

**Live demo:** [open on CodePen](https://codepen.io/thegeekwithme/pen/Qwveyzb)

Delete any HTML element by turning it into dust, column by column, and bring it back with undo. No canvas and no screenshot, only an SVG filter.

## How it works

1. `slice()` makes one copy of the element per column and cuts each copy to its column with `clip-path`.
2. Every column has its own SVG filter. `feTurbulence` draws random noise.
3. `feDisplacementMap` uses that noise to push every pixel in a random direction; raising `scale` from 0 makes the element fall apart into grains.
4. `feColorMatrix` turns the same noise into a mask with a moving threshold, so fewer and fewer grains survive.
5. `paint(dust, p)` starts the columns one after another and drifts them up and to the right. Running p from 1 to 0 is the undo.

## Key techniques

- `SVG feTurbulence noise`
- `SVG feDisplacementMap`
- `feColorMatrix threshold`
- `cloneNode + clip-path slices`
- `requestAnimationFrame`
- `FLIP list animation`

## Use it when

- Deleting a file, message or card should feel final (and fun)
- Easter eggs and playful empty states

## Customize

- Number of columns, speed and distance: SLICES, DURATION and SPREAD in script.js
- Wind direction: the translate() in paint()
- Grain size: baseFrequency (higher = finer)
- Use it on your own element: await snap(el), then remove it; unsnap(el) plays it backwards

## Accessibility

- The dust is inert and only a copy; the real element stays in the page until it is removed
- Focus moves to the next delete button, and a status message announces delete and restore
- prefers-reduced-motion: no dust and no sliding, the row is just removed

## Browser support

All modern browsers (SVG filters on HTML). The filter runs on the CPU in some browsers, so keep it to small elements like rows and cards

## Files

`index.html`, `style.css`, `script.js`. Open `index.html` in a browser, no build step.

Copy the CSS under `/* Component */` and the part of `script.js` above the `Demo` comment, then call `await snap(element)`.
