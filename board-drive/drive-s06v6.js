#!/usr/bin/env node
/* S06 V6 drive verification (6 Dec 2026): the rebuilt demo overlay spec
 * (s06-v6-demo-rebuild-progress.md §7) against a served player build.
 *   node board-drive/drive-s06v6.js <baseUrl> <outDir>
 * baseUrl defaults to the local rig (http://127.0.0.1:8933); pass the
 * live Pages URL to verify the shipped build. Two named links:
 *   (i)  ?name=Manase&ref=Rob-Robson — every demo name zone must read
 *        "Manase", the welcome sender "Rob", NO Maria anywhere;
 *   (ii) ?name=Rob&ref=Randy — welcome must read "Rob" + sender "Randy".
 * Probes: list-1 7.0 · contact-1 10.0 · welcome 13.0 · contact-2 15.32 ·
 * list-2 17.5 · activity 19.75 + 24.0 · after-activity 28.9 (no chips —
 * the old window painted 1.47s onto the navy animation) · pre-demo 5.0.
 */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");

const BASE = process.argv[2] || "http://127.0.0.1:8933";
const OUT = process.argv[3] || path.join(__dirname, "shots-s06v6-local");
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
    visibleBeatCount: vis.length,
    chips: vis.flatMap((b) => [...b.querySelectorAll(".nchip")].map((c) => ({
      text: c.textContent,
      font: (c.style.fontFamily || "").slice(0, 40),
      w: c.style.width,
      display: c.style.display || ""
    })))
  };
};

async function openAtS06(browser, query) {
  const ctx = await browser.createBrowserContext();
  const page = await ctx.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  await page.evaluateOnNewDocument(() => { try { localStorage.setItem("twayout.completed", "1"); } catch (e) {} });
  await page.goto(`${BASE}/?${query}`, { waitUntil: "load", timeout: 60000 });
  await page.waitForFunction(() => !!window.TWPlayer, { timeout: 20000 });
  await page.evaluate(() => TWPlayer.start());
  await page.waitForFunction(() => { const sp = document.getElementById("screen-player"); return sp && !sp.hidden; }, { timeout: 60000 });
  await sleep(800);
  await page.evaluate(() => {
    TWPlayer.session.furthestSection = 5;
    document.getElementById("sections-toggle").click();
  });
  await sleep(300);
  await page.evaluate(() => { document.getElementById("sections-menu").children[5].click(); });
  await page.waitForFunction(() => TWPlayer.session.sectionIndex === 5, { timeout: 30000 });
  await page.waitForFunction(() => { const v = TWPlayer.video(); return v && v.duration > 0; }, { timeout: 30000 });
  /* make sure the Barlow face has loaded before judging the welcome */
  await page.evaluate(async () => { try { await document.fonts.load("700 40px 'Barlow Semi Condensed'"); } catch (e) {} });
  return { ctx, page };
}

async function seekShot(page, t, name, burstMs) {
  const landed = await page.evaluate(async (tt, burst) => {
    const v = TWPlayer.video();
    v.pause();
    v.currentTime = tt;
    await new Promise((r) => { v.addEventListener("seeked", r, { once: true }); setTimeout(r, 3000); });
    v.play();
    await new Promise((r) => setTimeout(r, burst));
    v.pause();
    return v.currentTime;
  }, t, burstMs || 450);
  await sleep(300);
  const chips = await page.evaluate(CHIPSTATE);
  chips.atTime = landed;
  chips.target = t;
  await page.screenshot({ path: path.join(OUT, name + ".png") });
  return chips;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const puppeteer = loadPuppeteer();
  const launchArgs = ["--no-sandbox", "--autoplay-policy=no-user-gesture-required", "--mute-audio"];
  /* the VM egresses through a proxy; hand Chrome its host only (never
     any credential embedded in the env value) */
  try {
    const p = process.env.https_proxy || process.env.HTTPS_PROXY || "";
    if (p) { const u = new URL(p); launchArgs.push(`--proxy-server=${u.protocol}//${u.host}`); }
  } catch (e) { /* local runs need no proxy */ }
  const browser = await puppeteer.launch({ executablePath: chromePath(), headless: true, args: launchArgs });
  const report = { base: BASE };
  try {
    const a = await openAtS06(browser, "name=Manase&ref=Rob-Robson");
    report.manase = {};
    report.manase.preDemo = await seekShot(a.page, 5.0, "manase-00-import-5s");
    report.manase.list1 = await seekShot(a.page, 7.0, "manase-01-list1-7s");
    report.manase.contact1 = await seekShot(a.page, 10.0, "manase-02-contact1-10s");
    report.manase.welcome = await seekShot(a.page, 13.0, "manase-03-welcome-13s");
    report.manase.contact2 = await seekShot(a.page, 15.30, "manase-04-contact2-15.3s", 130);
    report.manase.list2 = await seekShot(a.page, 17.5, "manase-05-list2-17.5s");
    report.manase.activityStart = await seekShot(a.page, 19.75, "manase-06-activity-19.75s");
    report.manase.activity = await seekShot(a.page, 24.0, "manase-07-activity-24s");
    report.manase.afterActivity = await seekShot(a.page, 28.9, "manase-08-after-activity-28.9s");
    report.manase.barlowLoaded = await a.page.evaluate(() => { try { return document.fonts.check("700 40px 'Barlow Semi Condensed'"); } catch (e) { return String(e); } });
    await a.ctx.close();

    const b = await openAtS06(browser, "name=Rob&ref=Randy");
    report.robRandy = {};
    report.robRandy.welcome = await seekShot(b.page, 13.0, "rob-randy-welcome-13s");
    await b.ctx.close();
  } finally {
    await browser.close();
  }
  fs.writeFileSync(path.join(OUT, "report.json"), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
})().catch((e) => { console.error("DRIVE FAILED:", e); process.exit(1); });
