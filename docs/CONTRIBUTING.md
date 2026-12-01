# Adding a component

1. Pick a planned item from `roadmap.json` (or add a new one to `reels`).
2. Scaffold it:

   ```bash
   node scripts/new.mjs <category> <id>
   # example
   node scripts/new.mjs buttons magnetic-button
   ```

3. Build the demo in `components/<category>/<id>/`:
   - `index.html`: the component markup inside `<main class="stage">`.
   - `style.css`: keep the `/* Demo stage */` block on top, the component under `/* Component */`.
   - `script.js`: only if it is really needed. Keep it short and framework-free.
   - `README.md` and `meta.json`: fill every field. `use_when`, `customize` and `a11y` are what AI agents read to pick and adapt the component.
4. Run `node scripts/build.mjs` to validate and regenerate the catalog, README, SKILL index and roadmap.
5. Open `index.html` in Chrome, Firefox and Safari, try it with the keyboard, and turn on reduced motion.

## Component checklist

- Works with no build step and no dependency.
- Keyboard: every interactive part is reachable and has a visible `:focus-visible` style.
- Looping or large animations stop under `prefers-reduced-motion: reduce`.
- Text has enough contrast.
- Recent features (Baseline 2024 or newer) are listed in `support`, with a fallback when it is cheap.
- Looks good in a 9:16 phone recording, because every component is also a reel.

## Categories

| id | name | Persian |
| --- | --- | --- |
| buttons | Buttons | دکمه‌ها |
| cards | Cards | کارت‌ها |
| forms | Forms | فرم‌ها |
| navigation | Navigation | ناوبری |
| overlays | Overlays | پاپ‌آپ و مودال |
| feedback | Feedback | بازخورد و وضعیت |
| data-display | Data display | نمایش داده |
| layout | Layout | چیدمان |
| effects | Effects | افکت‌ها |
| text | Text | تایپوگرافی |
