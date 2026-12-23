# Bento Grid

> چیدمان Bento با grid-template-areas

**Live demo:** [open on CodePen](https://codepen.io/thegeekwithme/pen/yybmbZp)

Dashboard bento layout from grid-template-areas, remapped in small containers.

## Key techniques

- `grid-template-areas`
- `@container`
- `minmax()`

## Use it when

- Dashboards, feature overviews and portfolio sections

## Customize

- Layout map: the grid-template-areas strings on .bento
- Small layout: the @container rule; the parent must be a container (container-type)

## Accessibility

- Keep the DOM order meaningful; the grid map only changes visual order

## Browser support

Grid: widely available. Container queries: Baseline 2023

## Files

`index.html`, `style.css`. Open `index.html` in a browser, no build step.

Copy the markup inside `<main class="stage">` and the CSS under `/* Component */`. The `/* Demo stage */` block only centers the demo on the page.
