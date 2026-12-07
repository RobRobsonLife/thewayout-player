#!/usr/bin/env node
"use strict";
const fs = require("fs"); const os = require("os"); const path = require("path");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function lp(){try{return require("puppeteer")}catch(e){}const b=path.join(os.homedir(),".npm","_npx");for(const d of fs.readdirSync(b)){const p=path.join(b,d,"node_modules","puppeteer");if(fs.existsSync(path.join(p,"package.json")))return require(p)}throw new Error("np")}
function cp(){const b=path.join(os.homedir(),".cache","puppeteer","chrome");for(const d of fs.readdirSync(b)){const p=path.join(b,d,"chrome-linux64","chrome");if(fs.existsSync(p))return p}throw new Error("nc")}
(async () => {
  const puppeteer = lp();
  const browser = await puppeteer.launch({ executablePath: cp(), headless: true, args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required", "--mute-audio"] });
  const page = await browser.newPage();
  await page.emulate({ viewport: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1" });
  await page.evaluateOnNewDocument(() => {
    const OrigAudio = window.Audio;
    window.__alog = [];
    window.Audio = function (src) {
      const a = new OrigAudio(src);
      const rec = { el: a, srcAtPlay: "", playedAt: 0, endedAt: 0, errAt: 0 };
      window.__alog.push(rec);
      const op = a.play.bind(a);
      a.play = function () { rec.srcAtPlay = a.src; rec.playedAt = Date.now(); return op(); };
      a.addEventListener("ended", () => { rec.endedAt = Date.now(); });
      a.addEventListener("error", () => { rec.errAt = Date.now(); });
      return a;
    };
    window.Audio.prototype = OrigAudio.prototype;
    try { localStorage.setItem("twayout.completed", "1"); } catch (e) {}
  });
  await page.goto("http://127.0.0.1:8932/?name=Zzqx&ref=Rob-Robson", { waitUntil: "load", timeout: 30000 });
  await page.waitForFunction(() => !!window.TWPlayer, { timeout: 15000 });
  await page.evaluate(() => TWPlayer.start());
  await sleep(1200);
  await page.evaluate(() => { TWPlayer.session.furthestSection = 3; document.getElementById("sections-toggle").click(); });
  await sleep(300);
  await page.evaluate(() => { document.getElementById("sections-menu").children[3].click(); });
  await page.waitForFunction(() => TWPlayer.session.sectionIndex === 3, { timeout: 15000 });
  await page.waitForFunction(() => { const v = TWPlayer.video(); return v && v.duration > 0; }, { timeout: 15000 });
  await page.evaluate(() => { const v = TWPlayer.video(); v.playbackRate = 16; try { v.currentTime = Math.max(0, v.duration - 4); } catch (e) {} });
  await page.waitForFunction(() => { const cc = TWPlayer.currentCard(); return cc && cc.interaction && cc.interaction.id === "I-10" && document.querySelector(".board-pick"); }, { timeout: 60000 });
  const dump = async (tag) => {
    const rows = await page.evaluate(() => window.__alog.map((r) => ({
      src: (r.srcAtPlay || r.el.src || "").split("/").slice(-1)[0],
      played: !!r.playedAt, ended: !!r.endedAt, err: !!r.errAt,
      ct: r.el ? Math.round(r.el.currentTime * 10) / 10 : null,
      dur: r.el && isFinite(r.el.duration) ? Math.round(r.el.duration * 10) / 10 : null,
      paused: r.el ? r.el.paused : null
    })));
    console.log(tag, JSON.stringify(rows));
  };
  for (let i = 0; i < 8; i++) { await sleep(1000); await dump("open+" + (i + 1) + "s"); }
  await page.click(".board-pick");
  await sleep(600);
  await page.click(".board-forward");
  for (let i = 0; i < 14; i++) { await sleep(1000); await dump("pick+" + (i + 1) + "s"); }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
