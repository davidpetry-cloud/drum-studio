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

/* ---- Borders of things you operate: 3:1 or better, in both themes -------- */
{
  const measure = (pg, selectors) => pg.evaluate(selectors => {
    const parse = s => { const m = /rgba?\(([^)]+)\)/.exec(s); if (!m) return null; const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
    const lin = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    const lum = c => 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
    const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    // the ground a control sits on: the nearest ancestor with a solid background
    const groundOf = el => { for (let p = el.parentElement; p; p = p.parentElement) { const c = parse(getComputedStyle(p).backgroundColor); if (c && c.a === 1) return c; } return { r: 255, g: 255, b: 255, a: 1 }; };
    const out = [];
    for (const el of document.querySelectorAll(selectors)) {
      if (el.offsetParent === null) continue;
      // inside a closed fold the page does not paint (or restyle) the control, so there is nothing to measure
      let hidden = false;
      for (let d = el.closest("details"); d; d = d.parentElement && d.parentElement.closest("details")) { if (!d.open && !el.closest("summary")) hidden = true; }
      if (hidden) continue;
      const cs = getComputedStyle(el), raw = parse(cs.borderTopColor);
      if (!raw || raw.a === 0 || parseFloat(cs.borderTopWidth) < 1) continue;   // no visible 1px+ border: nothing to measure
      const ground = groundOf(el), own = parse(cs.backgroundColor), under = own && own.a === 1 ? own : ground;
      // a see-through border is blended onto what it is painted over, so we measure the colour a person actually sees
      const edge = raw.a < 1 ? { r: raw.r * raw.a + under.r * (1 - raw.a), g: raw.g * raw.a + under.g * (1 - raw.a), b: raw.b * raw.a + under.b * (1 - raw.a), a: 1 } : raw;
      // the edge of a control is readable if its border, or its solid fill, stands 3:1 off the ground around it
      const seen = Math.max(ratio(edge, ground), own && own.a === 1 ? ratio(own, ground) : 0);
      out.push({ what: (el.id ? "#" + el.id : el.tagName.toLowerCase() + "." + String(el.className).split(" ")[0]), ratio: seen });
    }
    return out;
  }, selectors);
  const LAB = ".b, #bpm, select, .num, .chip, .seg label, .txt, .theme-toggle, .navlinks .dest";
  const MAIN = ".navlinks .dest, .theme-toggle, .preset-load, .preset-del, .undo, select, input[type=text], input[type=number], .btn-ghost, .chip, .step, .cell, .tab";
  for (const [path, sel, label] of [["/lab.html", LAB, "Lab"], ["/index.html", MAIN, "Metronome"]]) {
    for (const theme of ["light", "dark"]) {
      const pg = await page(path, 1440);
      await pg.evaluate(t => document.documentElement.setAttribute("data-theme", t), theme);
      await pg.waitForTimeout(900);   // let the colour transitions finish before measuring
      const rows = await measure(pg, sel);
      const weak = rows.filter(r => r.ratio < 3);
      check(`${label} ${theme}: borders of controls reach 3:1 against their surroundings`, rows.length >= 8 && weak.length === 0,
        weak.length ? weak.slice(0, 4).map(r => `${r.what} ${r.ratio.toFixed(2)}`).join(", ") : `${rows.length} measured, lowest ${Math.min(...rows.map(r => r.ratio)).toFixed(2)}:1`);
      await pg.context().close();
    }
  }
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
