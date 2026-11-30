#!/usr/bin/env node
// Accessibility gate for the built portal.
//
// Runs axe with every rule enabled over every published page, in both colour
// schemes, at a phone width and a desktop width, and fails on any violation.
// Colour contrast is why this drives a real browser rather than jsdom: nothing
// that does not paint can evaluate it.
//
// It also fails a page that scrolls sideways. A page a reader has to pan on a
// phone is broken whether or not axe has a rule for it, and wide tables and
// long code samples are exactly what a documentation site is full of.
//
// Routes come from the built sitemap rather than a hand-kept list, so a page
// added to the portal is audited without anyone remembering to register it.
// A list would drift, and the pages most likely to be forgotten are the new
// ones.
//
//   node bin/check-accessibility.mjs --dist ../../apps/portal/dist
//
//   --dist    built site to serve and audit (default apps/portal/dist)
//   --routes  comma separated subset, for a quick loop while fixing one page
//   --port    port for the temporary static server (default: a free port
//             chosen by the OS, so parallel jobs on one host never collide)
//   --timeout per-page load budget in milliseconds (default 180000, or
//             A11Y_NAV_TIMEOUT_MS). This bounds how long a page may take to
//             load on a busy runner; it never relaxes what is checked.

import { createRequire } from "node:module";
import { createServer } from "node:http";
import { readFile, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, extname, resolve } from "node:path";
import { chromium } from "playwright";

const require = createRequire(import.meta.url);
const AXE_PATH = require.resolve("axe-core/axe.min.js");

const args = new Map();
for (let i = 2; i < process.argv.length; i += 2) {
  args.set(process.argv[i].replace(/^--/, ""), process.argv[i + 1]);
}
const DIST = resolve(args.get("dist") ?? "apps/portal/dist");
const PORT = Number(args.get("port") ?? 0);
// The gate runs on shared self-hosted runners that are often CPU-starved. On
// such a host Playwright's 30 s default navigation timeout expired on healthy
// static pages (/protocols/avm/ in run 42990743222, /ask/ in run 43043832639)
// and the uncaught TimeoutError aborted the whole audit. A slow host is not an
// accessibility defect, so give every page a generous load budget, retry a
// timed-out load once, and report a page that still cannot load as a normal
// failure instead of crashing before the other pages are audited.
const NAV_TIMEOUT = Number(args.get("timeout") ?? process.env.A11Y_NAV_TIMEOUT_MS ?? 180000);
const NAV_ATTEMPTS = 2;

if (!existsSync(join(DIST, "index.html"))) {
  console.error(`no built site at ${DIST}; run the portal build first`);
  process.exit(2);
}

// Every route the build actually published.
async function discoverRoutes(dir, prefix = "") {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name.startsWith("_") || entry.name === "pagefind") continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      found.push(...(await discoverRoutes(full, `${prefix}/${entry.name}`)));
    } else if (entry.name === "index.html") {
      found.push(`${prefix}/`);
    } else if (extname(entry.name) === ".html" && entry.name !== "404.html") {
      found.push(`${prefix}/${entry.name.replace(/\.html$/, "")}/`);
    }
  }
  return found;
}

const MIME = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".webp": "image/webp", ".woff2": "font/woff2", ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8", ".wasm": "application/wasm",
};

const server = createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    let file = join(DIST, path);
    if (path.endsWith("/")) file = join(file, "index.html");
    else if (!extname(file) && existsSync(join(file, "index.html"))) file = join(file, "index.html");
    const body = await readFile(file);
    res.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("not found");
  }
});
await new Promise((r) => server.listen(PORT, "127.0.0.1", r));
const BASE = `http://127.0.0.1:${server.address().port}`;

const discovered = (await discoverRoutes(DIST)).sort();
const routes = args.get("routes")
  ? args.get("routes").split(",").map((r) => r.trim())
  : discovered;

// 375 is the narrowest phone worth supporting; 1440 is where the sidebar, the
// table of contents and the content column all appear at once.
const WIDTHS = [375, 1440];
const SCHEMES = ["light", "dark"];

