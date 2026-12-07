#!/usr/bin/env node
/* S07 V5 drive verification (6 Dec 2026): on Manase's named link —
 * (i) WITH a stored calculator result ($180/mo): the recap chips carry
 *     HIS numbers in both zones, no $63/$756 anywhere, pick chips land
 *     on the F-150 / home beats;
 * (ii) FRESH browser (no result): the recap carries $52.80 / $633.60
 *     with the TYPICAL MEMBER label + skip note, no dark zones;
 * (iii) the board recap cover shows the picked kitchen dream
 *     (calendar-18) as a photograph.
 * Serves via lids-drive/serve.js (port 8932) — start it first.
 * Screenshots + report.json land in board-drive/shots-s07v5/.
 */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");

const PORT = 8932;
const OUT = path.join(__dirname, "shots-s07v5");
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

const CHIPSTATE = () => {
  const layer = document.getElementById("chip-layer");
  const beats = [...document.querySelectorAll(".nchip-beat")];
  const vis = beats.filter((b) => !b.hidden);
  return {
    layerHidden: layer ? layer.hidden : null,
    visibleBeats: vis.map((b) => [...b.querySelectorAll(".nchip")].map((c) => ({
      text: c.textContent, display: c.style.display || ""
    })))
  };
};

async function openAtS07(browser, inject) {
  const ctx = await browser.createBrowserContext();
  const page = await ctx.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  /* completion unlocks seeking (the player otherwise snaps seeks back
     to the watched watermark) */
  await page.evaluateOnNewDocument(() => { try { localStorage.setItem("twayout.completed", "1"); } catch (e) {} });
  await page.goto(`http://127.0.0.1:${PORT}/?name=Manase&ref=Rob-Robson`, { waitUntil: "load", timeout: 30000 });
  await page.waitForFunction(() => !!window.TWPlayer, { timeout: 15000 });
  await page.evaluate(() => TWPlayer.start());
  /* the welcome stitch must fully hand over to the player screen
     before any navigation — racing it leaves the start overlay up */
  await page.waitForFunction(() => { const sp = document.getElementById("screen-player"); return sp && !sp.hidden; }, { timeout: 45000 });
  await sleep(800);
  if (inject) await page.evaluate(inject);
  await page.evaluate(() => {
    TWPlayer.session.furthestSection = 6;
    document.getElementById("sections-toggle").click();
  });
  await sleep(300);
  await page.evaluate(() => { document.getElementById("sections-menu").children[6].click(); });
  await page.waitForFunction(() => TWPlayer.session.sectionIndex === 6, { timeout: 20000 });
  await page.waitForFunction(() => { const v = TWPlayer.video(); return v && v.duration > 0; }, { timeout: 20000 });
  return { ctx, page };
}

async function seekShot(page, t, name) {
  const landed = await page.evaluate(async (tt) => {
    const v = TWPlayer.video();
    v.pause();
    v.currentTime = tt;
    await new Promise((r) => { v.addEventListener("seeked", r, { once: true }); setTimeout(r, 2500); });
    v.play();
    await new Promise((r) => setTimeout(r, 450));
    v.pause();
    return v.currentTime;
  }, t);
  await sleep(250);
  const chips = await page.evaluate(CHIPSTATE);
  chips.atTime = landed;
  await page.screenshot({ path: path.join(OUT, name + ".png") });
  return chips;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const puppeteer = loadPuppeteer();
  const browser = await puppeteer.launch({ executablePath: chromePath(), headless: true, args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required", "--mute-audio"] });
  const report = {};
  try {
    /* ---------- (i) with a stored result: $180/mo ---------- */
    const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "manifest.json"), "utf8"));
    let db;
    manifest.sections.forEach((s) => (s.interactions || []).forEach((x) => { if (x.type === "dreamboard") db = x; }));
    const pick = {};
    for (const c of db.categories) pick[c.id] = { photo: c.gallery[0].file, label: c.gallery[0].label };
    pick.calendar = { photo: "assets/dreamboard/calendar/calendar-18.jpg", label: "Cooking together in the kitchen" };
    const inject = (p) => {
      TWPlayer.session.answers.calculator_spend = { backMonthly: 180, floorBackMonthly: 63, spendMonthly: 2500 };
      TWPlayer.session.answers.dream_board = { board: p };
    };
    const a = await openAtS07(browser, () => {});
    await a.page.evaluate(inject, pick);
    report.withResult = {};
    report.withResult.reveal1 = await seekShot(a.page, 11.0, "with-result-reveal1-11s");
    report.withResult.reveal2 = await seekShot(a.page, 20.0, "with-result-reveal2-20s");
    report.withResult.ridePick = await seekShot(a.page, 30.3, "with-result-ridepick-30s");
    report.withResult.homePick = await seekShot(a.page, 34.0, "with-result-homepick-34s");
    report.withResult.price = await seekShot(a.page, 100.0, "with-result-price-100s");
    /* ---------- (iii) board recap cover on the same page ---------- */
    await a.page.evaluate(async () => {
      const v = TWPlayer.video();
      v.currentTime = 45.0;
      await new Promise((r) => { v.addEventListener("seeked", r, { once: true }); setTimeout(r, 2500); });
      v.play();
    });
    await sleep(1800);
    await a.page.evaluate(() => TWPlayer.video().pause());
    report.cover = await a.page.evaluate(() => {
      const els = [...document.querySelectorAll("[id*='close-cover'], [class*='close-cover']")].filter((e) => !e.hidden);
      const cov = els[0];
      return {
        found: !!cov,
        text: cov ? cov.textContent.replace(/\s+/g, " ").slice(0, 300) : null,
        imgs: cov ? [...cov.querySelectorAll("img")].map((i) => i.getAttribute("src")) : [],
        bgTiles: cov ? [...cov.querySelectorAll("*")].map((e) => e.style && e.style.backgroundImage).filter(Boolean).slice(0, 8) : []
      };
    });
    await a.page.screenshot({ path: path.join(OUT, "board-cover-45s.png") });
    await a.ctx.close();

    /* ---------- (ii) fresh browser: no stored result ---------- */
    const b = await openAtS07(browser, null);
    report.fresh = {};
    report.fresh.reveal1 = await seekShot(b.page, 11.0, "fresh-reveal1-11s");
    report.fresh.reveal2 = await seekShot(b.page, 20.0, "fresh-reveal2-20s");
    report.fresh.price = await seekShot(b.page, 100.0, "fresh-price-100s");
    await b.ctx.close();
  } finally {
    await browser.close();
  }
  fs.writeFileSync(path.join(OUT, "report.json"), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
})().catch((e) => { console.error("DRIVE FAILED:", e); process.exit(1); });
