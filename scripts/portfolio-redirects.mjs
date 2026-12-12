// The site used to live at https://roybipro.github.io/portfolio/. After `next build`,
// mirror every exported page under out/portfolio/ as a redirect to its new root URL,
// so old links and search results keep working, and copy the CV so its old
// download link still resolves.
import { cpSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";

const out = "out";
const legacy = join(out, "portfolio");
const site = "https://roybipro.github.io";

function htmlPages(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === "_next" || path === legacy ? [] : htmlPages(path);
    return entry.name.endsWith(".html") && !["404.html", "_not-found.html"].includes(entry.name) ? [path] : [];
  });
}

for (const page of htmlPages(out)) {
  const route = relative(out, page).replace(/\.html$/, "").replace(/(^|\/)index$/, "");
  const target = `${site}/${route}`;
  const file = join(legacy, relative(out, page));
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(
    file,
    `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Roy Bipro (Bipro Roy)</title>` +
      `<link rel="canonical" href="${target}"><meta name="robots" content="noindex">` +
      `<meta http-equiv="refresh" content="0; url=${target}"><script>location.replace(${JSON.stringify(target)}+location.hash)</script>` +
      `</head><body><p>This page moved to <a href="${target}">${target}</a>.</p></body></html>`,
  );
}

cpSync(join(out, "files"), join(legacy, "files"), { recursive: true });
console.log(`Wrote legacy /portfolio redirects to ${legacy}`);
