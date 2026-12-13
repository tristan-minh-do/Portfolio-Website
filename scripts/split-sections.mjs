import fs from "node:fs";
import path from "node:path";

const source = path.resolve(process.argv[2]);
const kind = path.basename(source, ".tsx");
const ROOT = process.cwd();

const code = fs.readFileSync(source, "utf8");
const markerRe = /\/\* --- (.+?) --- \*\//g;
const markers = [...code.matchAll(markerRe)].filter((m) =>
  /\.tsx$/.test(m[1].trim()) || !/^-{3,}$/.test(m[1].trim()),
);
if (!markers.length) {
  console.error("no split markers in", source);
  process.exit(1);
}

const useClient = /^["']use client["'];?/m.test(code);
const header = code.slice(0, markers[0].index);
const importBlock = header.replace(/^["']use client["'];?\s*/m, "").trim();
const reexportLines = [...code.matchAll(/^export \{[^}]+\} from ["'][^"']+["'];?\s*$/gm)].map(
  (m) => m[0].trim(),
);

function destFromComment(comment) {
  const base = path.basename(comment.trim()).replace(/\.tsx$/, "") + ".tsx";
  return `src/components/sections/${kind}/${base}`;
}

function kebab(name) {
  return name
    .replace(/Page$/, "-page")
    .replace(/([a-z])([A-Z])/g, "$1-$2")
    .toLowerCase();
}

const chunks = [];
for (let i = 0; i < markers.length; i++) {
  const start = markers[i].index + markers[i][0].length;
  const end = i + 1 < markers.length ? markers[i + 1].index : code.length;
  let body = code.slice(start, end).replace(/^\s+/, "").replace(/\s+$/, "");
  body = body.replace(/^export \{[^}]+\} from ["'][^"']+["'];?\s*/gm, "").trim();
  chunks.push({ comment: markers[i][1].trim(), body, dest: destFromComment(markers[i][1]) });
}

const last = chunks[chunks.length - 1];
const pageMatches = [...last.body.matchAll(/(?:^|\n)export function (\w+Page)\(/g)];
if (pageMatches.length) {
  const originalLast = last.body;
  last.body = originalLast.slice(0, pageMatches[0].index).trimEnd();
  for (let i = 0; i < pageMatches.length; i++) {
    const start = pageMatches[i].index;
    const end = i + 1 < pageMatches.length ? pageMatches[i + 1].index : originalLast.length;
    const pageName = pageMatches[i][1];
    chunks.push({
      comment: pageName,
      body: originalLast.slice(start, end).trim(),
      dest: `src/components/sections/${kind}/${kebab(pageName)}.tsx`,
    });
  }
}

function declaredNames(body) {
  const names = new Set();
  const re =
    /(?:export\s+)?(?:default\s+)?(?:async\s+)?(?:function|const|let|var|class|type|interface|enum)\s+([A-Za-z_$][\w$]*)/g;
  for (const m of body.matchAll(re)) names.add(m[1]);
  return names;
}

function exportedNames(body) {
  const names = new Set();
  const re =
    /export\s+(?:default\s+)?(?:async\s+)?(?:function|const|let|class|type|interface|enum)\s+([A-Za-z_$][\w$]*)/g;
  for (const m of body.matchAll(re)) names.add(m[1]);
  return names;
}

function isShareable(name) {
  return /^[A-Z]/.test(name) || name.startsWith("use") || /^[A-Z0-9_]{3,}$/.test(name);
}

function undup(body) {
  let next = body.replace(
    /\/\* duplicate (const|function|type|interface|class) (\w+) \*\/\s*(export\s+)?(?:const|function|type|interface|class) \2_dup\b/g,
    "$3$1 $2",
  );
  const dups = [...next.matchAll(/\b([A-Za-z_$][\w$]*)_dup\b/g)].map((m) => m[1]);
  const declared = declaredNames(next);
  for (const name of new Set(dups)) {
    if (declared.has(name) || !declared.has(`${name}_dup`)) {
      next = next.replaceAll(`${name}_dup`, name);
    }
  }
  return next;
}

for (const chunk of chunks) chunk.body = undup(chunk.body);

const chunkExports = chunks.map((c) => exportedNames(c.body));
const chunkDeclared = chunks.map((c) => declaredNames(c.body));

function referencedFrom(body, names, localNames) {
  const used = [];
  for (const n of names) {
    if (!isShareable(n) || localNames.has(n)) continue;
    const jsx = new RegExp(`<${n}\\b`);
    const ident = new RegExp(`(?:^|[^.$\\w])${n}(?:\\s*[<(]|\\s*,|\\s*\\))`);
    if (jsx.test(body) || ident.test(body)) used.push(n);
  }
  return used;
}

function importPath(fromFile, toFile) {
  let rel = path.relative(path.dirname(fromFile), toFile).replaceAll("\\", "/");
  if (!rel.startsWith(".")) rel = `./${rel}`;
  return rel.replace(/\.tsx$/, "");
}

const written = [];
for (let i = 0; i < chunks.length; i++) {
  const chunk = chunks[i];
  if (!chunk.body.trim()) continue;
  const extraImports = [];
  for (let j = 0; j < chunks.length; j++) {
    if (i === j) continue;
    const needed = referencedFrom(chunk.body, chunkExports[j], chunkDeclared[i]);
    if (!needed.length) continue;
    extraImports.push(`import { ${needed.join(", ")} } from "${importPath(chunk.dest, chunks[j].dest)}";`);
  }
  const parts = [];
  if (useClient) parts.push('"use client";');
  if (importBlock) parts.push(importBlock);
  if (extraImports.length) parts.push(extraImports.join("\n"));
  parts.push("", chunk.body.trim(), "");
  const abs = path.join(ROOT, chunk.dest);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, parts.join("\n"));
  written.push(chunk);
}

const barrelBits = [];
if (useClient) barrelBits.push('"use client";');
for (const chunk of written) {
  barrelBits.push(`export * from "${importPath(source.replaceAll("\\", "/").replace(ROOT.replaceAll("\\", "/") + "/", ""), chunk.dest)}";`);
}
for (const line of reexportLines) barrelBits.push(line);
fs.writeFileSync(source, barrelBits.join("\n") + "\n");
console.log(`split ${path.relative(ROOT, source)} -> ${written.length} files`);
for (const c of written) console.log("  ", c.dest);
