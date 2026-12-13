import fs from "node:fs";
import path from "node:path";

const dir = process.argv[2];
const keep = new Set(process.argv.slice(3));

for (const f of fs.readdirSync(dir)) {
  if (!f.endsWith(".tsx") && !f.endsWith(".ts")) continue;
  if (keep.has(f)) continue;
  const p = path.join(dir, f);
  let t = fs.readFileSync(p, "utf8");
  const next = t.replace(/^import \{[^}]+\} from "\.\/[^"]+";\n/gm, "");
  if (next !== t) {
    fs.writeFileSync(p, next);
    console.log("cleaned", p);
  }
}
