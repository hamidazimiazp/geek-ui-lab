# CSS Counter Stepper

> مراحل خرید با شمارنده‌های CSS

**Live demo:** [open on CodePen](https://codepen.io/thegeekwithme/pen/azWeWXP)

Checkout stepper numbered by CSS counters.

## Key techniques

- `counter-reset`
- `counter()`
- `::before`

## Use it when

- Checkout, onboarding and multi-step forms

## Customize

- Colors: #16a34a for done and current steps
- Step labels: plain <li> text; numbers come from counter()

## Accessibility

- The current step carries aria-current="step"
- In a real flow steps are usually display-only; the click handler is for the demo

## Browser support

Widely available

## Files

`index.html`, `style.css`, `script.js`. Open `index.html` in a browser, no build step.

Copy the markup inside `<main class="stage">` and the CSS under `/* Component */`. The `/* Demo stage */` block only centers the demo on the page.
