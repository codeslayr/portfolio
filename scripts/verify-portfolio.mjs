import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

function collectFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectFiles(full));
    } else if (/\.(ts|tsx|css)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

const srcFiles = collectFiles(path.join(root, "src"));

for (const file of srcFiles) {
  const content = fs.readFileSync(file, "utf8");
  const rel = path.relative(root, file);

  assert.equal(
    content.includes("transition-all"),
    false,
    `Forbidden transition-all found in ${rel}`
  );
  assert.equal(
    content.includes("transition: all"),
    false,
    `Forbidden 'transition: all' found in ${rel}`
  );
  assert.equal(
    content.includes("\u2014"),
    false,
    `Em-dash found in generated source ${rel}`
  );
  assert.equal(
    content.includes(" \u2013 "),
    false,
    `Spaced en-dash found in generated source ${rel}`
  );
}

const dataSource = fs.readFileSync(
  path.join(root, "src", "data", "portfolio.ts"),
  "utf8"
);
const supportingMatch = dataSource.match(/supportingCopy:\s*"([^"]+)"/);
assert.ok(supportingMatch, "supportingCopy must be present in portfolio.ts");
const wordCount = supportingMatch[1].trim().split(/\s+/).length;
assert.ok(
  wordCount <= 25,
  `Hero supportingCopy must be <= 25 words (got ${wordCount})`
);

const globalsCss = fs.readFileSync(
  path.join(root, "src", "app", "globals.css"),
  "utf8"
);
assert.ok(
  globalsCss.includes("prefers-reduced-motion"),
  "globals.css must honor prefers-reduced-motion"
);
assert.ok(
  globalsCss.includes(":focus-visible"),
  "globals.css must define :focus-visible outline"
);
assert.ok(
  globalsCss.includes("animation-timeline: scroll"),
  "globals.css must use native CSS scroll-driven progress indicator"
);

assert.ok(
  fs.existsSync(path.join(root, "DESIGN.md")),
  "DESIGN.md must exist at project root"
);
assert.ok(
  fs.existsSync(path.join(root, "next-prompt.md")),
  "next-prompt.md must exist at project root"
);

console.log(
  `Verified ${srcFiles.length} source files: copy hygiene, reduced-motion, focus-visible, scroll-timeline, and DESIGN.md checks passed.`
);
