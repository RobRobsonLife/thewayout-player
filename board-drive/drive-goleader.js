#!/usr/bin/env node
/* GO LEADER NAME CHIP verification drive (7 Dec 2026): the viewer's
 * name beside the leader figure's head for the slide's whole span
 * (s06 76.267-97.500), the team-2 cover gone from the slide, and
 * "Team 2" never covered. Serves via lids-drive/serve.js (port
 * 8932) — start it first. Shots + report.json land in
 * board-drive/shots-goleader/. */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");

const PORT = 8932;
const OUT = path.join(__dirname, "shots-goleader");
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
        fsPx: +parseFloat(getComputedStyle(c).fontSize).toFixed(1),
        clipped: c.scrollWidth > c.clientWidth + 1
      });
    });
  });
  return { t: +v.currentTime.toFixed(2), chips };
};

async function openPlayer(browser, name) {
  const ctx = await browser.createBrowserContext();
  const page = await ctx.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  await page.evaluateOnNewDocument(() => { try { localStorage.setItem("twayout.completed", "1"); } catch (e) {} });
  const q = name ? `?name=${encodeURIComponent(name)}&ref=Rob-Robson` : `?ref=Rob-Robson`;
  await page.goto(`http://127.0.0.1:${PORT}/${q}`, { waitUntil: "load", timeout: 30000 });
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

const checks = [];
function check(label, ok, detail) { checks.push({ label, ok: !!ok, detail: detail || "" }); }

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const puppeteer = loadPuppeteer();
  const browser = await puppeteer.launch({ executablePath: chromePath(), headless: "new", args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required"] });
  const report = {};
  try {
    // Short name: Rob
    {
      const { ctx, page } = await openPlayer(browser, "Rob");
      await gotoSection(page, 5);
      report.rob_76_1 = await seekShot(page, 76.1, "rob-76.1-chain");
      report.rob_76_5 = await seekShot(page, 76.5, "rob-76.5-slide-start");
      report.rob_86 = await seekShot(page, 86, "rob-86-slide-mid");
      report.rob_97_2 = await seekShot(page, 97.2, "rob-97.2-slide-end");
      report.rob_97_6 = await seekShot(page, 97.6, "rob-97.6-after");
      await ctx.close();
    }
    // Long name: Christopher
    {
      const { ctx, page } = await openPlayer(browser, "Christopher");
      await gotoSection(page, 5);
      report.chris_76_5 = await seekShot(page, 76.5, "christopher-76.5-slide-start");
      report.chris_86 = await seekShot(page, 86, "christopher-86-slide-mid");
      report.chris_97_2 = await seekShot(page, 97.2, "christopher-97.2-slide-end");
      await ctx.close();
    }
    // No-name fallback
    {
      const { ctx, page } = await openPlayer(browser, null);
      await gotoSection(page, 5);
      report.noname_86 = await seekShot(page, 86, "noname-86-slide-mid");
      await ctx.close();
    }
  } finally {
    await browser.close();
  }

  const one = (s) => (s && s.chips && s.chips.length === 1) ? s.chips[0] : null;
  const c761 = one(report.rob_76_1);
  check("chain 76.1: team-2 cover still on the chain diagram (Rob at old YOU spot; renders uppercase via .nchip-upper)", c761 && c761.text === "Rob" && Math.abs(c761.y - 48.3) < 0.6, JSON.stringify(c761));
  for (const k of ["rob_76_5", "rob_86", "rob_97_2"]) {
    const c = one(report[k]);
    check(k + ": exactly one chip, ROB, beside the head", c && c.text === "Rob" && Math.abs(c.x - 54.5) < 0.6 && Math.abs(c.y - 38.6) < 0.6, JSON.stringify(c));
    check(k + ": chip clear of Team 2 label band (chip bottom < 48.6)", c && (c.y + c.h) < 48.6, c ? "bottom=" + (c.y + c.h) : "no chip");
  }
  check("97.6: chip leaves with the slide (no chips)", report.rob_97_6 && report.rob_97_6.chips.length === 0, JSON.stringify(report.rob_97_6 && report.rob_97_6.chips));
  for (const k of ["chris_76_5", "chris_86", "chris_97_2"]) {
    const c = one(report[k]);
    check(k + ": CHRISTOPHER present, shrunk to fit, not clipped", c && c.text === "Christopher" && !c.clipped && Math.abs(c.x - 54.5) < 0.6, JSON.stringify(c));
  }
  const cn = one(report.noname_86);
  check("no-name fallback: chip reads You (rendered YOU) beside the head", cn && cn.text === "You" && Math.abs(cn.y - 38.6) < 0.6, JSON.stringify(cn));

  report.checks = checks;
  fs.writeFileSync(path.join(OUT, "report.json"), JSON.stringify(report, null, 1));
  const failed = checks.filter((c) => !c.ok);
  console.log(JSON.stringify(checks, null, 1));
  console.log(failed.length ? ("DRIVE: " + failed.length + " CHECK(S) FAILED") : "DRIVE: ALL CHECKS PASS");
  process.exit(failed.length ? 2 : 0);
})().catch((e) => { console.error("DRIVE FAIL", e); process.exit(1); });
