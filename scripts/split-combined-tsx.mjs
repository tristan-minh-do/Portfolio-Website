/**
 * Split a concatenated TSX file on path markers of the form:
 *   slash-star --- path --- star-slash
 * Copies parent imports into each child and writes a re-export barrel.
 *
 * Usage:
 *   node scripts/split-combined-tsx.mjs <source.tsx> [--kind pages|components|ui]
 */
import fs from "node:fs";
import path from "node:path";

const source = path.resolve(process.argv[2]);
const kindArg = process.argv.includes("--kind")
  ? process.argv[process.argv.indexOf("--kind") + 1]
  : inferKind(source);

if (!fs.existsSync(source)) {
  console.error("missing", source);
  process.exit(1);
}

function inferKind(file) {
  const base = path.basename(file, ".tsx");
  if (base === "pages" || base === "components" || base === "ui") return base;
  return "pages";
}

const code = fs.readFileSync(source, "utf8");
const markerRe = /\/\* --- (.+?) --- \*\//g;
const markers = [...code.matchAll(markerRe)];
if (!markers.length) {
  console.error("no split markers in", source);
  process.exit(1);
}

const useClient = /^["']use client["'];?/m.test(code);
const headerEnd = markers[0].index;
const header = code.slice(0, headerEnd);
const importBlock = header
  .replace(/^["']use client["'];?\s*/m, "")
  .trim();

function kitNameFromSource(file) {
  const parts = file.replaceAll("\\", "/").split("/");
  const i = parts.lastIndexOf("kits");
  if (i >= 0) return parts[i + 1];
  const j = parts.lastIndexOf("features");
  if (j >= 0) return parts[j + 1];
  return "unknown";
}

const kit = kitNameFromSource(source);

function destFromComment(commentPath) {
  let p = commentPath.trim().replaceAll("\\", "/");
  p = p.replace(/^src\/components\/kits\//, "src/components/features/");
  if (!p.startsWith("src/components/features/")) {
    const base = path.basename(p).replace(/\.tsx$/, "") + ".tsx";
    return `src/components/features/${kit}/${kindArg}/${base}`;
  }
  const prefix = `src/components/features/${kit}/`;
  let rest = p.startsWith(prefix) ? p.slice(prefix.length) : p;
  if (rest.startsWith("icons/") || rest.startsWith("illustrations/")) {
    // keep at feature root
  } else if (kindArg === "pages") {
    if (rest.startsWith("landing/")) {
      rest = rest.replace(/^landing\//, "landing/pages/");
    } else if (!rest.startsWith("pages/")) {
      rest = `pages/${rest}`;
    }
  } else if (kindArg === "components" && !rest.startsWith("components/")) {
    rest = `components/${rest}`;
  } else if (kindArg === "ui") {
    if (rest.endsWith("/ui.tsx") || rest === "ui.tsx") {
      rest = rest.replace(/ui\.tsx$/, "ui/index.tsx").replace(/^ui\/ui\//, "ui/");
    } else if (!rest.startsWith("ui/")) {
      rest = `ui/${rest}`;
    }
  }
  rest = rest.replace(/\/index\.tsx$/, ".tsx");
  return `src/components/features/${kit}/${rest}`;
}

const chunks = [];
for (let i = 0; i < markers.length; i++) {
  const start = markers[i].index + markers[i][0].length;
  const end = i + 1 < markers.length ? markers[i + 1].index : code.length;
  const body = code.slice(start, end).replace(/^\s+/, "").replace(/\s+$/, "");
  chunks.push({ comment: markers[i][1].trim(), body, dest: destFromComment(markers[i][1]) });
}

const isLanding = source.replaceAll("\\", "/").includes("/landing/");
const pageFolder = isLanding ? "landing/pages" : "pages";
const last = chunks[chunks.length - 1];
const pageMatches = [...last.body.matchAll(/(?:^|\n)export function (\w+Page)\(/g)];
if (pageMatches.length) {
  const originalLast = last.body;
  last.body = originalLast.slice(0, pageMatches[0].index).trimEnd();
  for (let i = 0; i < pageMatches.length; i++) {
    const start = pageMatches[i].index;
    const end = i + 1 < pageMatches.length ? pageMatches[i + 1].index : originalLast.length;
    const pageName = pageMatches[i][1];
    const kebab = pageName
      .replace(/Page$/, "-page")
      .replace(/([a-z])([A-Z])/g, "$1-$2")
      .toLowerCase();
    chunks.push({
      comment: pageName,
      body: originalLast.slice(start, end).trim(),
      dest: `src/components/features/${kit}/${pageFolder}/${kebab}.tsx`,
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

for (const chunk of chunks) {
  chunk.body = undup(chunk.body);
}

const ROOT = process.cwd();
const written = [];

for (let i = 0; i < chunks.length; i++) {
  const chunk = chunks[i];
  const extraImports = [];
  for (let j = 0; j < chunks.length; j++) {
    if (i === j) continue;
    const needed = referencedFrom(chunk.body, chunkExports[j], chunkDeclared[i]);
    if (!needed.length) continue;
    const from = importPath(chunk.dest, chunks[j].dest);
    extraImports.push(`import { ${needed.join(", ")} } from "${from}";`);
  }

  const parts = [];
  if (useClient) parts.push('"use client";');
  if (importBlock) parts.push(importBlock);
  if (extraImports.length) parts.push(extraImports.join("\n"));
  parts.push("");
  parts.push(chunk.body.trim());
  parts.push("");

  const abs = path.join(ROOT, chunk.dest);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, parts.join("\n"));
  written.push(chunk);
}

function importPath(fromFile, toFile) {
  let rel = path.relative(path.dirname(fromFile), toFile).replaceAll("\\", "/");
  if (!rel.startsWith(".")) rel = `./${rel}`;
  return rel.replace(/\.tsx$/, "");
}

const exportLines = [];
for (const chunk of written) {
  const names = [...exportedNames(chunk.body)];
  if (!names.length) continue;
  const from = importPath(source.replaceAll("\\", "/").replace(ROOT.replaceAll("\\", "/") + "/", ""), chunk.dest);
  exportLines.push(`export { ${names.join(", ")} } from "${from.startsWith(".") ? from : "./" + from}";`);
}

const barrel = `${useClient ? '"use client";\n' : ""}${exportLines.join("\n")}\n`;
fs.writeFileSync(source, barrel);
console.log(`split ${path.relative(ROOT, source)} -> ${written.length} files (${kindArg})`);
for (const c of written) console.log("  ", c.dest);
