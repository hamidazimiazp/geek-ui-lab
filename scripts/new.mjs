#!/usr/bin/env node
// Scaffold a component from templates/component.
// Usage: node scripts/new.mjs <category> <id>

import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const [category, id] = process.argv.slice(2);
const roadmap = JSON.parse(readFileSync(join(ROOT, "roadmap.json"), "utf8"));

if (!category || !id) {
  console.error("Usage: node scripts/new.mjs <category> <id>");
  console.error(`Categories: ${roadmap.categories.map((c) => c.id).join(", ")}`);
  process.exit(1);
}
if (!roadmap.categories.some((c) => c.id === category)) {
  console.error(`Unknown category "${category}".`);
  process.exit(1);
}
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) {
  console.error("The id must be kebab-case, like magnetic-button.");
  process.exit(1);
}

const dest = join(ROOT, "components", category, id);
if (existsSync(dest)) {
  console.error(`${dest} already exists.`);
  process.exit(1);
}

const planned = roadmap.reels.find((r) => r.id === id) || {};
const name = planned.name || id.replace(/(^|-)(\w)/g, (_, s, c) => (s ? " " : "") + c.toUpperCase());
const values = {
  __ID__: id,
  __NAME__: name,
  __FA__: planned.fa || "",
  __CATEGORY__: category,
  __SUMMARY__: planned.summary || "",
  __TECHNIQUES__: (planned.techniques || []).map((t) => `- \`${t}\``).join("\n") || "-",
  __DATE__: new Date().toISOString().slice(0, 10),
};

const tpl = join(ROOT, "templates", "component");
mkdirSync(dest, { recursive: true });
for (const file of readdirSync(tpl)) {
  let text = readFileSync(join(tpl, file), "utf8");
  for (const [key, value] of Object.entries(values)) text = text.split(key).join(value);
  if (file === "meta.json" && planned.techniques) {
    const meta = JSON.parse(text);
    meta.techniques = planned.techniques;
    meta.js = Boolean(planned.js);
    if (meta.js) meta.files.push("script.js");
    text = JSON.stringify(meta, null, 2) + "\n";
  }
  writeFileSync(join(dest, file), text);
}
if (planned.js) writeFileSync(join(dest, "script.js"), "// Keep it short and framework-free.\n");

console.log(`Created components/${category}/${id}`);
console.log("Next: build the demo, fill README.md and meta.json, then run node scripts/build.mjs");
