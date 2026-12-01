# Floating Labels

> لیبل شناور و اعتبارسنجی با CSS

Inputs whose labels float up, with CSS-only validation colors.

## Key techniques

- `:placeholder-shown`
- `:valid / :invalid`
- `sibling selector +`

## Use it when

- Login, signup and contact forms
- Compact forms where the label must stay visible after typing

## Customize

- Brand color: #4f46e5
- Valid and invalid border colors: #22c55e and #ef4444

## Accessibility

- The label wraps the input, so the floating text is the accessible name
- placeholder is a single space and never replaces the label

## Browser support

Widely available

## Files

`index.html`, `style.css`, `script.js`. Open `index.html` in a browser, no build step.

Copy the markup inside `<main class="stage">` and the CSS under `/* Component */`. The `/* Demo stage */` block only centers the demo on the page.
