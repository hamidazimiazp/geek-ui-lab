# Details FAQ

> آکاردئون سوالات متداول فقط با HTML

Exclusive accordion with <details name>, zero JavaScript.

## Key techniques

- `<details name>`
- `::marker`
- `[open]`

## Use it when

- FAQ or settings sections where only one panel should be open
- Any accordion, with zero JavaScript

## Customize

- Group: the name attribute; each accordion group needs its own name
- Icon: summary::after content and rotate
- Colors: border #172c66 and open background #f3d2c1

## Accessibility

- Native details/summary: keyboard and screen readers work out of the box

## Browser support

details[name] exclusive accordion: Baseline 2024. Older browsers simply allow several open panels

## Files

`index.html`, `style.css`. Open `index.html` in a browser, no build step.

Copy the markup inside `<main class="stage">` and the CSS under `/* Component */`. The `/* Demo stage */` block only centers the demo on the page.
