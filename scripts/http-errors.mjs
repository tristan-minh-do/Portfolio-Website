const paths = process.argv.slice(2);
for (const p of paths) {
  const res = await fetch("http://localhost:3000" + p);
  const html = await res.text();
  const m = html.match(/data-next-error-message="([^"]+)"/);
  const stack = html.match(/data-next-error-stack="([^"]+)"/);
  const firstLine = stack ? stack[1].split("\n").slice(0, 4).join(" | ") : "";
  console.log(res.status, p, "::", m ? decodeURIComponent(m[1]) : "no-message");
  if (firstLine) console.log("  ", firstLine.replace(/&#x27;/g, "'").slice(0, 400));
}
