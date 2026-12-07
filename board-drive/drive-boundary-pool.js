#!/usr/bin/env node
/* B66 boundary-pool drive (Rob, 6 Dec 2026): in a real browser,
 * walk sections 5 -> 6 -> 5 -> 6 and prove the already-played section
 * replays INSTANTLY on return — its retained element is re-promoted
 * with no load() and no src change — and that the section header
 * flips only when the new section's picture actually starts playing.
 *
 *   node board-drive/drive-boundary-pool.js <baseUrl> <outDir>
 * baseUrl defaults to the local rig (http://127.0.0.1:8933, range
 * server from lids-drive/serve.js with PORT=8933).
 *
 * Instrumentation (injected before page scripts): every media load()
 * is logged with the element's current src and a timestamp; the
 * section label is MutationObserver-stamped; 'playing' events are
 * stamped per section. The drive compares those clocks.
 */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");

const BASE = process.argv[2] || "http://127.0.0.1:8933";
const OUT = process.argv[3] || path.join(__dirname, "shots-boundary-pool");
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

const INSTRUMENT = () => {
  window.__b66 = { loads: [], labelAt: [], playingAt: [] };
  const origLoad = HTMLMediaElement.prototype.load;
  HTMLMediaElement.prototype.load = function () {
    /* the src ATTRIBUTE (set just before load() on the cold path) —
       currentSrc lags until resource selection catches up */
    try { window.__b66.loads.push({ t: performance.now(), src: this.getAttribute("src") || this.src || "" }); } catch (e) {}
    return origLoad.call(this);
  };
  const stamp = () => {
    const lbl = document.getElementById("section-label");
    if (!lbl) return;
    const mo = new MutationObserver(() => {
      window.__b66.labelAt.push({ t: performance.now(), text: lbl.textContent });
    });
    mo.observe(lbl, { childList: true, characterData: true, subtree: true });
    window.__b66.labelAt.push({ t: performance.now(), text: lbl.textContent });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", stamp);
  else stamp();
  document.addEventListener("playing", (ev) => {
    const v = ev.target;
    if (v && v.tagName === "VIDEO" && window.TWPlayer && TWPlayer.video() === v) {
      window.__b66.playingAt.push({ t: performance.now(), section: TWPlayer.session.sectionIndex, ct: v.currentTime });
    }
  }, true);
  /* first frame of the ACTIVE element (the cold path's picture
     arrival — loadeddata precedes 'playing' by a few ms there) */
  document.addEventListener("loadeddata", (ev) => {
    const v = ev.target;
    if (v && v.tagName === "VIDEO" && window.TWPlayer && TWPlayer.video() === v) {
      window.__b66.playingAt.push({ t: performance.now(), section: TWPlayer.session.sectionIndex, ct: v.currentTime, frame: true });
    }
  }, true);
};

async function jumpTo(page, idx) {
  await page.evaluate((i) => {
    TWPlayer.session.furthestSection = Math.max(TWPlayer.session.furthestSection, i);
    document.getElementById("sections-toggle").click();
    document.getElementById("sections-menu").children[i].click();
  }, idx);
  await page.waitForFunction((i) => TWPlayer.session.sectionIndex === i, { timeout: 30000 }, idx);
  await page.waitForFunction(() => { const v = TWPlayer.video(); return v && !v.paused && v.readyState >= 2; }, { timeout: 30000 });
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const puppeteer = loadPuppeteer();
  const launchArgs = ["--no-sandbox", "--autoplay-policy=no-user-gesture-required", "--mute-audio"];
  /* the VM egresses through a proxy; hand Chrome its host only (never
     any credential embedded in the env value) — live-URL runs only */
  try {
    const p = process.env.https_proxy || process.env.HTTPS_PROXY || "";
    if (p) { const u = new URL(p); launchArgs.push(`--proxy-server=${u.protocol}//${u.host}`); }
  } catch (e) { /* local runs need no proxy */ }
  const browser = await puppeteer.launch({ executablePath: chromePath(), headless: true, args: launchArgs });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });
    await page.evaluateOnNewDocument(() => { try { localStorage.setItem("twayout.completed", "1"); } catch (e) {} });
    await page.evaluateOnNewDocument(INSTRUMENT);
    await page.goto(`${BASE}/?name=David&ref=Rob-Robson`, { waitUntil: "load", timeout: 60000 });
    await page.waitForFunction(() => !!window.TWPlayer, { timeout: 20000 });
    await page.evaluate(() => TWPlayer.start());
    await page.waitForFunction(() => { const v = TWPlayer.video(); return v && !v.paused; }, { timeout: 30000 });
    await sleep(500);

    const state = () => page.evaluate(() => ({
      idx: TWPlayer.session.sectionIndex,
      bs: TWPlayer.bufferState(),
      loads: window.__b66.loads.slice(),
      label: document.getElementById("section-label").textContent
    }));

    /* ---- go to section 5 (index 4), let it play and let s06 prime ---- */
    await jumpTo(page, 4);
    let st = await state();
    check("arrived at Section 5", st.idx === 4, st.label);
    check("pool of 3 elements in the real browser", st.bs.poolSize === 3, "poolSize=" + st.bs.poolSize);
    /* wait for the s06 standby to be head-ready (real buffering) */
    await page.waitForFunction(() => TWPlayer.bufferState().standbyId === "s06" && TWPlayer.bufferState().standbyReady, { timeout: 60000 });
    check("s06 standby head-ready while s05 plays", true);

    /* ---- 5 -> 6 : promotion, no load on the incoming element ---- */
    let before = await state();
    const loadsBefore56 = before.loads.length;
    await jumpTo(page, 5);
    st = await state();
    const newLoads56 = st.loads.slice(loadsBefore56).filter((l) => /s06/.test(l.src));
    check("5->6: active section is 6", st.idx === 5, st.label);
    check("5->6: NO load() of s06 on the boundary (promoted standby)", newLoads56.length === 0,
      newLoads56.length ? JSON.stringify(newLoads56) : "loads during hop: " + (st.loads.length - loadsBefore56) + " (standby priming of s07 only)");
    check("5->6: header names Section 6 after arrival", /Section 6 of 7/.test(st.label), st.label);
    check("5->6: s05 retained as prev", st.bs.prevId === "s05" && st.bs.prevReady === true, JSON.stringify(st.bs));
    await page.screenshot({ path: path.join(OUT, "at-s06.png") });

    /* ---- 6 -> 5 : THE FIX — retained s05 replays with no load at all ---- */
    before = await state();
    const loadsBefore65 = before.loads.length;
    const t0 = Date.now();
    await jumpTo(page, 4);
    const hopMs = Date.now() - t0;
    st = await state();
    const newLoads65 = st.loads.slice(loadsBefore65).filter((l) => /s05/.test(l.src));
    check("6->5: active section is 5 again", st.idx === 4, st.label);
    check("6->5: NO load() of s05 — the retained element replayed instantly", newLoads65.length === 0,
      newLoads65.length ? JSON.stringify(newLoads65) : "hop wall time " + hopMs + "ms incl. menu clicks");
    check("6->5: s06 retained as the next standby", st.bs.standbyId === "s06", JSON.stringify(st.bs));
    await page.screenshot({ path: path.join(OUT, "back-at-s05.png") });

    /* ---- 5 -> 6 again : retained s06 re-promotes, still no load ---- */
    before = await state();
    const loadsBefore56b = before.loads.length;
    await jumpTo(page, 5);
    st = await state();
    const newLoads56b = st.loads.slice(loadsBefore56b).filter((l) => /s06/.test(l.src));
    check("5->6 again: active section is 6", st.idx === 5, st.label);
    check("5->6 again: NO load() of s06 — retained standby re-promoted", newLoads56b.length === 0,
      newLoads56b.length ? JSON.stringify(newLoads56b) : "loads during hop: " + (st.loads.length - loadsBefore56b));
    check("5->6 again: pool restored (prev s05, next s07)", st.bs.prevId === "s05" && st.bs.standbyId === "s07", JSON.stringify(st.bs));
    await page.screenshot({ path: path.join(OUT, "at-s06-again.png") });

    /* ---- header timing: every label flip lands at/after the matching 'playing' ---- */
    const clocks = await page.evaluate(() => ({ labelAt: window.__b66.labelAt, playingAt: window.__b66.playingAt }));
    /* dedupe to actual flips (the observer's first stamp is the
       page's static default text, not a flip) */
    const flips = [];
    for (const lp of clocks.labelAt) {
      if (!flips.length || flips[flips.length - 1].text !== lp.text) flips.push(lp);
    }
    let headerOk = true, headerDetail = "";
    for (const lp of flips.slice(1)) {
      const m = /Section (\d+) of/.exec(lp.text || "");
      if (!m) continue;
      const n = Number(m[1]) - 1;
      const play = clocks.playingAt.filter((p) => p.section === n && p.t <= lp.t + 50).pop();
      if (!play) { headerOk = false; headerDetail = "no playing stamp for section " + (n + 1) + " before its label flip at " + Math.round(lp.t) + "ms"; break; }
      if (lp.t < play.t - 50) { headerOk = false; headerDetail = "label for section " + (n + 1) + " flipped " + Math.round(play.t - lp.t) + "ms BEFORE its playing stamp"; break; }
    }
    check("header never flips ahead of the picture", headerOk,
      headerDetail || flips.length + " label flips, each at/after its section's playing stamp; playing stamps: " +
      clocks.playingAt.map((p) => "s" + (p.section + 1) + "@" + Math.round(p.t)).join(" "));

    const failed = results.filter((r) => !r.ok).length;
    console.log(failed ? ("\n" + failed + " DRIVE FAILURE(S)") : "\nALL B66 BOUNDARY DRIVE CHECKS PASSED");
    process.exitCode = failed ? 1 : 0;
  } finally {
    await browser.close();
  }
})().catch((e) => { console.error("ERROR", e); process.exit(2); });
