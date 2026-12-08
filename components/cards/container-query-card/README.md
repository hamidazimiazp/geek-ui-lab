# Container Query Card

> کارتی که به جعبه‌ی خودش نگاه می‌کنه

**Live demo:** [open on CodePen](https://codepen.io/thegeekwithme/pen/vEmPjbN)

A card that changes layout from the width of its container, not the screen.

## Key techniques

- `container-type`
- `@container`

## Use it when

- A card that sits in slots of different widths (sidebar, main column, modal)
- You want component-level responsiveness instead of page breakpoints

## Customize

- The `.size` label under the card only shows which layout is active (small, medium, large); remove it in production
- Breakpoints: the two @container rules (320px and 460px)
- Container: any parent with container-type: inline-size works; the animated .box is only for the demo
- The inline script only prints the box width; drop it in production

## Accessibility

- The thumbnail is decorative; real images need alt text

## Browser support

Container size queries: Baseline 2023

## Files

`index.html`, `style.css`. Open `index.html` in a browser, no build step.

Copy the markup inside `<main class="stage">` and the CSS under `/* Component */`. The `/* Demo stage */` block only centers the demo on the page.
