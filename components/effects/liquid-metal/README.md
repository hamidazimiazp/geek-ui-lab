# Liquid Metal

> متنی از فلز مایع

**Live demo:** [open on CodePen](https://codepen.io/thegeekwithme/pen/emWqWYW)

A word made of chrome that melts into drops and follows the pointer. One small WebGL shader, no 3D model and no library.

## How it works

1. The word is drawn once to a hidden canvas, blurred. Every pixel now says how much metal is there.
2. Each drop adds `r² / distance²` (softened in the middle) to the same field, so drops and letters melt together.
3. The shader keeps the pixels where the field is above 0.5.
4. The slope of the field gives the direction of the surface, and `room()` decides what that direction reflects: bright sky, dark horizon, warm ground.

## Key techniques

- `WebGL fragment shader`
- `metaballs (one shared field)`
- `blurred text as a height map`
- `surface normals from the slope`
- `fake environment reflection`

## Use it when

- A hero title or logo that should feel physical
- Launch pages, portfolios, music and event sites

## Customize

- The word: data-text on .metal (keep the .metal-text heading the same)
- Metal colors: sky and ground in room()
- Number of drops: DROPS; their size: the radius in the demo part
- Draw it yourself: liquidMetal(canvas, text).draw(seconds, drops)

## Accessibility

- The word is a real heading; the canvas is hidden from screen readers
- prefers-reduced-motion: one still frame, no drops
- Without WebGL the plain text is shown

## Browser support

All modern browsers (WebGL 1). It stops drawing when it is off screen

## Files

`index.html`, `style.css`, `script.js`. Open `index.html` in a browser, no build step.

Copy the CSS under `/* Component */` and the part of `script.js` above the `Demo` comment, then call `liquidMetal(canvas, "TEXT")` and `draw()` on every frame.
