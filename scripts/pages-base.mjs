/**
 * Readies a build for a preview under a sub-path (GitHub Pages serves this
 * site at /<repo>/). Astro already prefixes its own assets with `base`; this
 * prefixes the links written by hand ("/cars", "/favicon.svg"), keeps search
 * engines off the preview, and adds the .nojekyll marker.
 *
 *   BASE_PATH=/groundzerocars node scripts/pages-base.mjs [dist]
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2] ?? "dist";
const base = (process.env.BASE_PATH ?? "").replace(/\/$/, "");
if (!base) {
  console.log("pages-base: no BASE_PATH, nothing to do");
  process.exit(0);
}

const files = (d) =>
  readdirSync(d).flatMap((n) => {
    const p = join(d, n);
    return statSync(p).isDirectory() ? files(p) : [p];
  });

// A root-relative URL not already under base and not protocol-relative.
const fix = (url) =>
  url.startsWith("/") &&
  !url.startsWith("//") &&
  !url.startsWith(base + "/") &&
  url !== base
    ? base + url
    : url;

let changed = 0;
for (const file of files(dir)) {
  if (file.endsWith(".html")) {
    let s = readFileSync(file, "utf8");
    const before = s;
    s = s.replace(
      /(\s(?:href|src|action|poster|data-src)=)(["'])(\/[^"']*)\2/g,
      (_, a, q, url) => a + q + fix(url) + q,
    );
    s = s.replace(
      /(\ssrcset=)(["'])([^"']*)\2/g,
      (_, a, q, set) =>
        a +
        q +
        set
          .split(",")
          .map((part) =>
            part.replace(/^(\s*)(\/\S*)/, (m, sp, url) => sp + fix(url)),
          )
          .join(",") +
        q,
    );
    s = s.replace(
      /url\((["']?)(\/[^)"']*)\1\)/g,
      (_, q, url) => `url(${q}${fix(url)}${q})`,
    );
    if (!s.includes('name="robots"'))
      s = s.replace("<head>", '<head><meta name="robots" content="noindex">');
    else
      s = s.replace(
        /<meta name="robots" content="[^"]*"/,
        '<meta name="robots" content="noindex"',
      );
    if (s !== before) {
      writeFileSync(file, s);
      changed++;
    }
  } else if (file.endsWith(".css")) {
    const s = readFileSync(file, "utf8");
    const t = s.replace(
      /url\((["']?)(\/[^)"']*)\1\)/g,
      (_, q, url) => `url(${q}${fix(url)}${q})`,
    );
    if (t !== s) writeFileSync(file, t);
  }
}
writeFileSync(join(dir, "robots.txt"), "User-agent: *\nDisallow: /\n");
writeFileSync(join(dir, ".nojekyll"), "");
console.log(`pages-base: ${changed} pages pointed at ${base}/`);
