/* Browser checks for what a person sees and touches: the remembered folds, the Lab's
   top bars, the Space bar, sideways scrolling, and control sizes. They run against the
   files in this repository served from a local port, so nothing is fetched or sent.
   Run:  cd tests/ui && npm ci && npm test      (needs Google Chrome; CHROME_PATH overrides it)
   Dev-only. The Pages build copies a fixed list of files, so this folder is never published. */
import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const root = resolve(fileURLToPath(new URL("../..", import.meta.url)));
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml",
  ".png": "image/png", ".woff2": "font/woff2", ".json": "application/json", ".webmanifest": "application/manifest+json" };
const server = http.createServer(async (req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p.endsWith("/")) p += "index.html";
  const file = resolve(join(root, p));
  if (file !== root && !file.startsWith(root + sep)) { res.writeHead(403); return res.end(); }
  try { const body = await readFile(file); res.writeHead(200, { "content-type": TYPES[extname(file)] || "application/octet-stream" }); res.end(body); }
  catch { res.writeHead(404); res.end(); }
});
await new Promise(done => server.listen(0, "127.0.0.1", done));
const base = `http://127.0.0.1:${server.address().port}`;

const launch = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" };
if (process.env.CHROME_NO_SANDBOX) launch.args = ["--no-sandbox"];
const browser = await chromium.launch(launch);

