# Stacked Toasts

> اعلان‌های روی هم که باز میشن

**Live demo:** [open on CodePen](https://codepen.io/thegeekwithme/pen/JoNgNxz)

Toast stack that fans out on hover, driven by one --i variable.

## Key techniques

- `custom properties`
- `calc()`
- `transition`

## Use it when

- Notification stacks and recent-activity widgets

## Customize

- Stacked offset and scale: 10px and .05 in the .t transform
- Expanded spacing: 70px in the :hover rule

## Accessibility

- The stack is a role=status live region; new toasts are announced

## Browser support

Widely available

## Files

`index.html`, `style.css`. Open `index.html` in a browser, no build step.

Copy the markup inside `<main class="stage">` and the CSS under `/* Component */`. The `/* Demo stage */` block only centers the demo on the page.
