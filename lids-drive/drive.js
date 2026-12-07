#!/usr/bin/env node
/* Lids-quadrant drive rig: opens the Jar Lids card (I-04) and the
 * belief card (I-01) at laptop sizes and measures above-the-fold
 * geometry. Navigation mirrors tools/test-b45-jar-quadrant.js.
 *
 *   node lids-drive/drive.js <before|after>
 * Serves the deploy dir via lids-drive/serve.js (port 8932) — start it
 * first. Screenshots + report.json land in lids-drive/shots-<phase>/.
 */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");

const PHASE = process.argv[2] || "before";
const PORT = 8932;
const OUT = path.join(__dirname, "shots-" + PHASE);
const SIZES = [[1512, 982], [1440, 900], [1366, 768]];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function loadPuppeteer() {
  try { return require("puppeteer"); } catch (e) { /* fall through */ }
  const base = path.join(os.homedir(), ".npm", "_npx");
  for (const d of fs.readdirSync(base)) {
    const p = path.join(base, d, "node_modules", "puppeteer");
    if (fs.existsSync(path.join(p, "package.json"))) return require(p);
  }
  throw new Error("puppeteer not available");
}
function chromePath() {
  const base = path.join(os.homedir(), ".cache", "puppeteer", "chrome");
  for (const d of fs.readdirSync(base)) {
    const p = path.join(base, d, "chrome-linux64", "chrome");
    if (fs.existsSync(p)) return p;
  }
  throw new Error("chrome not found");
}

async function openCardAt(browser, sectionIdx, cardId, w, h) {
  const page = await browser.newPage();
  await page.emulate({
    viewport: { width: w, height: h, deviceScaleFactor: 1 },
    userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
  });
  await page.evaluateOnNewDocument(() => { try { localStorage.setItem("twayout.completed", "1"); } catch (e) {} });
  await page.goto(`http://127.0.0.1:${PORT}/?name=David&ref=Rob-Robson`, { waitUntil: "load", timeout: 30000 });
  await page.waitForFunction(() => !!window.TWPlayer, { timeout: 15000 });
  await page.evaluate(() => TWPlayer.start());
  await sleep(1200);
  await page.evaluate((idx) => {
    TWPlayer.session.furthestSection = idx;
    document.getElementById("sections-toggle").click();
  }, sectionIdx);
  await sleep(300);
  await page.evaluate((idx) => { document.getElementById("sections-menu").children[idx].click(); }, sectionIdx);
  await page.waitForFunction((idx) => TWPlayer.session.sectionIndex === idx, { timeout: 15000 }, sectionIdx);
  await page.waitForFunction(() => { const v = TWPlayer.video(); return v && v.duration > 0; }, { timeout: 15000 });
  await page.evaluate(() => { const v = TWPlayer.video(); v.playbackRate = 16; try { v.currentTime = Math.max(0, v.duration - 4); } catch (e) {} });
  const up = await page.waitForFunction((id) => {
    const cc = TWPlayer.currentCard();
    return cc && cc.interaction && cc.interaction.id === id;
  }, { timeout: 45000 }, cardId).then(() => true).catch(() => false);
  if (!up) { await page.close(); throw new Error(`card ${cardId} never opened at ${w}x${h}`); }
  await sleep(1500);
  return page;
}

