# Magnetic Dock

> داک مک با آیکون‌های مغناطیسی

**Live demo:** [open on CodePen](https://codepen.io/thegeekwithme/pen/ogWKWNM)

A macOS style dock: icons grow under the pointer and push their neighbours aside, smoothly.

## How it works

1. The pointer position is counted in icons, so the distance to icon `i` is just `i - pointer`.
2. `hill()` turns the distance into a scale: 2 under the pointer, 1 far away, a cosine curve between.
3. The scale changes the real `width`, not `transform`, so the neighbours move aside.
4. On every frame the scale goes 22% closer to its goal, and the loop stops when nothing moves.

## Key techniques

- `cosine falloff`
- `custom property --s`
- `real width instead of transform`
- `requestAnimationFrame easing`
- `backdrop-filter`

## Use it when

- App launchers, portfolio navigation, tool pickers
- A small set of icons (5 to 9) that should feel alive

## Customize

- Biggest size: MAX; how far it reaches: REACH
- Softness: 0.22 in update() (lower = slower)
- Icon size: --size on .dock
- Icon colors: --a and --b on each .dock-item

## Accessibility

- Links in a labelled <nav>; every icon has a text label
- Keyboard focus magnifies the icon like the pointer does
- prefers-reduced-motion: no growing and no bounce

## Browser support

All modern browsers (backdrop-filter: Baseline since September 2024)

## Files

`index.html`, `style.css`, `script.js`. Open `index.html` in a browser, no build step.

Copy the markup inside `<main class="stage">`, the CSS under `/* Component */` and `script.js`.
