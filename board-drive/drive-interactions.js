#!/usr/bin/env node
/* Board interaction contracts under the B65 layout: swipe flips,
 * headline tap-to-edit, the validation moment, and the 60s idle
 * escape docked at the stage's top-right (never over the actions).
 *   node board-drive/drive-interactions.js
 */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const PORT = 8932;
const OUT = path.join(__dirname, "shots-interactions");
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
const results = [];
function check(name, ok, extra) {
  results.push({ name, ok: !!ok });
  console.log((ok ? "PASS" : "FAIL") + "  " + name + (extra ? "  — " + extra : ""));
}
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const puppeteer = loadPuppeteer();
  const browser = await puppeteer.launch({ executablePath: chromePath(), headless: true, args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required", "--mute-audio"] });
  try {
    const page = await browser.newPage();
    await page.emulate({
      viewport: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
      userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
    });
    await page.evaluateOnNewDocument(() => { try { localStorage.setItem("twayout.completed", "1"); } catch (e) {} });
    await page.goto(`http://127.0.0.1:${PORT}/?name=David&ref=Rob-Robson`, { waitUntil: "load", timeout: 30000 });
    await page.waitForFunction(() => !!window.TWPlayer, { timeout: 15000 });
    await page.evaluate(() => TWPlayer.start());
    await sleep(1200);
    await page.evaluate(() => { TWPlayer.session.furthestSection = 3; document.getElementById("sections-toggle").click(); });
    await sleep(300);
    await page.evaluate(() => { document.getElementById("sections-menu").children[3].click(); });
    await page.waitForFunction(() => TWPlayer.session.sectionIndex === 3, { timeout: 15000 });
    await page.waitForFunction(() => { const v = TWPlayer.video(); return v && v.duration > 0; }, { timeout: 15000 });
    await page.evaluate(() => { const v = TWPlayer.video(); v.playbackRate = 16; try { v.currentTime = Math.max(0, v.duration - 4); } catch (e) {} });
    await page.waitForFunction(() => {
      const cc = TWPlayer.currentCard();
      return cc && cc.interaction && cc.interaction.id === "I-10" && document.querySelector(".board-pick");
    }, { timeout: 60000 });
    await sleep(800);

    /* --- swipe flips on the full-bleed stage --- */
    const stageBox = await page.evaluate(() => {
      const r = document.querySelector(".dream-stage").getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    });
    await page.mouse.move(stageBox.x + 80, stageBox.y);
    await page.mouse.down();
    await page.mouse.move(stageBox.x - 90, stageBox.y, { steps: 12 });
    await page.mouse.up();
    await sleep(800);
    let pos = await page.evaluate(() => (document.querySelector(".dream-stage-pos") || {}).textContent);
    check("swipe left flips to dream 2", pos === "2 of 42", String(pos));
    await page.mouse.move(stageBox.x - 80, stageBox.y);
    await page.mouse.down();
    await page.mouse.move(stageBox.x + 90, stageBox.y, { steps: 12 });
    await page.mouse.up();
    await sleep(800);
    pos = await page.evaluate(() => (document.querySelector(".dream-stage-pos") || {}).textContent);
    check("swipe right flips back to dream 1", pos === "1 of 42", String(pos));

    /* --- headline tap-to-edit --- */
    await page.click(".dream-full-label");
    await sleep(600);
    let editing = await page.evaluate(() => !!document.querySelector(".dream-full-label-input"));
    check("headline tap opens the editor", editing);
    await page.keyboard.press("Escape");
    await sleep(600);
    editing = await page.evaluate(() => !!document.querySelector(".dream-full-label-input"));
    check("Escape closes the editor uncommitted", !editing);

    /* --- pick -> validation moment (full-bleed) --- */
    await page.click(".board-pick");
    await sleep(900);
    const val = await page.evaluate(() => {
      const v = document.querySelector(".b2-validation");
      if (!v || v.hidden) return null;
      const r = v.getBoundingClientRect();
      const a = document.querySelector(".b3-actions").getBoundingClientRect();
      const p = document.querySelector(".board-pick").getBoundingClientRect();
      return { valH: Math.round(r.height), stageH: Math.round(document.querySelector(".stage").getBoundingClientRect().height),
               pickTop: Math.round(p.top), actionsTop: Math.round(a.top) };
    });
    check("validation covers the full stage", !!val && Math.abs(val.valH - val.stageH) <= 1, val ? `val ${val.valH} vs stage ${val.stageH}` : "no validation");
    check("action row stays on top of the validation", !!val && val.pickTop >= val.actionsTop, val ? `pick top ${val.pickTop}` : "");
    await page.screenshot({ path: path.join(OUT, "validation-fullbleed.png") });

    /* --- idle 60s: the escape docks top-right, clear of everything --- */
    console.log("waiting out the 60s idle window for the escape pill…");
    await page.waitForFunction(() => {
      const b = document.querySelector(".card-skip-btn");
      return b && !b.hidden;
    }, { timeout: 90000 });
    await sleep(600);
    const dock = await page.evaluate(() => {
      const R = (n) => { const r = n.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right) }; };
      const skip = R(document.querySelector(".card-skip-btn"));
      const pick = R(document.querySelector(".board-pick"));
      const posEl = R(document.querySelector(".dream-stage-pos"));
      const prog = R(document.querySelector(".b2-progress"));
      const stage = R(document.querySelector(".stage"));
      const overlap = (a, b) => !(a.bottom <= b.top || a.top >= b.bottom || a.right <= b.left || a.left >= b.right);
      return { skip, pick, pos: posEl, prog, stage,
               overlapPick: overlap(skip, pick),
               overlapPos: overlap(skip, posEl),
               overlapProg: overlap(skip, prog) };
    });
    check("idle escape visible", !!dock.skip);
    check("escape docked in the top band", dock.skip.top - dock.stage.top < 90, `skip top ${dock.skip.top}, stage top ${dock.stage.top}`);
    check("escape never overlaps the action row", !dock.overlapPick);
    check("escape clear of the photo counter", !dock.overlapPos, `counter top ${dock.pos.top}, skip bottom ${dock.skip.bottom}`);
    check("escape clear of the progress pill", !dock.overlapProg, `prog right ${dock.prog.right}, skip left ${dock.skip.left}`);
    await page.screenshot({ path: path.join(OUT, "idle-escape-dock.png") });
    await page.close();
  } finally {
    await browser.close();
  }
  const failed = results.filter((r) => !r.ok);
  console.log(`\nINTERACTIONS: ${results.length - failed.length}/${results.length} checks passed`);
  process.exit(failed.length ? 2 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
