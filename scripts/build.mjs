#!/usr/bin/env node
// Validates every component and regenerates:
// catalog.json, llms.txt, docs/ROADMAP.md and the generated parts of README.md and SKILL.md.
// Usage: node scripts/build.mjs        (write files)
//        node scripts/build.mjs --check (fail if anything is out of date)

import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const REPO_URL = "https://github.com/hamidazimiazp/geek-ui-lab";
const CHECK = process.argv.includes("--check");
const read = (p) => readFileSync(join(ROOT, p), "utf8");
const errors = [];

// ---------- roadmap and schedule ----------
const roadmap = JSON.parse(read("roadmap.json"));
const categories = roadmap.categories;
const catIds = new Set(categories.map((c) => c.id));
const { start, reelDays, carouselDay, carouselEvery } = roadmap.schedule;

const addDays = (iso, days) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};
const perWeek = reelDays.length;
const reels = roadmap.reels.map((r, i) => {
  const week = Math.floor(i / perWeek);
  return { ...r, number: i + 1, week: week + 1, date: addDays(start, week * 7 + reelDays[i % perWeek]) };
});
const weeks = Math.ceil(reels.length / perWeek);
const carousels = roadmap.carousels.map((c, i) => {
  const week = i * carouselEvery;
  return { ...c, number: i + 1, week: week + 1, date: addDays(start, week * 7 + carouselDay) };
});

// ---------- components ----------
const REQUIRED = ["id", "name", "category", "summary", "techniques", "js", "files", "use_when", "a11y", "support"];
const components = [];
const compRoot = join(ROOT, "components");
for (const cat of readdirSync(compRoot).sort()) {
  const catDir = join(compRoot, cat);
  if (!statSync(catDir).isDirectory()) continue;
  if (!catIds.has(cat)) errors.push(`components/${cat}: unknown category`);
  for (const id of readdirSync(catDir).sort()) {
    const dir = join(catDir, id);
    if (!statSync(dir).isDirectory()) continue;
    const where = `components/${cat}/${id}`;
    const metaPath = join(dir, "meta.json");
    if (!existsSync(metaPath)) { errors.push(`${where}: missing meta.json`); continue; }
    let meta;
    try { meta = JSON.parse(readFileSync(metaPath, "utf8")); } catch (e) { errors.push(`${where}/meta.json: ${e.message}`); continue; }
    for (const key of REQUIRED) if (meta[key] === undefined || meta[key] === "") errors.push(`${where}: meta.${key} is empty`);
    if (meta.id !== id) errors.push(`${where}: meta.id "${meta.id}" must match the folder name`);
    if (meta.category !== cat) errors.push(`${where}: meta.category "${meta.category}" must match the parent folder`);
    for (const f of [...(meta.files || []), "README.md"]) if (!existsSync(join(dir, f))) errors.push(`${where}: missing ${f}`);
    if (meta.js && !(meta.files || []).includes("script.js")) errors.push(`${where}: js is true but script.js is not in files`);
    const css = existsSync(join(dir, "style.css")) ? readFileSync(join(dir, "style.css"), "utf8") : "";
    if (!css.includes("/* Component */")) errors.push(`${where}: style.css needs a /* Component */ section`);
    const reel = reels.find((r) => r.id === id);
    components.push({ ...meta, path: where, reel: reel ? { number: reel.number, date: reel.date } : null });
  }
}
const ready = new Set(components.map((c) => c.id));
for (const r of reels) {
  if (!catIds.has(r.category)) errors.push(`roadmap.json: ${r.id} has unknown category ${r.category}`);
  r.status = ready.has(r.id) ? "ready" : "planned";
}
const dupes = reels.map((r) => r.id).filter((id, i, a) => a.indexOf(id) !== i);
if (dupes.length) errors.push(`roadmap.json: duplicate ids ${dupes.join(", ")}`);

if (errors.length) {
  console.error(`✖ ${errors.length} problem(s):\n  ${errors.join("\n  ")}`);
  process.exit(1);
}

// ---------- outputs ----------
const byCat = (list) => categories.map((c) => ({ ...c, items: list.filter((x) => x.category === c.id) }));
const outputs = {};

outputs["catalog.json"] = JSON.stringify({
  name: "geek-ui-lab",
  description: "Modern, dependency-free UI components. Copy the markup inside <main class=\"stage\"> and the CSS under /* Component */.",
  repository: REPO_URL,
  counts: { ready: components.length, planned: reels.length - reels.filter((r) => r.status === "ready").length },
  categories: byCat(components).map(({ items, ...c }) => ({ ...c, count: items.length })),
  components,
}, null, 2) + "\n";

// SKILL.md index
const skillIndex = byCat(components).filter((c) => c.items.length).map((c) =>
  `### ${c.name}\n\n` + c.items.map((x) => `- \`${x.id}\` (${x.path}): ${x.summary}`).join("\n")
).join("\n\n");

