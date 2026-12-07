"use strict";
/* A/B: serve the PRE-EDIT player.css (reconstructed by removing the
 * B64 block) via request interception; measure phone lids geometry. */
const fs = require("fs"); const os = require("os"); const path = require("path");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function loadPuppeteer() { const base = path.join(os.homedir(), ".npm", "_npx");
  for (const d of fs.readdirSync(base)) { const p = path.join(base, d, "node_modules", "puppeteer");
    if (fs.existsSync(path.join(p, "package.json"))) return require(p); } throw new Error("no puppeteer"); }
function chromePath() { const base = path.join(os.homedir(), ".cache", "puppeteer", "chrome");
  for (const d of fs.readdirSync(base)) { const p = path.join(base, d, "chrome-linux64", "chrome");
    if (fs.existsSync(p)) return p; } throw new Error("no chrome"); }
(async () => {
  const origCss = fs.readFileSync("/tmp/player-css-orig.css", "utf8");
  const puppeteer = loadPuppeteer();
  const browser = await puppeteer.launch({ executablePath: chromePath(), headless: true, args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required", "--mute-audio"] });
  for (const [w, h] of [[390, 844], [390, 660]]) {
    const page = await browser.newPage();
    await page.emulate({ viewport: { width: w, height: h, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
      userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1" });
    await page.setRequestInterception(true);
    page.on("request", (req) => {
      if (req.url().endsWith("/assets/css/player.css")) req.respond({ status: 200, contentType: "text/css", body: origCss });
      else req.continue();
    });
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
    await sleep(1500);
    const m = await page.evaluate(() => {
      const grid = document.querySelector(".opt-grid.quad");
      const cells = [...document.querySelectorAll(".opt-grid .opt-btn")].map((b) => { const r = b.getBoundingClientRect();
        return [Math.round(r.top), Math.round(r.left), Math.round(r.width), Math.round(r.height)]; });
      return { gridScroll: [grid.scrollHeight, grid.clientHeight], cells };
    });
    console.log(`PHONE-AB orig-css ${w}x${h}: ` + JSON.stringify(m));
    await page.close();
  }
  await browser.close();
})().catch((e) => { console.error("ERR", e); process.exit(1); });
