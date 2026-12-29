// Writes SITE_COPY.md: every visible line of the built site, page by page, plus each page's title and description.
// It reads the prerendered HTML that `next build` leaves in .next/server/app, so it always matches the code.
// Runs automatically after `npm run build` (postbuild). Run by hand with `npm run copy` after a build.

import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const APP = ".next/server/app";
const OUT = "SITE_COPY.md";

if (!existsSync(join(APP, "index.html"))) {
  // Warn, never fail: this also runs after Vercel's build, and a copy file must not block a deploy.
  console.warn(`site-copy: ${APP}/index.html not found, so SITE_COPY.md was not updated. Run "npm run build" first.`);
  process.exit(0);
}

const workDir = join(APP, "work");
const pages = [
  { path: "/", file: join(APP, "index.html") },
  ...(existsSync(workDir) ? readdirSync(workDir) : [])
    .filter((f) => f.endsWith(".html"))
    .map((f) => ({ path: `/work/${f.replace(/\.html$/, "")}`, file: join(workDir, f) })),
];

const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
const SKIP = new Set(["script", "style", "template", "noscript", "head"]);
const BLOCK = new Set(["p", "h1", "h2", "h3", "h4", "h5", "h6", "li", "dt", "dd", "figcaption", "tr", "pre", "button", "div", "section", "header", "footer", "nav", "ul", "ol", "dl", "figure", "aside", "main", "table", "thead", "tbody", "text"]);
const CELL = new Set(["td", "th"]);
// Inline tags that sit side by side without spaces in the HTML ("01" + "Go-to-market plan"); pad them so words don't fuse.
const INLINE_GAP = new Set(["span", "a", "label", "strong", "em", "code"]);
const PREFIX = { h1: "### ", h2: "#### ", h3: "##### ", h4: "##### ", li: "- ", tr: "- ", dt: "**", figcaption: "_" };
const SUFFIX = { dt: "**", figcaption: "_" };

const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`));
  return m ? decode(m[1]) : null;
};

/** Hidden from sighted visitors: screen-reader-only text and the rail's duplicate vertical tab labels. */
const hidden = (tag) => {
  const cls = attr(tag, "class") ?? "";
  return /\bsr-only\b|\brail-closed\b/.test(cls) || /\shidden(=|\s|>)/.test(tag);
};

function extract(html) {
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
  const body = html.slice(html.indexOf("<body"), html.lastIndexOf("</body>"));

  const lines = [];
  const stack = []; // { name, skip }
  let buf = "";

  const skipping = () => stack.some((e) => e.skip);
  const blockAncestor = () => [...stack].reverse().find((e) => BLOCK.has(e.name))?.name;
  const flush = (name) => {
    const text = buf
      .replace(/\s+/g, " ")
      .replace(/\s+([.,;:!?)%])/g, "$1")
      .replace(/([(])\s+/g, "$1")
      .replace(/\s*·\s*$/, "")
      .trim();
    buf = "";
    if (!text) return;
    if (name === "pre") {
      lines.push("```", text, "```");
      return;
    }
    const line = (PREFIX[name] ?? "") + text + (SUFFIX[name] ?? "");
    if (lines[lines.length - 1] !== line) lines.push(line);
  };

  for (const m of body.matchAll(/<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?)>|([^<]+)/g)) {
    const [whole, closing, rawName, , selfClose, text] = m;
    if (whole.startsWith("<!--")) continue;
    if (text !== undefined) {
      if (!skipping()) buf += decode(text);
      continue;
    }
    const name = rawName.toLowerCase();
    if (!closing) {
      const skip = SKIP.has(name) || hidden(whole);
      if (!skipping() && !skip) {
        if (name === "img") {
          const alt = attr(whole, "alt");
          if (alt) {
            flush(blockAncestor());
            lines.push(`[Image: ${alt}]`);
          }
        } else if (name === "input") {
          const ph = attr(whole, "placeholder");
          if (ph) {
            flush(blockAncestor());
            lines.push(`[Search box: ${ph}]`);
          }
        } else if (name === "br" || INLINE_GAP.has(name)) {
          buf += " ";
        } else if (BLOCK.has(name)) {
          flush(blockAncestor());
        }
      }
      if (!VOID.has(name) && !selfClose) stack.push({ name, skip });
    } else {
      // Close the nearest matching element (tolerates the odd unclosed tag).
      const i = stack.map((e) => e.name).lastIndexOf(name);
      if (i === -1) continue;
      if (!skipping()) {
        if (CELL.has(name)) buf += " · ";
        else if (INLINE_GAP.has(name)) buf += " ";
        else if (BLOCK.has(name)) flush(name);
      }
      stack.length = i;
    }
  }
  flush(blockAncestor());
  // Blank line between lines so Markdown doesn't merge them; list items stay together.
  const spaced = lines.flatMap((l, i) => (i > 0 && !(l.startsWith("- ") && lines[i - 1].startsWith("- ")) && !l.startsWith("```") && lines[i - 1] !== "```" ? ["", l] : [l]));
  return { title, description, lines: spaced };
}

const out = [
  "# Site copy",
  "",
  "Generated from the built site by `scripts/site-copy.mjs`. Don't edit this file by hand: change the code, then run `npm run build` (it regenerates this file).",
  "Widgets show their starting state. Text that only appears after a click is not included.",
  "",
];
let words = 0;
for (const p of pages) {
  const { title, description, lines } = extract(readFileSync(p.file, "utf8"));
  words += lines.join(" ").split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
  out.push(`## ${p.path}`, "", `**Page title:** ${title}  `, `**Search description:** ${description}`, "", ...lines, "", "---", "");
}
writeFileSync(OUT, out.join("\n"));
console.log(`site-copy: wrote ${OUT} (${pages.length} pages, ${words.toLocaleString("en-US")} words)`);
