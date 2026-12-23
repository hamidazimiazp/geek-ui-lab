# Logo Marquee

> نوار لوگوی بی‌پایان

**Live demo:** [open on CodePen](https://codepen.io/thegeekwithme/pen/ZYKgKwo)

Infinite logo strip with faded edges and pause on hover.

## Key techniques

- `@keyframes`
- `mask-image`
- `animation-play-state`

## Use it when

- Client logos, tech stacks, testimonials strips

## Customize

- Speed: 14s in .track animation
- Gap: 14px (the keyframe uses half of it)
- Edge fade: the mask-image gradient

## Accessibility

- The duplicated items are aria-hidden
- Pauses on hover and stops for reduced motion

## Browser support

Widely available

## Files

`index.html`, `style.css`. Open `index.html` in a browser, no build step.

Copy the markup inside `<main class="stage">` and the CSS under `/* Component */`. The `/* Demo stage */` block only centers the demo on the page.