// README sections
const readmeProgress = `**${components.length} ready** · ${reels.length - components.length} planned · ${categories.length} categories. Full plan: [docs/ROADMAP.md](docs/ROADMAP.md)`;
const readmeComponents = byCat(components).filter((c) => c.items.length).map((c) =>
  `### ${c.name} · ${c.fa}\n\n| Component | What you learn | JS | Demo |\n| --- | --- | --- | --- |\n` +
  c.items.map((x) => `| [${x.name}](${x.path}) | ${x.techniques.map((t) => `\`${t.replace(/\|/g, "\\|")}\``).join(", ")} | ${x.js ? "a few lines" : "none"} | ${x.codepen ? `[CodePen](${x.codepen})` : ""} |`).join("\n")
).join("\n\n");
const readmeCategories = `| Category | Ready | Planned |\n| --- | --- | --- |\n` + categories.map((c) => {
  const all = reels.filter((r) => r.category === c.id);
  const done = components.filter((x) => x.category === c.id).length;
  return `| ${c.name} · ${c.fa} | ${done} | ${all.length - all.filter((r) => r.status === "ready").length} |`;
}).join("\n");

// llms.txt
outputs["llms.txt"] = `# Geek UI Lab

> A categorized kit of modern, dependency-free UI components (HTML, CSS, minimal JS). Each component has index.html, style.css, optional script.js, README.md and meta.json. Copy the markup inside <main class="stage"> and the CSS under /* Component */.

## How to use

- [SKILL.md](${REPO_URL}/blob/master/SKILL.md): instructions for AI agents
- [catalog.json](${REPO_URL}/blob/master/catalog.json): every ready component with metadata
- [tokens/tokens.css](${REPO_URL}/blob/master/tokens/tokens.css): design tokens

## Components

${components.map((x) => `- [${x.name}](${REPO_URL}/tree/master/${x.path}): ${x.summary}`).join("\n")}
`;

// ROADMAP.md
const fmtWeek = (w) => `Week ${w}`;
outputs["docs/ROADMAP.md"] = `# Roadmap

Generated from \`roadmap.json\` by \`scripts/build.mjs\`. Do not edit by hand.

${reels.length} reels in ${weeks} weeks (${perWeek} a week, starting ${start}), ${carousels.length} carousels and a daily story. ✅ ready · ⏳ planned.

## Reels

| # | Date | Category | Component | Techniques | |
| --- | --- | --- | --- | --- | --- |
${reels.map((r) => `| ${r.number} | ${r.date} | ${r.category} | ${r.status === "ready" ? `[${r.name}](../components/${r.category}/${r.id})` : r.name} | ${r.techniques.map((t) => `\`${t.replace(/\|/g, "\\|")}\``).join(", ")} | ${r.status === "ready" ? "✅" : "⏳"} |`).join("\n")}

## By category

${byCat(reels).map((c) => `- **${c.name}** (${c.items.filter((r) => r.status === "ready").length}/${c.items.length}): ${c.items.map((r) => (r.status === "ready" ? `✅ ${r.name}` : r.name)).join(", ")}`).join("\n")}

## Carousels

| # | Date | Title |
| --- | --- | --- |
${carousels.map((c) => `| ${c.number} | ${c.date} | ${c.title.replace(/<[^>]+>/g, "")} |`).join("\n")}

## Stories

One story a day. Each week follows the pattern: ${roadmap.stories.pattern.join(" → ")}. A and B are the two reels of the week. Tools and polls rotate from \`roadmap.json\`.
`;

// ---------- write or check ----------
const replaceBetween = (text, name, body) => {
  const re = new RegExp(`(<!-- ${name}:start -->)[\\s\\S]*?(<!-- ${name}:end -->)`);
  if (!re.test(text)) throw new Error(`marker ${name} not found`);
  return text.replace(re, `$1\n${body}\n$2`);
};
let readme = read("README.md");
readme = replaceBetween(readme, "progress", readmeProgress);
readme = replaceBetween(readme, "categories", readmeCategories);
readme = replaceBetween(readme, "components", readmeComponents);
outputs["README.md"] = readme;
outputs["SKILL.md"] = replaceBetween(read("SKILL.md"), "index", skillIndex);

let stale = [];
for (const [file, content] of Object.entries(outputs)) {
  const path = join(ROOT, file);
  const old = existsSync(path) ? readFileSync(path, "utf8") : null;
  if (old === content) continue;
  if (CHECK) stale.push(file);
  else writeFileSync(path, content);
}
if (CHECK && stale.length) {
  console.error(`✖ out of date: ${stale.join(", ")}. Run: node scripts/build.mjs`);
  process.exit(1);
}
console.log(`✔ ${components.length} components, ${reels.length} reels planned, ${carousels.length} carousels${CHECK ? " (up to date)" : ""}`);
