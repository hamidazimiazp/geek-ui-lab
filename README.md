# Geek UI Lab

A categorized kit of modern UI components from the [@geek.with.me](https://www.instagram.com/geek.with.me/) reels.
Plain HTML and CSS, a few lines of JavaScript only when it is really needed, no build step and no dependencies.

Live demos: [codepen.io/thegeekwithme](https://codepen.io/thegeekwithme) · Telegram: [@thegeekwithme](https://t.me/thegeekwithme) · YouTube: [@thegeekwithme](https://www.youtube.com/@thegeekwithme)

It works two ways:

- **For people:** open a component folder, open `index.html`, read the code, copy what you need.
- **For AI agents:** the repo is an installable skill (`SKILL.md`). Claude, Codex, Gemini and other agents can read the catalog and use these components when they build UI for you.

> کیت کامپوننت‌های رابط کاربری پیج geek.with.me. هر کامپوننت یک پوشه است: `index.html` رو باز کن و کد رو بخون. همین ریپو یک اسکیل هم هست که هوش مصنوعی‌ها (Claude، Codex، Gemini) می‌تونن نصبش کنن و از کامپوننت‌هاش استفاده کنن.

<!-- progress:start -->
**24 ready** · 30 planned · 10 categories. Full plan: [docs/ROADMAP.md](docs/ROADMAP.md)
<!-- progress:end -->

## Categories

<!-- categories:start -->
| Category | Ready | Planned |
| --- | --- | --- |
| Buttons · دکمه‌ها | 0 | 6 |
| Cards · کارت‌ها | 4 | 3 |
| Forms · فرم‌ها | 1 | 6 |
| Navigation · ناوبری | 1 | 5 |
| Overlays · پاپ‌آپ و مودال | 1 | 4 |
| Feedback · بازخورد و وضعیت | 3 | 4 |
| Data display · نمایش داده | 2 | 3 |
| Layout · چیدمان | 1 | 4 |
| Effects · افکت‌ها | 11 | 3 |
| Text · تایپوگرافی | 0 | 3 |
<!-- categories:end -->

## Components

<!-- components:start -->
### Cards · کارت‌ها

| Component | What you learn | JS | Demo |
| --- | --- | --- | --- |
| [Container Query Card](components/cards/container-query-card) | `container-type`, `@container` | none | [CodePen](https://codepen.io/thegeekwithme/pen/vEmPjbN) |
| [Holographic Card](components/cards/holo-card) | `CSS 3D transforms (perspective, rotateX/Y)`, `CSS custom properties from JS`, `mix-blend-mode color-dodge`, `repeating-linear-gradient foil`, `pointer events`, `DeviceOrientation` | a few lines | [CodePen](https://codepen.io/thegeekwithme/pen/jEmorgE) |
| [Rotating Gradient Border](components/cards/rotating-gradient-border) | `conic-gradient`, `@keyframes`, `inset` | none | [CodePen](https://codepen.io/thegeekwithme/pen/qEmvYgz) |
| [Spotlight Cards](components/cards/spotlight-cards) | `radial-gradient`, `custom properties`, `pointermove` | a few lines | [CodePen](https://codepen.io/thegeekwithme/pen/yybwjZj) |

### Forms · فرم‌ها

| Component | What you learn | JS | Demo |
| --- | --- | --- | --- |
| [Floating Labels](components/forms/floating-labels) | `:placeholder-shown`, `:user-invalid / :user-valid`, `:has()`, `sibling selector + ~` | a few lines | [CodePen](https://codepen.io/thegeekwithme/pen/EamMLrr) |

### Navigation · ناوبری

| Component | What you learn | JS | Demo |
| --- | --- | --- | --- |
| [Magnetic Dock](components/navigation/magnetic-dock) | `cosine falloff`, `custom property --s`, `real width instead of transform`, `requestAnimationFrame easing`, `backdrop-filter` | a few lines | [CodePen](https://codepen.io/thegeekwithme/pen/ogWKWNM) |

### Overlays · پاپ‌آپ و مودال

| Component | What you learn | JS | Demo |
| --- | --- | --- | --- |
| [Popover Share Sheet](components/overlays/popover-share-sheet) | `popover`, `popovertarget`, `@starting-style` | none | [CodePen](https://codepen.io/thegeekwithme/pen/RNVXVdP) |

### Feedback · بازخورد و وضعیت

| Component | What you learn | JS | Demo |
| --- | --- | --- | --- |
| [CSS Counter Stepper](components/feedback/css-counter-stepper) | `counter-reset`, `counter()`, `::before` | a few lines | [CodePen](https://codepen.io/thegeekwithme/pen/azWeWXP) |
| [Dynamic Island](components/feedback/dynamic-island) | `CSS linear() spring easing`, `offsetWidth / offsetHeight measuring`, `SVG goo filter (feGaussianBlur + feColorMatrix)`, `blur + scale crossfade`, `CSS custom properties from JS` | a few lines | [CodePen](https://codepen.io/thegeekwithme/pen/bNWXEOb) |
| [Stacked Toasts](components/feedback/stacked-toasts) | `custom properties`, `calc()`, `transition` | none | [CodePen](https://codepen.io/thegeekwithme/pen/JoNgNxz) |

### Data display · نمایش داده

| Component | What you learn | JS | Demo |
| --- | --- | --- | --- |
| [Before/After Compare](components/data-display/before-after-compare) | `clip-path: inset()`, `input[type=range]`, `custom properties` | a few lines | [CodePen](https://codepen.io/thegeekwithme/pen/ogWKWmr) |
| [Details FAQ](components/data-display/details-faq) | `<details name>`, `[open]`, `::details-content`, `interpolate-size` | none | [CodePen](https://codepen.io/thegeekwithme/pen/PwmLeVb) |

### Layout · چیدمان

| Component | What you learn | JS | Demo |
| --- | --- | --- | --- |
| [Bento Grid](components/layout/bento-grid) | `grid-template-areas`, `@container`, `minmax()` | none | [CodePen](https://codepen.io/thegeekwithme/pen/yybmbZp) |

### Effects · افکت‌ها

| Component | What you learn | JS | Demo |
| --- | --- | --- | --- |
| [Animated Underlines](components/effects/animated-underlines) | `background-size`, `linear-gradient`, `transition` | none | [CodePen](https://codepen.io/thegeekwithme/pen/JoNzvxq) |
| [ASCII Lens](components/effects/ascii-lens) | `canvas 2D`, `getImageData`, `brightness to character ramp`, `clip path lens`, `getUserMedia` | a few lines | [CodePen](https://codepen.io/thegeekwithme/pen/qEmGNbN) |
| [Audio Visualizer](components/effects/audio-visualizer) | `Web Audio API`, `AnalyserNode`, `FFT getByteFrequencyData`, `getByteTimeDomainData`, `canvas 2D`, `getUserMedia` | a few lines | [CodePen](https://codepen.io/thegeekwithme/pen/bNWyePP) |
| [Black Hole Grid](components/effects/black-hole-grid) | `canvas 2D`, `inverse-square gravity`, `spring physics`, `pointer and keyboard events` | a few lines | [CodePen](https://codepen.io/thegeekwithme/pen/WbjWMNE) |
| [Dust Delete](components/effects/dust-delete) | `SVG feTurbulence noise`, `SVG feDisplacementMap`, `feColorMatrix threshold`, `cloneNode + clip-path slices`, `requestAnimationFrame`, `FLIP list animation` | a few lines | [CodePen](https://codepen.io/thegeekwithme/pen/Qwveyzb) |
| [Liquid Metal](components/effects/liquid-metal) | `WebGL fragment shader`, `metaballs (one shared field)`, `blurred text as a height map`, `surface normals from the slope`, `fake environment reflection` | a few lines | [CodePen](https://codepen.io/thegeekwithme/pen/emWqWYW) |
| [Logo Marquee](components/effects/logo-marquee) | `@keyframes`, `mask-image`, `animation-play-state` | none | [CodePen](https://codepen.io/thegeekwithme/pen/ZYKgKwo) |
| [Particle Text](components/effects/particle-text) | `canvas fillText`, `getImageData`, `spring physics`, `requestAnimationFrame` | a few lines | [CodePen](https://codepen.io/thegeekwithme/pen/ogWVdVv) |
| [Tearable Cloth](components/effects/tearable-cloth) | `canvas 2D`, `Verlet integration`, `distance constraints`, `pointer events` | a few lines | [CodePen](https://codepen.io/thegeekwithme/pen/pvPYBqa) |
| [Text Behind](components/effects/text-behind) | `stacked layers`, `custom properties (--x, --y, --d)`, `translate + calc()`, `container query units`, `pointermove` | a few lines | [CodePen](https://codepen.io/thegeekwithme/pen/Eamqmxb) |
| [View Transition Gallery](components/effects/view-transition-gallery) | `document.startViewTransition()`, `view-transition-name`, `::view-transition-group`, `<dialog>` | a few lines | [CodePen](https://codepen.io/thegeekwithme/pen/LEywyYr) |
<!-- components:end -->

## Use it with AI

The repo root is a skill folder: `SKILL.md` tells the agent how to find a component in `catalog.json`, what to copy and how to adapt it to your project.

**Claude Code**

```bash
# for all your projects
git clone https://github.com/hamidazimiazp/geek-ui-lab ~/.claude/skills/geek-ui-lab
# or only for one project
git clone https://github.com/hamidazimiazp/geek-ui-lab .claude/skills/geek-ui-lab
```

**Claude app (claude.ai)**: download the repo as a ZIP and upload it in Settings › Capabilities › Skills.

**OpenAI Codex**

```bash
git clone https://github.com/hamidazimiazp/geek-ui-lab ~/.codex/skills/geek-ui-lab
```

**Gemini CLI, Cursor and other agents**: clone the repo next to your project and point the agent at `AGENTS.md` (Gemini CLI also reads `GEMINI.md`). `llms.txt` is a short index for tools that support it.

**ChatGPT or any chat assistant**: attach `SKILL.md` and `catalog.json` to the chat or project, then ask for a component by name.

Then just ask, for example: *"Add a pricing card with a rotating gradient border, use the geek-ui-lab skill."*

To update the skill later: `git pull` inside the cloned folder.

## Use it by hand

```bash
git clone https://github.com/hamidazimiazp/geek-ui-lab.git
```

1. Open a folder in `components/<category>/<id>/`.
2. Open `index.html` in your browser.
3. Copy the markup inside `<main class="stage">` and the CSS under `/* Component */`. The `/* Demo stage */` block only centers the demo.

## Structure

```
SKILL.md              skill entry point for AI agents
AGENTS.md             guide for agents working on this repo (CLAUDE.md, GEMINI.md point here)
catalog.json          generated list of every ready component
llms.txt              generated short index
roadmap.json          planned components, carousels, stories and schedule
tokens/tokens.css     design tokens (color, type, space, radius, motion)
components/
  <category>/
    <id>/
      index.html      markup
      style.css       /* Demo stage */ + /* Component */
      script.js       only if needed
      README.md       what it does, how to customize, accessibility, support
      meta.json       machine-readable data for agents
templates/component/  starting point for new components
scripts/build.mjs     validates components and regenerates the generated files
scripts/new.mjs       scaffolds a new component
docs/                 ROADMAP.md, CONTRIBUTING.md, component-schema.json
```

## Add a component

```bash
node scripts/new.mjs buttons magnetic-button   # scaffold from the template and roadmap
node scripts/build.mjs                         # validate and regenerate catalog, README, SKILL index
```

Details and the checklist: [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md).

## Browser support

Components use modern CSS (container queries, `:has()`, Popover API, `details[name]`, scroll-driven animations). They work in the latest Chrome, Edge, Firefox and Safari. Each component's `meta.json` and README note anything newer than that.

## Follow

Two new components a week on Instagram: [@geek.with.me](https://www.instagram.com/geek.with.me/)
