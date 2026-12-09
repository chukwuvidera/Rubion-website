#!/usr/bin/env node
/**
 * Lists content that still needs Rubion's input before launch:
 *  - entries marked status: "placeholder" or "draft" in src/content
 *  - [bracketed placeholder] text in src/content and src/app
 *  - site facts left as null in src/content/site.ts
 * Exits with code 1 when placeholders remain, so it can gate a production deploy.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const files = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(ts|tsx)$/.test(name)) files.push(p);
  }
};
walk(join(root, "src/content"));
walk(join(root, "src/app"));

const findings = { placeholder: [], draft: [], bracket: [], missing: [] };
for (const file of files) {
  const rel = relative(root, file);
  readFileSync(file, "utf8")
    .split("\n")
    .forEach((line, i) => {
      const at = `${rel}:${i + 1}`;
      if (/status:\s*"placeholder"/.test(line)) findings.placeholder.push(at);
      if (/status:\s*"draft"/.test(line)) findings.draft.push(at);
      const brackets = line.match(/\[(?!\.\.\.|slug\]|Placeholder\] ")[A-Z][^\]\n]{2,}\]/g);
      if (brackets) findings.bracket.push(`${at}  ${[...new Set(brackets)].join(" ")}`);
      if (rel.endsWith("site.ts") && /:\s*null as/.test(line)) findings.missing.push(`${at}  ${line.trim()}`);
    });
}

const section = (title, items) => {
  console.log(`\n${title} (${items.length})`);
  for (const item of items) console.log(`  ${item}`);
};
console.log("Rubion content audit");
section("Placeholder entries — replace or remove before launch", findings.placeholder);
section("Missing site facts (null in site.ts)", findings.missing);
section("[Bracketed] placeholder text", findings.bracket);
section("Draft copy — needs Rubion approval", findings.draft);

const blocking = findings.placeholder.length + findings.missing.length;
console.log(blocking ? `\n${blocking} blocking item(s) remain.` : "\nNo blocking placeholders.");
process.exit(blocking ? 1 : 0);
