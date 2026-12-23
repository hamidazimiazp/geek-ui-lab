# Popover Share Sheet

> پنجره‌ی Share با Popover API

**Live demo:** [open on CodePen](https://codepen.io/thegeekwithme/pen/RNVXVdP)

Share sheet built with the Popover API and an entry animation.

## Key techniques

- `popover`
- `popovertarget`
- `@starting-style`

## Use it when

- Share menus, small action sheets and menus that close on outside click

## Customize

- Targets: the links in .row (each sets its own --c color)
- Animation: the transition on .sheet and the @starting-style block

## Accessibility

- Popover gives outside click and Esc dismissal for free
- Each target is a real link with an aria-label

## Browser support

Popover API and @starting-style: Baseline 2024

## Files

`index.html`, `style.css`. Open `index.html` in a browser, no build step.

Copy the markup inside `<main class="stage">` and the CSS under `/* Component */`. The `/* Demo stage */` block only centers the demo on the page.
