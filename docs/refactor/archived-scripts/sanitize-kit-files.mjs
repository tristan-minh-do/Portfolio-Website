/**
 * One "use client", merged imports, drop duplicate top-level bindings.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const KITS = path.join(ROOT, "src/components/kits");

function walk(dir, acc = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) walk(full, acc);
    else if (/\.(tsx|ts)$/.test(name)) acc.push(full);
  }
  return acc;
}

const IMPORT_RE =
  /^[ \t]*import(?:[\s\S]*?)from\s*['"]([^'"]+)['"][ \t]*;?[ \t]*\r?\n?|^[ \t]*import\s+['"]([^'"]+)['"][ \t]*;?[ \t]*\r?\n?/gm;

function parseNamed(block) {
  const names = [];
  for (const part of block.split(",")) {
    const t = part.trim();
    if (!t) continue;
    names.push(t.replace(/\s+/g, " "));
  }
  return names;
}

function parseImport(stmt) {
  const spec = stmt.match(/['"]([^'"]+)['"]\s*;?$/)?.[1];
  const typeOnly = /^import\s+type\s/.test(stmt);
  const ns = stmt.match(/^import\s+\*\s+as\s+(\w+)\s+from/);
  const namedOnly = stmt.match(/^import\s+(?:type\s+)?\{([\s\S]*?)\}\s+from/);
  const defNamed = stmt.match(/^import\s+(?:type\s+)?(\w+)\s*,\s*\{([\s\S]*?)\}\s+from/);
  const def = stmt.match(/^import\s+(?:type\s+)?(\w+)\s+from/);
  const side = /^import\s+['"]/.test(stmt);
  return {
    spec,
    typeOnly,
    namespace: ns ? ns[1] : null,
    defaultName: namedOnly ? null : defNamed ? defNamed[1] : def ? def[1] : null,
    named: namedOnly ? parseNamed(namedOnly[1]) : defNamed ? parseNamed(defNamed[2]) : [],
    side,
    stmt,
  };
}

function emitImport(info) {
  if (info.side) return `import "${info.spec}";`;
  if (info.namespace) return `import * as ${info.namespace} from "${info.spec}";`;
  const bits = [];
  if (info.defaultName) bits.push(info.defaultName);
  if (info.named.length) {
    const uniq = [];
    const seen = new Set();
    for (const n of info.named) {
      const key = n.replace(/^type\s+/, "").split(/\s+as\s+/).pop();
      if (seen.has(key)) continue;
      seen.add(key);
      uniq.push(n);
    }
    bits.push(`{ ${uniq.join(", ")} }`);
  }
  if (!bits.length) return info.stmt.endsWith(";") ? info.stmt : info.stmt + ";";
  const head = info.typeOnly ? "import type" : "import";
  return `${head} ${bits.join(", ")} from "${info.spec}";`;
}

function mergeImports(stmts) {
  const bySpec = new Map();
  const order = [];
  for (const stmt of stmts) {
    const info = parseImport(stmt);
    if (!info.spec) continue;
    const key = (info.typeOnly ? "type:" : "") + info.spec;
    if (!bySpec.has(key)) {
      bySpec.set(key, info);
      order.push(key);
    } else {
      const cur = bySpec.get(key);
      if (info.namespace) cur.namespace = info.namespace;
      if (info.defaultName) cur.defaultName = info.defaultName;
      cur.named.push(...info.named);
    }
  }
  return order.map((k) => emitImport(bySpec.get(k)));
}

function dropDuplicateBindings(body) {
  const seen = new Set();
  // Remove later `const NAME =` / `function NAME` / `type NAME` at column 0.
  return body.replace(
    /^(export\s+)?(async\s+)?(function|const|class|type|interface|enum)\s+(\w+)/gm,
    (full, exp, asyncKw, kind, name, offset, src) => {
      if (seen.has(name)) {
        return `/* duplicate ${kind} ${name} */ ${exp || ""}${asyncKw || ""}${kind} ${name}_dup`;
      }
      seen.add(name);
      return full;
    },
  );
}

function sanitize(file) {
  let code = fs.readFileSync(file, "utf8");
  const wantsClient = /["']use client["']/.test(code);
  code = code.replace(/^["']use client["'];?[ \t]*\r?\n/gm, "");
  const imports = [];
  const body = code.replace(IMPORT_RE, (stmt, specA, specB) => {
    imports.push(stmt.trim().replace(/;?\s*$/, ";"));
    return "";
  });
  const merged = mergeImports(imports);
  const cleanedBody = dropDuplicateBindings(body.replace(/^\r?\n+/, ""));
  const next = [
    wantsClient ? `"use client";\n` : "",
    merged.join("\n"),
    merged.length ? "\n\n" : "",
    cleanedBody,
  ]
    .join("")
    .replace(/\n{3,}/g, "\n\n");
  fs.writeFileSync(file, next);
}

const UI = path.join(ROOT, "src/components/ui");
const targets = [...walk(KITS), ...walk(UI)];
for (const file of targets) sanitize(file);
console.log("SANITIZED", targets.length);
