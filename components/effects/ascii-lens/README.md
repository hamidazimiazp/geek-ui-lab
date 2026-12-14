# ASCII Lens

> عکسی که از حروف ساخته شده

**Live demo:** [open on CodePen](https://codepen.io/thegeekwithme/pen/qEmGNbN)

A photo, upload or live webcam redrawn as colored text characters on a canvas, with a round lens that reveals the real picture under the pointer.

## How it works

1. The picture is drawn into a tiny canvas, `CELLS` × `CELLS` pixels (72 × 72). Shrinking it averages every block of the photo into one pixel, and each pixel becomes one character.
2. `getImageData` returns every pixel as four numbers: red, green, blue and alpha.
3. Brightness is `0.299·R + 0.587·G + 0.114·B` (the eye sees green as brightest). It picks a character from the ramp `" .:-=+*#%@"`: dark pixels get a space or a dot, bright ones get `#` or `@`.
4. Each character is colored on a pink to indigo gradient from left to right, and dimmed or lit by its brightness.
5. The lens: `ctx.clip()` with a circle, then the real picture is drawn inside it. A ring of scrambled characters around the lens makes it look like it is decoding.
6. A `<video>` is also a valid `drawImage` source, so the Webcam button runs the same steps on every frame.

## Key techniques

- `canvas 2D`
- `getImageData`
- `brightness to character ramp`
- `clip path lens`
- `getUserMedia`

## Use it when

- A hacker, retro or terminal style hero that turns a portrait or product shot into text
- Teaching how images are just numbers: pixels, brightness and getImageData

## Customize

- Sharpness: CELLS in script.js (characters per row)
- Shading: RAMP, the characters from dark to bright
- Lens size and scramble ring: LENS and NOISE
- Your picture: set source to any <img>, <video> or <canvas>
- Colors (hex): --ascii-from, --ascii-to and --ascii-bg on .ascii

## Accessibility

- The canvas has role=img, an aria-label and tabindex=0: arrow keys move the lens (Shift = faster), + and - change its size
- Your photo, Webcam and Invert are real controls with a visible focus ring; Webcam and Invert expose aria-pressed
- prefers-reduced-motion: no animation loop, no idle drift and no scrambled ring; the picture is drawn once after each action

## Browser support

Widely available (canvas 2D, pointer events); the webcam needs HTTPS and permission

## Files

`index.html`, `style.css`, `script.js`. Open `index.html` in a browser, no build step.

Copy the markup inside `<main class="stage">`, the CSS under `/* Component */` and `script.js`. The `/* Demo stage */` block only centers the demo on the page. A photo from another site only works if that server allows CORS, because `getImageData` refuses to read pixels from a cross-origin image.
