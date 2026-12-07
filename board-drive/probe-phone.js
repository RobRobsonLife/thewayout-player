#!/usr/bin/env node
"use strict";
const fs = require("fs"); const os = require("os"); const path = require("path");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function loadPuppeteer() { try { return require("puppeteer"); } catch (e) {} const base = path.join(os.homedir(), ".npm", "_npx"); for (const d of fs.readdirSync(base)) { const p = path.join(base, d, "node_modules", "puppeteer"); if (fs.existsSync(path.join(p, "package.json"))) return require(p); } throw new Error("no puppeteer"); }
function chromePath() { const base = path.join(os.homedir(), ".cache", "puppeteer", "chrome"); for (const d of fs.readdirSync(base)) { const p = path.join(base, d, "chrome-linux64", "chrome"); if (fs.existsSync(p)) return p; } throw new Error("no chrome"); }
(async () => {
  const puppeteer = loadPuppeteer();
  const browser = await puppeteer.launch({ executablePath: chromePath(), headless: true, args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required", "--mute-audio"] });
  const page = await browser.newPage();
  page.on("console", (m) => console.log("[console]", m.type(), m.text().slice(0, 200)));
  page.on("pageerror", (e) => console.log("[pageerror]", String(e).slice(0, 300)));
  await page.emulate({ viewport: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1" });
  await page.evaluateOnNewDocument(() => { try { localStorage.setItem("twayout.completed", "1"); } catch (e) {} });
  await page.goto("http://127.0.0.1:8932/?name=David&ref=Rob-Robson", { waitUntil: "load", timeout: 30000 });
  await page.waitForFunction(() => !!window.TWPlayer, { timeout: 15000 });
  const dump = async (tag) => {
    const s = await page.evaluate(() => {
      const vis = [...document.querySelectorAll(".screen")].filter((x) => !x.hidden).map((x) => x.id);
      const ov = document.getElementById("overlay");
      const cc = window.TWPlayer && TWPlayer.currentCard();
      return { visibleScreens: vis, sectionIndex: TWPlayer.session && TWPlayer.session.sectionIndex,
        card: cc && cc.interaction ? cc.interaction.id : null, overlayHidden: ov ? ov.hidden : "?", 
        bodyClass: document.body.className, innerW: window.innerWidth, innerH: window.innerHeight,
        stageRect: (() => { const st = document.querySelector(".stage"); if (!st) return null; const r = st.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; })() };
    });
    console.log(tag, JSON.stringify(s));
  };
  await dump("after-load");
  await page.evaluate(() => TWPlayer.start());
  await sleep(1200); await dump("after-start");
  await page.evaluate(() => { TWPlayer.session.furthestSection = 3; document.getElementById("sections-toggle").click(); });
  await sleep(300);
  await page.evaluate(() => { document.getElementById("sections-menu").children[3].click(); });
  await sleep(1500); await dump("after-section-jump");
  await page.evaluate(() => { const v = TWPlayer.video(); v.playbackRate = 16; try { v.currentTime = Math.max(0, v.duration - 4); } catch (e) {} });
  for (let i = 0; i < 10; i++) { await sleep(2000); await dump("t+" + (i * 2 + 2) + "s"); }
  await page.screenshot({ path: path.join(__dirname, "probe-phone.png") });
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
