#!/usr/bin/env node
/* Welcome-chip typography drive (6 Dec 2026): measures the painted
 * demo-welcome name + sender chips against the film's baked line.
 *   node board-drive/drive-welcome.js <baseUrl> <outDir>
 * Cases: John/Rob · Manase/Rob · Christopher/Randy · "Christopher Alexander"/Rob.
 * For each: seek s06 -> 13.0 (demo-welcome beat), screenshot, and record
 * the chip-frame rect + welcome chip rects/computed styles for pixel mapping.
 */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");

const BASE = process.argv[2] || "http://127.0.0.1:8933";
const OUT = process.argv[3] || path.join(__dirname, "shots-welcome");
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

const STATE = () => {
  const cf = document.getElementById("chip-frame");
  const cfr = cf ? cf.getBoundingClientRect() : null;
  const beats = [...document.querySelectorAll(".nchip-beat")];
  const vis = beats.filter((b) => !b.hidden);
  return {
    chipFrame: cfr ? { x: cfr.x, y: cfr.y, w: cfr.width, h: cfr.height } : null,
    chips: vis.flatMap((b) => [...b.querySelectorAll(".nchip")].map((c) => {
      const r = c.getBoundingClientRect();
      const cs = getComputedStyle(c);
      return { text: c.textContent, fontFamily: cs.fontFamily, fontSize: cs.fontSize,
               fontWeight: cs.fontWeight, color: cs.color, rect: { x: r.x, y: r.y, w: r.width, h: r.height } };
    }))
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
  await page.waitForFunction(() => { const sp = document.getElementById("screen-player"); return sp && !sp.hidden; }, { timeout: 180000 });
  await sleep(800);
  await page.evaluate(() => {
    TWPlayer.session.furthestSection = 5;
    document.getElementById("sections-toggle").click();
  });
  await sleep(300);
  await page.evaluate(() => { document.getElementById("sections-menu").children[5].click(); });
  await page.waitForFunction(() => TWPlayer.session.sectionIndex === 5, { timeout: 30000 });
  await page.waitForFunction(() => { const v = TWPlayer.video(); return v && v.duration > 0; }, { timeout: 30000 });
  await page.evaluate(async () => {
    try {
      await document.fonts.load("700 40px 'Barlow Semi Condensed'");
      await document.fonts.load("800 20px 'Nunito'");
      await document.fonts.ready;
    } catch (e) {}
  });
  return { ctx, page };
}

async function seekShot(page, t, name) {
  const landed = await page.evaluate(async (tt) => {
    const v = TWPlayer.video();
    v.pause();
    v.currentTime = tt;
    await new Promise((r) => { v.addEventListener("seeked", r, { once: true }); setTimeout(r, 3000); });
    v.play();
    await new Promise((r) => setTimeout(r, 450));
    v.pause();
    return v.currentTime;
  }, t);
  await sleep(300);
  const st = await page.evaluate(STATE);
  st.atTime = landed;
  await page.screenshot({ path: path.join(OUT, name + ".png") });
  return st;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const puppeteer = loadPuppeteer();
  const launchArgs = ["--no-sandbox", "--autoplay-policy=no-user-gesture-required", "--mute-audio", "--force-device-scale-factor=1", "--ignore-certificate-errors"];
  try {
    const p = process.env.https_proxy || process.env.HTTPS_PROXY || "";
    if (process.env.WELCOME_PROXY) launchArgs.push(`--proxy-server=${process.env.WELCOME_PROXY}`);
    else if (p) { const u = new URL(p); launchArgs.push(`--proxy-server=${u.protocol}//${u.host}`); }
  } catch (e) { /* local runs need no proxy */ }
  const browser = await puppeteer.launch({ executablePath: chromePath(), headless: true, args: launchArgs });
  const report = { base: BASE, cases: {} };
  const ALL_CASES = [
    ["john", "name=John&ref=Rob-Robson"],
    ["manase", "name=Manase&ref=Rob-Robson"],
    ["christopher", "name=Christopher&ref=Randy"],
    ["christopher-alexander", "name=" + encodeURIComponent("Christopher Alexander") + "&ref=Rob-Robson"]
  ];
  const cases = process.env.WELCOME_CASES ? ALL_CASES.filter(([k]) => process.env.WELCOME_CASES.split(",").includes(k)) : ALL_CASES;
  try {
    for (const [key, q] of cases) {
      console.log("case:", key);
      const s = await openAtS06(browser, q);
      report.cases[key] = await seekShot(s.page, 13.0, key + "-welcome-13s");
      await s.ctx.close();
    }
  } finally {
    await browser.close();
  }
  fs.writeFileSync(path.join(OUT, "report.json"), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
})().catch((e) => { console.error("DRIVE FAILED:", e); process.exit(1); });
