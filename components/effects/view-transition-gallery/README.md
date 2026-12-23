# View Transition Gallery

> گالری با View Transitions

**Live demo:** [open on CodePen](https://codepen.io/thegeekwithme/pen/LEywyYr)

A picture grid where the small picture grows into the open view and back, with the View Transition API and no position math.

## How it works

1. The clicked picture gets `view-transition-name: picture`.
2. `document.startViewTransition()` takes a photo of the page, runs your change, and takes another one.
3. In the change, the name moves to the big picture and the dialog opens.
4. The browser sees the same name in both photos and animates position and size by itself. Closing is the same call, the other way round.

## Key techniques

- `document.startViewTransition()`
- `view-transition-name`
- `::view-transition-group`
- `<dialog>`

## Use it when

- Photo galleries, product grids and playlists
- Any list where an item opens into a bigger view

## Customize

- Speed and spring: ::view-transition-group(picture)
- Use <img> instead of the demo SVG pictures
- Columns: grid-template-columns on .gallery
- morph(from, to, change) works for any two elements

## Accessibility

- Tiles are buttons, the viewer is a modal <dialog>: focus stays inside and returns to the tile
- Escape, the close button and the backdrop all close it
- prefers-reduced-motion: it opens instantly

## Browser support

View Transitions: Baseline since October 2025. Older browsers open the picture without the animation

## Files

`index.html`, `style.css`, `script.js`. Open `index.html` in a browser, no build step.

Copy the markup inside `<main class="stage">`, the CSS under `/* Component */` and `script.js`.