const MEASURE_LIDS = () => {
  const R = (n) => { if (!n) return null; const r = n.getBoundingClientRect(); return { top: Math.round(r.top), left: Math.round(r.left), bottom: Math.round(r.bottom), right: Math.round(r.right), width: Math.round(r.width), height: Math.round(r.height) }; };
  const stage = document.querySelector(".stage");
  const overlay = document.getElementById("overlay");
  const grid = document.querySelector(".opt-grid.quad") || document.querySelector(".opt-grid");
  const card = document.querySelector(".card");
  const ovR = overlay.getBoundingClientRect();
  const cells = [...document.querySelectorAll(".opt-grid .opt-btn")].map((b) => {
    const r = b.getBoundingClientRect();
    return { rect: R(b), title: (b.querySelector(".lid-title") || {}).textContent || "",
      fullyVisible: r.top >= ovR.top - 1 && r.bottom <= ovR.bottom + 1 && r.left >= ovR.left - 1 && r.right <= ovR.right + 1 };
  });
  return {
    vw: window.innerWidth, vh: window.innerHeight,
    stage: R(stage), overlay: R(overlay),
    overlayScroll: { scrollH: overlay.scrollHeight, clientH: overlay.clientHeight, scrollTop: overlay.scrollTop },
    backBtn: R(document.querySelector(".card-back-btn")),
    kicker: R(document.querySelector(".card-kicker")),
    question: R(document.querySelector(".card-question")),
    instruction: R(document.querySelector(".card-instruction")),
    grid: grid ? { rect: R(grid), scrollH: grid.scrollHeight, clientH: grid.clientHeight, scrollTop: grid.scrollTop, overflowY: getComputedStyle(grid).overflowY, display: getComputedStyle(grid).display } : null,
    card: card ? { rect: R(card), scrollH: card.scrollHeight, clientH: card.clientHeight, scrollTop: card.scrollTop } : null,
    cells, visibleCount: cells.filter((c) => c.fullyVisible).length
  };
};

const MEASURE_BELIEF = () => {
  const R = (n) => { if (!n) return null; const r = n.getBoundingClientRect(); return { top: Math.round(r.top), left: Math.round(r.left), bottom: Math.round(r.bottom), right: Math.round(r.right), width: Math.round(r.width), height: Math.round(r.height) }; };
  const overlay = document.getElementById("overlay");
  const card = document.querySelector(".card");
  const ovR = overlay.getBoundingClientRect();
  const btns = [...document.querySelectorAll(".opt-row .opt-btn, .opt-grid .opt-btn")].map((b) => {
    const r = b.getBoundingClientRect();
    return { rect: R(b), label: b.textContent.trim(),
      fullyVisible: r.top >= ovR.top - 1 && r.bottom <= ovR.bottom + 1 && r.left >= ovR.left - 1 && r.right <= ovR.right + 1 };
  });
  return {
    vw: window.innerWidth, vh: window.innerHeight,
    stage: R(document.querySelector(".stage")), overlay: R(overlay),
    overlayScroll: { scrollH: overlay.scrollHeight, clientH: overlay.clientHeight, scrollTop: overlay.scrollTop },
    question: R(document.querySelector(".card-question")),
    card: card ? { rect: R(card), scrollH: card.scrollHeight, clientH: card.clientHeight, scrollTop: card.scrollTop } : null,
    options: btns, visibleCount: btns.filter((b) => b.fullyVisible).length, optionCount: btns.length
  };
};

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const puppeteer = loadPuppeteer();
  const browser = await puppeteer.launch({ executablePath: chromePath(), headless: true, args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required", "--mute-audio"] });
  const report = { phase: PHASE, lids: {}, belief: {} };
  try {
    for (const [w, h] of SIZES) {
      const key = `${w}x${h}`;
      const page = await openCardAt(browser, 1, "I-04", w, h);
      const m = await page.evaluate(MEASURE_LIDS);
      report.lids[key] = m;
      console.log(`LIDS ${key}: visible ${m.visibleCount}/4, grid scrollH ${m.grid.scrollH} vs clientH ${m.grid.clientH}, card scrollH ${m.card.scrollH} vs clientH ${m.card.clientH}, stage h ${m.stage.height}`);
      await page.screenshot({ path: path.join(OUT, `lids-${key}.png`) });
      await page.close();
    }
    for (const [w, h] of SIZES) {
      const key = `${w}x${h}`;
      const page = await openCardAt(browser, 0, "I-01", w, h);
      const m = await page.evaluate(MEASURE_BELIEF);
      report.belief[key] = m;
      console.log(`BELIEF ${key}: visible ${m.visibleCount}/${m.optionCount}, card scrollH ${m.card.scrollH} vs clientH ${m.card.clientH}`);
      await page.screenshot({ path: path.join(OUT, `belief-${key}.png`) });
      await page.close();
    }
  } finally {
    await browser.close();
  }
  fs.writeFileSync(path.join(OUT, "report.json"), JSON.stringify(report, null, 2));
  console.log("report: " + path.join(OUT, "report.json"));
})().catch((e) => { console.error("DRIVE ERROR:", e); process.exit(1); });
