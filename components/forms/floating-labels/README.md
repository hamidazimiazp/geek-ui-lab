# Floating Labels

> لیبل شناور و اعتبارسنجی با CSS

**Live demo:** [open on CodePen](https://codepen.io/thegeekwithme/pen/EamMLrr)

Inputs whose labels float up, with CSS-only validation colors, a check mark and an error hint.

## Key techniques

- `:placeholder-shown`
- `:user-invalid / :user-valid`
- `:has()`
- `sibling selector + ~`

## Use it when

- Login, signup and contact forms
- Compact forms where the label must stay visible after typing

## Customize

- Brand color: --brand (#4f46e5)
- Valid and invalid colors: --ok (#16a34a) and --bad (#dc2626)
- Hint text inside each .fl-hint

## Accessibility

- The label wraps the input, so the floating text is the accessible name
- placeholder is a single space and never replaces the label
- The hint is linked with aria-describedby
- Fields only turn red after the user has typed and left them (:user-invalid)

## Browser support

Widely available

## Files

`index.html`, `style.css`, `script.js`. Open `index.html` in a browser, no build step.

Copy the markup inside `<main class="stage">` and the CSS under `/* Component */`. The `/* Demo stage */` block only centers the demo on the page.