let failed = 0;
const check = (name, ok, detail = "") => { console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? "  (" + detail + ")" : ""}`); if (!ok) failed++; };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

async function page(path, width, height = 900) {
  const ctx = await browser.newContext({ viewport: { width, height } });
  const pg = await ctx.newPage();
  pg.errors = [];
  pg.on("pageerror", e => pg.errors.push(String(e)));
  pg.on("console", m => { if (m.type() === "error") pg.errors.push(m.text()); });
  await pg.goto(base + path);
  await pg.waitForTimeout(400);
  return pg;
}
const openFolds = pg => pg.evaluate(() => [...document.querySelectorAll("details[id]")].filter(d => d.open).map(d => d.id));
const status = pg => pg.evaluate(() => [...document.querySelectorAll("[role=status]")].map(e => e.textContent.trim()).filter(Boolean).join("|"));
const playing = async pg => /Playing|Counting/.test(await status(pg));

/* ---- Metronome page: remembered folds --------------------------------- */
{
  const pg = await page("/index.html", 1440);
  const first = await openFolds(pg);
  check("Metronome: every fold starts closed on a first visit", same(first, []), first.join(","));
  await pg.click("#keys-fold > summary");
  await pg.waitForTimeout(150);
  await pg.reload(); await pg.waitForTimeout(400);
  check("Metronome: an opened fold is still open after a reload", (await openFolds(pg)).includes("keys-fold"));
  const kept = await pg.evaluate(() => Object.keys(JSON.parse(localStorage.getItem("ds-prefs"))).length > 1);
  check("Metronome: remembering folds keeps the other saved settings", kept);
  await pg.click("#keys-fold > summary");
  await pg.waitForTimeout(150);
  await pg.reload(); await pg.waitForTimeout(400);
  check("Metronome: closing a fold is remembered too", same(await openFolds(pg), []), (await openFolds(pg)).join(","));
  await pg.evaluate(() => { const p = JSON.parse(localStorage.getItem("ds-prefs")); p.open = ["main", "app", "<img src=x onerror=alert(1)>", 7, "presets-fold"]; localStorage.setItem("ds-prefs", JSON.stringify(p)); });
  await pg.reload(); await pg.waitForTimeout(400);
  check("Metronome: unknown or tampered saved ids are ignored", same(await openFolds(pg), ["presets-fold"]), (await openFolds(pg)).join(","));
  await pg.evaluate(() => { const p = JSON.parse(localStorage.getItem("ds-prefs")); p.open = "keys-fold"; localStorage.setItem("ds-prefs", JSON.stringify(p)); });
  await pg.reload(); await pg.waitForTimeout(400);
  check("Metronome: a saved value that is not a list falls back to every fold closed", same(await openFolds(pg), []), (await openFolds(pg)).join(","));
  await pg.focus("#trainers-fold > summary");
  await pg.keyboard.press("Space");
  await pg.waitForTimeout(200);
  check("Metronome: Space on a fold heading opens it", await pg.evaluate(() => document.getElementById("trainers-fold").open));
  check("Metronome: Space on a fold heading does not start the metronome", !(await pg.evaluate(() => /Stop/.test(document.getElementById("start")?.textContent || ""))));
  check("Metronome: no console errors", pg.errors.length === 0, pg.errors.join(" | "));
  await pg.context().close();
}

/* ---- Lab: top bars on wide windows, bottom bars on narrow ones ---------- */
{
  const where = (pg, id) => pg.evaluate(id => {
    const panel = document.getElementById(id), bar = panel.querySelector(":scope > .transport");
    const kids = [...panel.children];
    return { first: kids[0] === bar, last: kids[kids.length - 1] === bar, sticky: getComputedStyle(bar).position === "sticky" };
  }, id);
  for (const [w, wide] of [[1440, true], [1200, true], [1199, false], [390, false]]) {
    const pg = await page("/lab.html", w);
    for (const id of ["app", "poly", "stack"]) {
      const r = await where(pg, id);
      check(`Lab ${w}px: the ${id} bar is ${wide ? "first (top)" : "last (bottom)"} in the panel, so Tab order follows the screen`, wide ? r.first : r.last, JSON.stringify(r));
    }
    check(`Lab ${w}px: no sideways scrolling`, await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    check(`Lab ${w}px: no console errors`, pg.errors.length === 0, pg.errors.join(" | "));
    await pg.context().close();
  }
  // resizing across the breakpoint moves the bars without a reload
  const pg = await page("/lab.html", 1440);
  await pg.setViewportSize({ width: 800, height: 900 }); await pg.waitForTimeout(300);
  const narrow = await where(pg, "poly");
  await pg.setViewportSize({ width: 1440, height: 900 }); await pg.waitForTimeout(300);
  const wide = await where(pg, "poly");
  check("Lab: the bars follow a window resize in both directions", narrow.last && wide.first);
  await pg.context().close();
}

/* ---- Lab: Space bar and control sizes ---------------------------------- */
{
  const pg = await page("/lab.html", 1280);
  await pg.click("#grid .cell:nth-child(2)");
  await pg.keyboard.press("Space"); await pg.waitForTimeout(400);
  check("Lab: Space right after choosing a beat starts the metronome", await playing(pg), await status(pg));
  await pg.keyboard.press("Space"); await pg.waitForTimeout(300);
  check("Lab: Space again stops it", !(await playing(pg)), await status(pg));
  await pg.reload(); await pg.waitForTimeout(400);
  await pg.focus("#bpm"); await pg.keyboard.press("Space"); await pg.waitForTimeout(300);
  check("Lab: Space while typing in the tempo box does not start it", !(await playing(pg)));
  await pg.reload(); await pg.waitForTimeout(400);
  await pg.focus("#kit"); await pg.keyboard.press("Space"); await pg.waitForTimeout(300);
  check("Lab: Space on a menu does not start it", !(await playing(pg)));
  const small = await pg.evaluate(() => [...document.querySelectorAll(".b, .chip, select, #bpm, .txt")]
    .filter(e => e.offsetParent !== null).map(e => ({ id: e.id || e.className, h: e.getBoundingClientRect().height }))
    .filter(x => x.h < 43.5).map(x => x.id + ":" + Math.round(x.h)));
  check("Lab: visible buttons, chips and menus are at least 44px tall", small.length === 0, small.slice(0, 5).join(", "));
  const tiny = await pg.evaluate(() => [...document.querySelectorAll(".blocks .chip")].filter(e => e.offsetParent !== null)
    .map(e => parseFloat(getComputedStyle(e).fontSize)).filter(f => f < 16).length);
  check("Lab: Polyrhythm block buttons use 16px type or larger", tiny === 0);
  await pg.context().close();
}

/* ---- All three pages: no sideways scrolling on a phone ----------------- */
for (const path of ["/index.html", "/tuning.html"]) {
  const pg = await page(path, 390, 844);
  check(`${path} 390px: no sideways scrolling`, await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  check(`${path} 390px: no console errors`, pg.errors.length === 0, pg.errors.join(" | "));
  await pg.context().close();
}

await browser.close();
server.close();
console.log(failed ? `\n${failed} check(s) failed` : "\nAll UI checks passed.");
process.exit(failed ? 1 : 0);