// Load a page and wait until it has stopped fetching, so late stylesheets,
// fonts and scripts are in place before contrast and overflow are measured.
// Same readiness condition as before ("networkidle"), with a longer budget and
// one retry of a timed-out load.
async function openPage(page, url) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const response = await page.goto(url, { waitUntil: "load" });
      await page.waitForLoadState("networkidle");
      return response;
    } catch (error) {
      if (error?.name !== "TimeoutError" || attempt >= NAV_ATTEMPTS) throw error;
      console.warn(`accessibility: ${url} did not settle within ${NAV_TIMEOUT}ms (attempt ${attempt} of ${NAV_ATTEMPTS}), retrying`);
    }
  }
}

const launchOptions = process.env.PLAYWRIGHT_CHANNEL
  ? { channel: process.env.PLAYWRIGHT_CHANNEL }
  : {};
const browser = await chromium.launch(launchOptions);
const failures = [];
let renders = 0;

const CONCURRENCY = Math.max(1, Number(args.get("concurrency") ?? process.env.A11Y_CONCURRENCY ?? 4));

for (const colorScheme of SCHEMES) {
  for (const width of WIDTHS) {
    const context = await browser.newContext({
      colorScheme,
      viewport: { width, height: 900 },
      reducedMotion: "reduce",
    });
    context.setDefaultTimeout(NAV_TIMEOUT);
    context.setDefaultNavigationTimeout(NAV_TIMEOUT);

    let nextIndex = 0;
    const workerCount = Math.min(CONCURRENCY, routes.length);
    const workers = Array.from({ length: workerCount }, async () => {
      const page = await context.newPage();
      while (true) {
        const idx = nextIndex;
        nextIndex += 1;
        if (idx >= routes.length) break;
        const route = routes[idx];
        let response;
        try {
          response = await openPage(page, `${BASE}${route}`);
        } catch (error) {
          if (error?.name !== "TimeoutError") throw error;
          failures.push(`${colorScheme} ${width} ${route}: did not finish loading within ${NAV_TIMEOUT}ms after ${NAV_ATTEMPTS} attempts`);
          continue;
        }
        if (response === null || !response.ok()) {
          failures.push(`${colorScheme} ${width} ${route}: ${response?.status() ?? "no response"}`);
          continue;
        }
        await page.addScriptTag({ path: AXE_PATH });
        const result = await page.evaluate(async () =>
          await window.axe.run(document, { resultTypes: ["violations"] }));
        renders += 1;
        for (const v of result.violations) {
          const targets = v.nodes
            .map((node) => node.target.join(' '))
            .join(', ');
          failures.push(`${colorScheme} ${width} ${route}: ${v.id} (${v.impact}) on ${v.nodes.length} element(s)\n      ${v.help}\n      ${targets}`);
        }
        const overflow = await page.evaluate(() =>
          document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (overflow > 1) {
          failures.push(`${colorScheme} ${width} ${route}: scrolls sideways by ${overflow}px`);
        }

        // Systemic table padding regression guard: verify computed padding on
        // every visible th and td so text never touches a table border again.
        const minX = width >= 768 ? 11.5 : 8;
        const minY = width >= 768 ? 7.5 : 6;
        const badCells = await page.evaluate(({ minX, minY }) => {
          const issues = [];
          for (const cell of document.querySelectorAll('table th, table td')) {
            const rect = cell.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) continue;
            const cs = getComputedStyle(cell);
            const l = parseFloat(cs.paddingLeft);
            const r = parseFloat(cs.paddingRight);
            const t = parseFloat(cs.paddingTop);
            const b = parseFloat(cs.paddingBottom);
            if (l < minX || r < minX || t < minY || b < minY) {
              issues.push(`padding=${t.toFixed(1)}/${r.toFixed(1)}/${b.toFixed(1)}/${l.toFixed(1)} on "${(cell.textContent ?? '').trim().slice(0, 30)}"`);
            }
          }
          return issues.slice(0, 5);
        }, { minX, minY });
        if (badCells.length > 0) {
          failures.push(`${colorScheme} ${width} ${route}: insufficient table cell padding (${badCells.join('; ')})`);
        }
      }
      await page.close();
    });
    await Promise.all(workers);
    await context.close();
  }
}

await browser.close();
server.close();

if (failures.length > 0) {
  console.error(`accessibility: ${failures.length} problem(s) across ${renders} renders\n`);
  for (const f of failures) console.error(`  ${f}`);
  process.exit(1);
}

console.log(`accessibility: ${renders} renders audited across ${routes.length} pages, ${SCHEMES.length} colour schemes and ${WIDTHS.length} widths, no violations and no sideways scroll`);
