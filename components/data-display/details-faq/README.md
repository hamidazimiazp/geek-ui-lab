# Details FAQ

> آکاردئون سوالات متداول فقط با HTML

**Live demo:** [open on CodePen](https://codepen.io/thegeekwithme/pen/PwmLeVb)

Exclusive accordion with <details name>, zero JavaScript.

## Key techniques

- `<details name>`
- `[open]`
- `::details-content`
- `interpolate-size`

## Use it when

- FAQ or settings sections where only one panel should be open
- Any accordion, with zero JavaScript

## Customize

- Group: the name attribute; each accordion group needs its own name
- Icon: summary::after content and rotate
- Colors: border #172c66 and open background #f3d2c1
- Speed: the block-size transition on details::details-content

## Accessibility

- Native details/summary: keyboard and screen readers work out of the box
- Visible focus ring on summary; animation turns off with prefers-reduced-motion

## Browser support

details[name] exclusive accordion: Baseline 2024. Older browsers simply allow several open panels. Smooth animation (::details-content, interpolate-size) is Chromium-only for now and degrades to an instant toggle

## Files

`index.html`, `style.css`. Open `index.html` in a browser, no build step.

Copy the markup inside `<main class="stage">` and the CSS under `/* Component */`. The `/* Demo stage */` block only centers the demo on the page.
