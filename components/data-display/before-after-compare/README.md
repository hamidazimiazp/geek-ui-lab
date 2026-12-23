# Before/After Compare

> مقایسه‌ی قبل و بعد

**Live demo:** [open on CodePen](https://codepen.io/thegeekwithme/pen/ogWKWmr)

Image compare slider powered by clip-path and a range input.

## Key techniques

- `clip-path: inset()`
- `input[type=range]`
- `custom properties`

## Use it when

- Before/after photos, theme previews, image edits

## Customize

- Swap .day and .night backgrounds for real images (background-image or <img> with object-fit)
- Start position: --p and the input value

## Accessibility

- A real range input: keyboard arrows and touch work; aria-label describes it

## Browser support

Widely available

## Files

`index.html`, `style.css`, `script.js`. Open `index.html` in a browser, no build step.

Copy the markup inside `<main class="stage">` and the CSS under `/* Component */`. The `/* Demo stage */` block only centers the demo on the page.
