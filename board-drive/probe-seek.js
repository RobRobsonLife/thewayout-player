#!/usr/bin/env node
/* Probe: what happens to currentTime around a seek to 13 in s06? */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const BASE = process.argv[2] || "http://127.0.0.1:8933";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function loadPuppeteer() {
  try { return require("puppeteer"); } catch (e) {}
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
(async () => {
  const puppeteer = loadPuppeteer();
  const browser = await puppeteer.launch({ executablePath: chromePath(), headless: true,
    args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required", "--mute-audio"] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  await page.evaluateOnNewDocument(() => { try { localStorage.setItem("twayout.completed", "1"); } catch (e) {} });
  page.on("console", (m) => console.log("[page]", m.text().slice(0, 200)));
  await page.goto(`${BASE}/?name=John&ref=Rob-Robson`, { waitUntil: "load", timeout: 60000 });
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
  for (let i = 0; i < 4; i++) {
    console.log("pre-seek", await page.evaluate(() => { const v = TWPlayer.video(); return { t: v.currentTime, rs: v.readyState, paused: v.paused, src: (v.currentSrc || "").split("/").pop() }; }));
    await sleep(500);
  }
  await page.evaluate(() => {
    const v = TWPlayer.video();
    window.__seekLog = [];
    v.addEventListener("seeking", () => window.__seekLog.push(["seeking", v.currentTime]));
    v.addEventListener("seeked", () => window.__seekLog.push(["seeked", v.currentTime]));
    v.pause();
    v.currentTime = 13.0;
  });
  for (let i = 0; i < 6; i++) {
    await sleep(400);
    console.log("post-seek", await page.evaluate(() => { const v = TWPlayer.video(); return { t: v.currentTime, rs: v.readyState, paused: v.paused, log: window.__seekLog }; }));
  }
  await page.evaluate(() => { const v = TWPlayer.video(); v.play(); });
  await sleep(600);
  await page.evaluate(() => { TWPlayer.video().pause(); });
  console.log("after play", await page.evaluate(() => { const v = TWPlayer.video(); return { t: v.currentTime, paused: v.paused }; }));
  await page.screenshot({ path: path.join(__dirname, "probe-seek.png") });
  await browser.close();
})().catch((e) => { console.error("PROBE FAILED:", e); process.exit(1); });
