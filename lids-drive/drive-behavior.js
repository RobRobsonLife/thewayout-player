"use strict";
const fs = require("fs"); const os = require("os"); const path = require("path");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function loadPuppeteer() { const base = path.join(os.homedir(), ".npm", "_npx");
  for (const d of fs.readdirSync(base)) { const p = path.join(base, d, "node_modules", "puppeteer");
    if (fs.existsSync(path.join(p, "package.json"))) return require(p); } throw new Error("no puppeteer"); }
function chromePath() { const base = path.join(os.homedir(), ".cache", "puppeteer", "chrome");
  for (const d of fs.readdirSync(base)) { const p = path.join(base, d, "chrome-linux64", "chrome");
    if (fs.existsSync(p)) return p; } throw new Error("no chrome"); }
async function openLids(page) {
  await page.emulate({ viewport: { width: 1366, height: 768, deviceScaleFactor: 1 },
    userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36" });
  await page.evaluateOnNewDocument(() => { try { localStorage.setItem("twayout.completed", "1"); } catch (e) {} });
  await page.goto("http://127.0.0.1:8932/?name=David&ref=Rob-Robson", { waitUntil: "load", timeout: 30000 });
  await page.waitForFunction(() => !!window.TWPlayer, { timeout: 15000 });
  await page.evaluate(() => TWPlayer.start());
  await sleep(1200);
  await page.evaluate(() => { TWPlayer.session.furthestSection = 1; document.getElementById("sections-toggle").click(); });
  await sleep(300);
  await page.evaluate(() => { document.getElementById("sections-menu").children[1].click(); });
  await page.waitForFunction(() => TWPlayer.session.sectionIndex === 1, { timeout: 15000 });
  await page.waitForFunction(() => { const v = TWPlayer.video(); return v && v.duration > 0; }, { timeout: 15000 });
  await page.evaluate(() => { const v = TWPlayer.video(); v.playbackRate = 16; try { v.currentTime = Math.max(0, v.duration - 4); } catch (e) {} });
  await page.waitForFunction(() => { const cc = TWPlayer.currentCard(); return cc && cc.interaction && cc.interaction.id === "I-04"; }, { timeout: 45000 });
  await sleep(1200);
}
(async () => {
  const puppeteer = loadPuppeteer();
  const browser = await puppeteer.launch({ executablePath: chromePath(), headless: true, args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required", "--mute-audio"] });
  // 1) Pick the Golden Lid -> validation -> auto-continue.
  let page = await browser.newPage();
  await openLids(page);
  await page.evaluate(() => { document.querySelectorAll(".opt-grid .opt-btn")[3].click(); });
  await sleep(1000);
  const st = await page.evaluate(() => {
    const a = TWPlayer.session.answers.scarcities;
    const box = document.querySelector(".validation");
    return { answer: a || null, validationShown: !!box && !box.hidden && box.textContent.trim().length > 0,
             gridHidden: document.querySelector(".opt-grid").hidden };
  });
  console.log("PICK golden:", JSON.stringify(st));
  const cont = await page.waitForFunction(() => { const ov = document.getElementById("overlay"); return ov.hidden || !TWPlayer.currentCard(); }, { timeout: 120000 }).then(() => true).catch(() => false);
  console.log("AUTO-CONTINUE after validation:", cont);
  await page.close();
  // 2) Back button rewinds off a fresh card.
  page = await browser.newPage();
  await openLids(page);
  const before = await page.evaluate(() => TWPlayer.video().currentTime);
  await page.evaluate(() => { document.querySelector(".card-back-btn").click(); });
  await sleep(1500);
  const back = await page.evaluate(() => ({ card: !!TWPlayer.currentCard(), t: TWPlayer.video().currentTime, overlayHidden: document.getElementById("overlay").hidden }));
  console.log("BACK:", JSON.stringify({ tBefore: Math.round(before), ...back }));
  await page.close();
  await browser.close();
})().catch((e) => { console.error("ERR", e); process.exit(1); });
