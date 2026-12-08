# Agent guide: Geek UI Lab

This repository is a UI component kit that coding agents (Codex, Claude Code, Gemini CLI, Cursor and others) can use as a reference library.

## When you are building UI in another project

Read `SKILL.md`. It explains how to find a component in `catalog.json`, which parts of the files to copy, and how to adapt them to the project's naming and tokens.

## When you are working on this repository

- Components live in `components/<category>/<id>/` with `index.html`, `style.css`, optional `script.js`, `README.md` and `meta.json`.
- Start a new component with `node scripts/new.mjs <category> <id>`. It copies `templates/component/` and fills `meta.json` from `roadmap.json` when the id is planned there.
- After any change run `node scripts/build.mjs`. It validates every `meta.json` and regenerates `catalog.json`, `llms.txt`, `docs/ROADMAP.md` and the generated sections of `README.md` and `SKILL.md`. Never edit generated sections by hand.
- When a component gets a CodePen pen (account codepen.io/thegeekwithme), put its URL in `meta.json` as `codepen` and add a "Live demo" line under the title of its README. The build adds it to the README table.
- Keep components dependency-free: plain HTML, modern CSS, at most a few lines of vanilla JS.
- Every component needs: a `/* Demo stage */` block and a `/* Component */` block in `style.css`, keyboard support, visible focus, and `prefers-reduced-motion` handling for any looping animation.
- The default branch is `master`.
- Commits are authored as Hamid Azimi only. Do not add co-author trailers or tool names to commit messages.
