#!/usr/bin/env node
/* Board spoken-guidance drive: verifies the B65 audio chain on a
 * named link with the clips host stubbed by request interception
 * (index from the bank's clips-index.json; Aaron's lead_board_open
 * served from the fresh bank render), and the generic fallback on
 * an unbanked name. Every Audio the player creates is logged.
 *
 *   node board-drive/drive-guidance.js
 * Serves via lids-drive/serve.js (port 8932) — start it first.
 */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");

const PORT = 8932;
const OUT = path.join(__dirname, "shots-guidance");
const SCRATCH = path.join(os.homedir(), "workspace/tmp-scratch/lead-lids-aria-20261205");
const CLIPS = "https://robrobsonlife.github.io/thewayout-clips/";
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

const INSTRUMENT = () => {
  const OrigAudio = window.Audio;
  window.__alog = [];
  window.Audio = function (src) {
    const a = new OrigAudio(src);
    const rec = { srcAtPlay: "", playedAt: 0, endedAt: 0 };
    window.__alog.push(rec);
    const op = a.play.bind(a);
    a.play = function () { rec.srcAtPlay = a.src; rec.playedAt = Date.now(); return op(); };
    a.addEventListener("ended", () => { rec.endedAt = Date.now(); });
    return a;
  };
  window.Audio.prototype = OrigAudio.prototype;
};

async function newPage(browser, name) {
  const page = await browser.newPage();
  await page.emulate({
    viewport: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
  });
  await page.evaluateOnNewDocument(INSTRUMENT);
  await page.evaluateOnNewDocument(() => { try { localStorage.setItem("twayout.completed", "1"); } catch (e) {} });
  await page.setRequestInterception(true);
  const indexBody = fs.readFileSync(path.join(SCRATCH, "clips-index.json"));
  const aaronClip = fs.readFileSync(path.join(SCRATCH, "out-lead_board_open", "aaron-lead_board_open.mp3"));
  page.on("request", (req) => {
    const url = req.url();
    if (url === CLIPS + "index.json") {
      req.respond({ status: 200, contentType: "application/json", headers: { "Access-Control-Allow-Origin": "*" }, body: indexBody });
    } else if (url === CLIPS + "names/aaron/lead_board_open.mp3") {
      req.respond({ status: 200, contentType: "audio/mpeg", headers: { "Access-Control-Allow-Origin": "*" }, body: aaronClip });
    } else if (url.startsWith(CLIPS)) {
      req.respond({ status: 404, body: "nf" });
    } else {
      req.continue();
    }
  });
  await page.goto(`http://127.0.0.1:${PORT}/?name=${name}&ref=Rob-Robson`, { waitUntil: "load", timeout: 30000 });
  await page.waitForFunction(() => !!window.TWPlayer, { timeout: 15000 });
  return page;
}

async function openBoard(page) {
  await page.evaluate(() => TWPlayer.start());
  await sleep(1200);
  await page.evaluate(() => {
    TWPlayer.session.furthestSection = 3;
    document.getElementById("sections-toggle").click();
  });
  await sleep(300);
  await page.evaluate(() => { document.getElementById("sections-menu").children[3].click(); });
  await page.waitForFunction(() => TWPlayer.session.sectionIndex === 3, { timeout: 15000 });
  await page.waitForFunction(() => { const v = TWPlayer.video(); return v && v.duration > 0; }, { timeout: 15000 });
  await page.evaluate(() => { const v = TWPlayer.video(); v.playbackRate = 16; try { v.currentTime = Math.max(0, v.duration - 4); } catch (e) {} });
  await page.waitForFunction(() => {
    const cc = TWPlayer.currentCard();
    return cc && cc.interaction && cc.interaction.id === "I-10" && document.querySelector(".board-pick");
  }, { timeout: 60000 });
}

const log = (page) => page.evaluate(() =>
  window.__alog.filter((r) => r.playedAt).map((r) => ({
    src: r.srcAtPlay.split("/").slice(-2).join("/"),
    playedAt: r.playedAt, endedAt: r.endedAt
  })));

async function waitAudio(page, substr, timeoutMs) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeoutMs) {
    const alog = await log(page);
    const hit = alog.find((r) => r.src.includes(substr));
    if (hit) return hit;
    await sleep(500);
  }
  return null;
}

