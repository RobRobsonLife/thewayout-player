#!/usr/bin/env node
/* Board cold-load drive rig: opens the Dream Board (I-10) on a named
 * link with NO pointerdown anywhere near the stage, measures the
 * first-paint geometry, then dispatches one real stage click and
 * measures again — the A/B that isolates Rob's "click fixes it"
 * first-render defect.
 *
 *   node board-drive/drive-board.js <phase> [w,h ...]
 * Serves via lids-drive/serve.js (port 8932) — start it first.
 * Screenshots + report.json land in board-drive/shots-<phase>/.
 */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");

const PHASE = process.argv[2] || "before";
const PORT = 8932;
const OUT = path.join(__dirname, "shots-" + PHASE);
const DEFAULT_SIZES = [[1512, 750], [390, 844], [390, 660], [360, 640], [1366, 640], [1512, 982], [1366, 768]];
const SIZES = process.argv.slice(3).length
  ? process.argv.slice(3).map((s) => s.split("x").map(Number))
  : DEFAULT_SIZES;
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

async function openBoardAt(browser, w, h) {
  const page = await browser.newPage();
  const mobile = w <= 500;
  await page.emulate({
    viewport: { width: w, height: h, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile },
    userAgent: mobile
      ? "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
      : "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
  });
  await page.evaluateOnNewDocument(() => { try { localStorage.setItem("twayout.completed", "1"); } catch (e) {} });
  await page.goto(`http://127.0.0.1:${PORT}/?name=David&ref=Rob-Robson`, { waitUntil: "load", timeout: 30000 });
  await page.waitForFunction(() => !!window.TWPlayer, { timeout: 15000 });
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
  const up = await page.waitForFunction(() => {
    const cc = TWPlayer.currentCard();
    return cc && cc.interaction && cc.interaction.id === "I-10";
  }, { timeout: 60000 }).then(() => true).catch(() => false);
  if (!up) { await page.close(); throw new Error(`board never opened at ${w}x${h}`); }
  return page;
}

const MEASURE = () => {
  const R = (n) => { if (!n) return null; const r = n.getBoundingClientRect(); return { top: Math.round(r.top), left: Math.round(r.left), bottom: Math.round(r.bottom), right: Math.round(r.right), width: Math.round(r.width), height: Math.round(r.height) }; };
  const q = (s) => document.querySelector(s);
  const stage = q(".stage"), overlay = document.getElementById("overlay");
  const pick = q(".board-pick"), fwd = q(".board-forward");
  const ovR = overlay.getBoundingClientRect(), stR = stage.getBoundingClientRect();
  const inside = (n) => { if (!n) return null; const r = n.getBoundingClientRect();
    return { inOverlay: r.top >= ovR.top - 1 && r.bottom <= ovR.bottom + 1 && r.left >= ovR.left - 1 && r.right <= ovR.right + 1,
             inStage: r.top >= stR.top - 1 && r.bottom <= stR.bottom + 1 && r.left >= stR.left - 1 && r.right <= stR.right + 1 }; };
  let topAtPick = null;
  if (pick) {
    const r = pick.getBoundingClientRect();
    const elAt = document.elementFromPoint(Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2));
    topAtPick = elAt ? (elAt.className && elAt.className.baseVal !== undefined ? elAt.tagName : String(elAt.className || elAt.tagName)) : null;
  }
  const card = q(".card.card-b2") || q(".card");
  return {
    vw: window.innerWidth, vh: window.innerHeight,
    screens: [...document.querySelectorAll(".screen")].filter((x) => !x.hidden).map((x) => x.id),
    overlayHidden: overlay.hidden, bodyClass: document.body.className,
    stage: R(stage), overlay: R(overlay),
    overlayScroll: { scrollH: overlay.scrollHeight, clientH: overlay.clientHeight, scrollTop: overlay.scrollTop },
    wrap: R(q(".card-wrap")),
    card: card ? { rect: R(card), scrollH: card.scrollHeight, clientH: card.clientHeight, scrollTop: card.scrollTop } : null,
    head: R(q(".b2-head")),
    photo: R(q(".dream-stage.b2-stage")),
    capzone: R(q(".b3-capzone")),
    actions: R(q(".b3-actions")),
    pick: R(pick), pickInside: inside(pick), pickDisabled: pick ? pick.disabled : null, pickText: pick ? pick.textContent : null,
    fwd: R(fwd), fwdInside: inside(fwd), fwdText: fwd ? fwd.textContent : null,
    posLabel: (q(".dream-stage-pos") || {}).textContent || null,
    headline: (q(".dream-full-label") || {}).textContent || null,
    fallbackRow: R(q(".card-fallback-row")),
    skipBtn: R(q(".card-skip-btn")), skipHidden: q(".card-skip-btn") ? q(".card-skip-btn").hidden : null,
    navPrev: R(q(".dream-stage-nav.prev")), navNext: R(q(".dream-stage-nav.next")),
    navNextOff: q(".dream-stage-nav.next") ? q(".dream-stage-nav.next").className : null,
    navLabel: q(".dream-nav-label") ? { rect: R(q(".dream-nav-label")), text: q(".dream-nav-label").textContent } : null,
    navHint: q(".dream-nav-hint") ? { rect: R(q(".dream-nav-hint")), text: q(".dream-nav-hint").textContent } : null,
    pickHint: pick ? pick.className : null,
    capText: (q(".dream-full-desc") || {}).textContent || null,
    transport: R(q(".transport") || q("#transport") || q(".controls")),
    topAtPick
  };
};

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const puppeteer = loadPuppeteer();
  const browser = await puppeteer.launch({ executablePath: chromePath(), headless: true, args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required", "--mute-audio"] });
  const report = { phase: PHASE, sizes: {} };
  try {
    for (const [w, h] of SIZES) {
      const key = `${w}x${h}`;
      const page = await openBoardAt(browser, w, h);
      await sleep(400);                       /* first paint, no clicks */
      const cold = await page.evaluate(MEASURE);
      await page.screenshot({ path: path.join(OUT, `board-${key}-cold.png`) });
      await sleep(2500);                      /* does time alone fix it? */
      const settled = await page.evaluate(MEASURE);
      await page.screenshot({ path: path.join(OUT, `board-${key}-settled.png`) });
      /* one real click on the photo (drag surface, away from buttons) */
      const st = cold.photo;
      if (st) await page.mouse.click(Math.round(st.left + st.width / 2), Math.round(st.top + st.height / 2));
      await sleep(600);
      const clicked = await page.evaluate(MEASURE);
      await page.screenshot({ path: path.join(OUT, `board-${key}-clicked.png`) });
      report.sizes[key] = { cold, settled, clicked };
      console.log(`${key}: cold pick ${JSON.stringify(cold.pickInside)} topAtPick=${cold.topAtPick} | settled pick ${JSON.stringify(settled.pickInside)} | clicked pick ${JSON.stringify(clicked.pickInside)} topAtPick=${clicked.topAtPick}`);
      await page.close();
    }
  } finally {
    fs.writeFileSync(path.join(OUT, "report.json"), JSON.stringify(report, null, 1));
    await browser.close();
  }
  console.log("DONE", PHASE);
})().catch((e) => { console.error(e); process.exit(1); });
