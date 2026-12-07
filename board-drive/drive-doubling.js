#!/usr/bin/env node
/* S06 diagram doubling verification drive (6 Dec 2026): composed-player
 * screenshots of the s06 team-2 diagram (65.74-76.88) on named links,
 * plus the s07 stack-scene span composed state. Serves via
 * lids-drive/serve.js (port 8932) — start it first.
 * Shots + report.json land in board-drive/shots-doubling/. */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");

const PORT = 8932;
const OUT = path.join(__dirname, "shots-doubling");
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
  const v = TWPlayer.video();
  const vr = v.getBoundingClientRect();
  const beats = [...document.querySelectorAll(".nchip-beat")].filter((b) => !b.hidden);
  const chips = [];
  beats.forEach((b) => {
    [...b.querySelectorAll(".nchip")].forEach((c) => {
      const r = c.getBoundingClientRect();
      chips.push({
        text: c.textContent,
        x: +(((r.left - vr.left) / vr.width) * 100).toFixed(2),
        y: +(((r.top - vr.top) / vr.height) * 100).toFixed(2),
        w: +((r.width / vr.width) * 100).toFixed(2),
        h: +((r.height / vr.height) * 100).toFixed(2),
        bg: c.style.background || c.style.backgroundColor || ""
      });
    });
  });
  const sl = document.getElementById("stack-layer");
  const ss = document.querySelector(".stack");
  return {
    t: +v.currentTime.toFixed(2),
    chips,
    stack: sl ? { hidden: sl.hidden, sceneClass: ss ? ss.className : null } : null
  };
};

async function openPlayer(browser, name) {
  const ctx = await browser.createBrowserContext();
  const page = await ctx.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  await page.evaluateOnNewDocument(() => { try { localStorage.setItem("twayout.completed", "1"); } catch (e) {} });
  await page.goto(`http://127.0.0.1:${PORT}/?name=${encodeURIComponent(name)}&ref=Rob-Robson`, { waitUntil: "load", timeout: 30000 });
  await page.waitForFunction(() => !!window.TWPlayer, { timeout: 15000 });
  await page.evaluate(() => TWPlayer.start());
  await page.waitForFunction(() => { const sp = document.getElementById("screen-player"); return sp && !sp.hidden; }, { timeout: 45000 });
  await sleep(800);
  return { ctx, page };
}

async function gotoSection(page, idx) {
  await page.evaluate((i) => {
    TWPlayer.session.furthestSection = 6;
    document.getElementById("sections-toggle").click();
    document.getElementById("sections-menu").children[i].click();
  }, idx);
  await page.waitForFunction((i) => TWPlayer.session.sectionIndex === i, { timeout: 20000 }, idx);
  await page.waitForFunction(() => { const v = TWPlayer.video(); return v && v.duration > 0; }, { timeout: 20000 });
  await sleep(500);
}

async function seekShot(page, t, name) {
  await page.evaluate(async (tt) => {
    const v = TWPlayer.video();
    v.pause();
    v.currentTime = tt;
    await new Promise((res) => { v.addEventListener("seeked", res, { once: true }); setTimeout(res, 3000); });
  }, t);
  await sleep(700);
  const state = await page.evaluate(STATE);
  const vrect = await page.evaluate(() => {
    const r = TWPlayer.video().getBoundingClientRect();
    return { x: r.x, y: r.y, width: r.width, height: r.height };
  });
  await page.screenshot({ path: path.join(OUT, name + ".png"), clip: vrect });
  return state;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const puppeteer = loadPuppeteer();
  const browser = await puppeteer.launch({ executablePath: chromePath(), headless: "new", args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required"] });
  const report = {};
  try {
    for (const name of ["Dawson", "Christopher", "Rob"]) {
      const { ctx, page } = await openPlayer(browser, name);
      await gotoSection(page, 5);
      report["s06-" + name + "-66.5"] = await seekShot(page, 66.5, `s06-${name}-66.5`);
      report["s06-" + name + "-73.5"] = await seekShot(page, 73.5, `s06-${name}-73.5`);
      report["s06-" + name + "-76.0"] = await seekShot(page, 76.0, `s06-${name}-76.0`);
      await ctx.close();
    }
    const { ctx, page } = await openPlayer(browser, "Dawson");
    await gotoSection(page, 6);
    report["s07-Dawson-170"] = await seekShot(page, 170, "s07-Dawson-170");
    report["s07-Dawson-190"] = await seekShot(page, 190, "s07-Dawson-190");
    report["s07-Dawson-205"] = await seekShot(page, 205, "s07-Dawson-205");
    await ctx.close();
  } finally {
    await browser.close();
  }
  fs.writeFileSync(path.join(OUT, "report.json"), JSON.stringify(report, null, 1));
  console.log(JSON.stringify(report, null, 1));
})().catch((e) => { console.error("DRIVE FAIL", e); process.exit(1); });