const results = [];
function check(name, ok, extra) {
  results.push({ name, ok: !!ok, extra: extra || "" });
  console.log((ok ? "PASS" : "FAIL") + "  " + name + (extra ? "  — " + extra : ""));
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const puppeteer = loadPuppeteer();
  const browser = await puppeteer.launch({ executablePath: chromePath(), headless: true, args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required", "--mute-audio"] });
  try {
    /* ---------- named path: Aaron (banked) ---------- */
    const page = await newPage(browser, "Aaron");
    await openBoard(page);
    const openClip = await waitAudio(page, "lead_board_open", 30000);
    const howto = await waitAudio(page, "board-open-howto", 45000);
    let alog = await log(page);
    check("named: lead_board_open plays", !!openClip, openClip ? openClip.src : JSON.stringify(alog.map((r) => r.src)));
    check("named: how-to follows the name sentence", !!(openClip && howto && howto.playedAt >= (openClip.endedAt || openClip.playedAt)),
      openClip && howto ? `open ended ${openClip.endedAt}, howto at ${howto.playedAt}` : "");
    const ui = await page.evaluate(() => ({
      hint: !!document.querySelector(".dream-nav-hint"),
      label: (document.querySelector(".dream-nav-label") || {}).textContent || null,
      pulse: document.querySelector(".board-pick").className.includes("board-pick-hint"),
      pos: (document.querySelector(".dream-stage-pos") || {}).textContent || null
    }));
    check("first dream: teach hint visible", ui.hint);
    check("first dream: nav label 'More dream days'", ui.label === "More dream days", String(ui.label));
    check("first dream: Choose pill pulses", ui.pulse);
    check("first dream: counter 1 of 42", ui.pos === "1 of 42", String(ui.pos));
    await page.screenshot({ path: path.join(OUT, "guidance-calendar-first.png") });

    /* advance once with the big arrow: hint retires for good */
    await page.click(".dream-stage-nav.next");
    await sleep(700);
    const afterFlip = await page.evaluate(() => ({
      hint: !!document.querySelector(".dream-nav-hint"),
      pos: (document.querySelector(".dream-stage-pos") || {}).textContent || null
    }));
    check("after first advance: hint gone", !afterFlip.hint);
    check("after first advance: counter 2 of 42", afterFlip.pos === "2 of 42", String(afterFlip.pos));
    await page.click(".dream-stage-nav.prev");
    await sleep(700);
    const backAgain = await page.evaluate(() => !!document.querySelector(".dream-nav-hint"));
    check("back on dream 1: hint stays gone", !backAgain);

    /* pick Calendar -> validation; rush Next while it plays ->
       Escape arrival must queue behind the validation */
    await page.click(".board-pick");
    await sleep(600);
    const valUp = await page.evaluate(() => {
      const v = document.querySelector(".b2-validation");
      return v && !v.hidden;
    });
    check("pick: validation overlay shows", valUp);
    const pulseGone = await page.evaluate(() => !document.querySelector(".board-pick").className.includes("board-pick-hint"));
    check("pick: pulse retired", pulseGone);
    await page.click(".board-forward");           /* "Next dream ▶" while validation plays */
    await sleep(1000);
    const onEscape = await page.evaluate(() => (document.getElementById("board-subject-pill") || {}).textContent || "");
    check("advance: Escape is current", /Escape/.test(onEscape), onEscape.trim());
    const escArr = await waitAudio(page, "board-arrive-escape", 90000);
    alog = await log(page);
    const calVal = alog.find((r) => r.src.includes("i10-calendar"));
    check("validation played for Calendar pick", !!calVal);
    check("Escape arrival played", !!escArr);
    check("arrival never stacked on validation", !!(calVal && escArr && calVal.endedAt && escArr.playedAt >= calVal.endedAt - 50),
      calVal && escArr ? `val ended ${calVal.endedAt}, arrival at ${escArr.playedAt}` : "");
    await page.screenshot({ path: path.join(OUT, "guidance-escape.png") });

    /* selector jump to Legacy -> its arrival line */
    await page.click("#board-subject-pill");
    await sleep(500);
    await page.evaluate(() => {
      const rows = [...document.querySelectorAll(".b3-subject-row")];
      const legacy = rows.find((r) => /Legacy/.test(r.textContent));
      if (legacy) legacy.click();
    });
    const legArr = await waitAudio(page, "board-arrive-legacy", 60000);
    alog = await log(page);
    check("selector jump: Legacy arrival played", !!legArr);
    const onLegacy = await page.evaluate(() => (document.getElementById("board-subject-pill") || {}).textContent || "");
    check("selector jump: Legacy is current", /Legacy/.test(onLegacy), onLegacy.trim());
    const legLabel = await page.evaluate(() => (document.querySelector(".dream-nav-label") || {}).textContent || null);
    check("Legacy nav label 'More legacy dreams'", legLabel === "More legacy dreams", String(legLabel));
    await page.screenshot({ path: path.join(OUT, "guidance-legacy.png") });

    /* back to Calendar via the sheet: no intro replay, no arrival */
    const before = (await log(page)).length;
    await page.click("#board-subject-pill");
    await sleep(500);
    await page.evaluate(() => {
      const rows = [...document.querySelectorAll(".b3-subject-row")];
      const cal = rows.find((r) => /Calendar/.test(r.textContent));
      if (cal) cal.click();
    });
    await sleep(4000);
    alog = await log(page);
    const replayed = alog.slice(before).filter((r) => /board-(open|arrive)/.test(r.src));
    check("return to Calendar: no guidance replay", replayed.length === 0, JSON.stringify(replayed.map((r) => r.src)));
    await page.close();

    /* ---------- fallback path: unbanked name ---------- */
    const page2 = await newPage(browser, "Zzqx");
    await openBoard(page2);
    const gen = await waitAudio(page2, "board-open-generic", 30000);
    const howto2 = await waitAudio(page2, "board-open-howto", 60000);
    const alog2 = await log(page2);
    const namedAttempt = alog2.find((r) => r.src.includes("lead_board_open"));
    check("fallback: generic open plays", !!gen, JSON.stringify(alog2.map((r) => r.src)));
    check("fallback: how-to follows generic", !!(gen && howto2 && howto2.playedAt >= (gen.endedAt || gen.playedAt)));
    check("fallback: no named clip attempted", !namedAttempt);
    await page2.screenshot({ path: path.join(OUT, "guidance-fallback.png") });
    await page2.close();
  } finally {
    await browser.close();
  }
  const failed = results.filter((r) => !r.ok);
  console.log(`\nGUIDANCE: ${results.length - failed.length}/${results.length} checks passed`);
  process.exit(failed.length ? 2 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
