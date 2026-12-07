"use strict";
const fs = require("fs"); const os = require("os"); const path = require("path");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function loadPuppeteer() { const base = path.join(os.homedir(), ".npm", "_npx");
  for (const d of fs.readdirSync(base)) { const p = path.join(base, d, "node_modules", "puppeteer");
    if (fs.existsSync(path.join(p, "package.json"))) return require(p); } throw new Error("no puppeteer"); }
function chromePath() { const base = path.join(os.homedir(), ".cache", "puppeteer", "chrome");
  for (const d of fs.readdirSync(base)) { const p = path.join(base, d, "chrome-linux64", "chrome");
    if (fs.existsSync(p)) return p; } throw new Error("no chrome"); }
async function openLids(browser, w, h, mobile) {
  const page = await browser.newPage();
  await page.emulate({ viewport: { width: w, height: h, deviceScaleFactor: mobile ? 2 : 1, isMobile: !!mobile, hasTouch: !!mobile },
    userAgent: mobile ? "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
                      : "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36" });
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
  return page;
}
(async () => {
  const EXPECTED = ["Check to check. Ready to make my everyday spending work for me.", "No one's ever shown me how. Ready to learn from proven mentors.", "I'm not sure where to start. Ready to plug into a simple system.", "My income stops when I stop. Ready to multiply my time and influence."];
  const RETIRED = ["SCARCITY", "I'm not a leader", "Don't know what to do", "I can't invest", "Too broke to escape", "No education", "Not enough time", "Not connected to the right people", "Unlucky", "Plenty of success", "no time to enjoy it", "still stuck in the jar", "outlives a paycheck"];
  const puppeteer = loadPuppeteer();
  const browser = await puppeteer.launch({ executablePath: chromePath(), headless: true, args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required", "--mute-audio"] });
  let fails = 0;
  for (const [w, h, mobile] of [[1366, 768, false], [390, 844, true]]) {
    const page = await openLids(browser, w, h, mobile);
    const cells = await page.evaluate(() => [...document.querySelectorAll(".opt-grid .opt-btn")].map((b) => {
      const vis = [...b.querySelectorAll(".lid-bullets li, .lid-desc-line")].filter((li) => {
        const s = getComputedStyle(li); const r = li.getBoundingClientRect();
        return s.display !== "none" && r.height > 0;
      }).map((li) => li.textContent.trim());
      const step = b.querySelector(".lid-step");
      const stepVis = step ? (getComputedStyle(step).display !== "none" && step.getBoundingClientRect().height > 0) : false;
      return { vis, stepVis, innerText: b.innerText || "" };
    }));
    cells.forEach((c, i) => {
      const okLine = c.vis.length === 1 && c.vis[0] === EXPECTED[i];
      const okRetired = !RETIRED.some((t) => c.innerText.indexOf(t) >= 0);
      const okStep = !c.stepVis && !/Wealth (Savings|Thinking|Building)/.test(c.innerText);
      console.log(`${w}x${h} cell ${i + 1}: desc-ok=${okLine} retired-absent=${okRetired} no-step=${okStep}` + (okLine ? "" : " got " + JSON.stringify(c.vis)));
      if (!(okLine && okRetired && okStep)) fails++;
    });
    await page.close();
  }
  await browser.close();
  console.log(fails ? `COPY CHECK: ${fails} FAIL` : "COPY CHECK: ALL PASS");
})().catch((e) => { console.error("ERR", e); process.exit(1); });
