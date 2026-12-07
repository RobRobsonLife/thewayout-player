#!/usr/bin/env node
/* S07 TYPICAL BOARD drive (7 Dec 2026): Rob's skip-path fix.
 * (1) FULL SKIP (no answers at all): the close must show the typical
 *     board — F-150 + lake house on the recap/answers beats, typical
 *     calendar/escape/legacy on the board-focus beats, the skip note
 *     visible under each focus beat; belief/lid beats stay dark (the
 *     film's statement cards stand); calc beats carry TYPICAL MEMBER.
 * (2) NORMAL path (own picks + answers + calc result): everything
 *     resolves from the viewer's own material, note chip hidden.
 * (3) SKIPPED-CALC-ONLY (own picks, no calculator result): calc beats
 *     keep the typical treatment, board beats stay the viewer's own.
 * Serves via lids-drive/serve.js (port 8932) — start it first.
 * Screenshots + report.json land in board-drive/shots-typicalboard/.
 */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");

const PORT = 8932;
const OUT = path.join(__dirname, "shots-typicalboard");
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

const CHIPSTATE = () => {
  const layer = document.getElementById("chip-layer");
  const beats = [...document.querySelectorAll(".nchip-beat")];
  const vis = beats.filter((b) => !b.hidden);
  return {
    layerHidden: layer ? layer.hidden : null,
    beats: vis.map((b) => [...b.querySelectorAll(".nchip")].map((c) => ({
      text: c.textContent,
      display: c.style.display || "",
      bg: (c.style.backgroundImage || "")
    })))
  };
};

async function openAtS07(browser) {
  const ctx = await browser.createBrowserContext();
  const page = await ctx.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  await page.evaluateOnNewDocument(() => { try { localStorage.setItem("twayout.completed", "1"); } catch (e) {} });
  await page.goto(`http://127.0.0.1:${PORT}/?name=Manase&ref=Rob-Robson`, { waitUntil: "load", timeout: 30000 });
  await page.waitForFunction(() => !!window.TWPlayer, { timeout: 15000 });
  await page.evaluate(() => TWPlayer.start());
  await page.waitForFunction(() => { const sp = document.getElementById("screen-player"); return sp && !sp.hidden; }, { timeout: 45000 });
  await sleep(800);
  await page.evaluate(() => {
    TWPlayer.session.furthestSection = 6;
    document.getElementById("sections-toggle").click();
  });
  await sleep(300);
  await page.evaluate(() => { document.getElementById("sections-menu").children[6].click(); });
  await page.waitForFunction(() => TWPlayer.session.sectionIndex === 6, { timeout: 20000 });
  await page.waitForFunction(() => { const v = TWPlayer.video(); return v && v.duration > 0; }, { timeout: 20000 });
  return { ctx, page };
}

async function seekShot(page, t, name) {
  const landed = await page.evaluate(async (tt) => {
    const v = TWPlayer.video();
    v.pause();
    v.currentTime = tt;
    await new Promise((r) => { v.addEventListener("seeked", r, { once: true }); setTimeout(r, 2500); });
    v.play();
    await new Promise((r) => setTimeout(r, 450));
    v.pause();
    return v.currentTime;
  }, t);
  await sleep(250);
  const chips = await page.evaluate(CHIPSTATE);
  chips.atTime = landed;
  if (name) await page.screenshot({ path: path.join(OUT, name + ".png") });
  return chips;
}

const checks = [];
function check(name, ok, detail) {
  checks.push({ name, ok: !!ok, detail: detail || "" });
  console.log((ok ? "PASS " : "FAIL ") + name + (detail ? " — " + detail : ""));
}
function flat(state) {
  const out = [];
  (state.beats || []).forEach((b) => b.forEach((c) => out.push(c)));
  return out;
}
function hasPhoto(state, filePart) {
  return flat(state).some((c) => c.bg.indexOf(filePart) >= 0);
}
function hasText(state, text) {
  return flat(state).some((c) => c.text === text && c.display !== "none");
}
function noteState(state) {
  const n = flat(state).find((c) => c.text.indexOf("You skipped the Dream Board") === 0);
  return n ? (n.display === "none" ? "hidden" : "visible") : "absent";
}

const OWN_PICKS = {
  calendar: { photo: "assets/dreamboard/calendar/first-one-there.jpg", label: "First one there when family calls" },
  escape: { photo: "assets/dreamboard/escape/paris-with-the-one-you-love.jpg", label: "Paris with the one you love" },
  home: { photo: "assets/dreamboard/home/home-04.jpg", label: "Luxury lakefront home" },
  ride: { photo: "assets/dreamboard/ride/trucks/trucks-19.jpg", label: "F-150 Raptor R" },
  legacy: { photo: "assets/dreamboard/legacy/draft-the-mentor-a-young-person-never-forgets.jpg", label: "The mentor a young person never forgets" }
};
const NOTE_TEXT = "You skipped the Dream Board \u2014 so we picked some dreams for you.";

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const puppeteer = loadPuppeteer();
  const browser = await puppeteer.launch({ executablePath: chromePath(), headless: true, args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required", "--mute-audio"] });
  const report = {};
  try {
    /* ---------- (1) FULL SKIP: no answers at all ---------- */
    const a = await openAtS07(browser);
    report.skip = {};
    report.skip.recapRide = await seekShot(a.page, 30.3, "skip-recap-ride-30s");
    check("skip: recap ride shows typical F-150 photo", hasPhoto(report.skip.recapRide, "trucks-01.jpg"));
    check("skip: recap ride caption is THE F-150 KING RANCH (no YOU PICKED)", hasText(report.skip.recapRide, "THE F-150 KING RANCH") && !hasText(report.skip.recapRide, "THE F-150 KING RANCH YOU PICKED"));
    report.skip.recapHome = await seekShot(a.page, 33.0, "skip-recap-home-33s");
    check("skip: recap home shows typical lake house photo", hasPhoto(report.skip.recapHome, "home-03.jpg"));
    check("skip: recap home caption THE LAKE HOUSE AT SUNSET", hasText(report.skip.recapHome, "THE LAKE HOUSE AT SUNSET"));
    report.skip.recapHome2b = await seekShot(a.page, 36.4, null);
    check("skip: recap home 2b shows lake house photo", hasPhoto(report.skip.recapHome2b, "home-03.jpg"));
    report.skip.belief = await seekShot(a.page, 39.5, "skip-belief-39s");
    check("skip: belief beat dark (film statement card stands)", report.skip.belief.beats.length === 0, JSON.stringify(report.skip.belief.beats));
    report.skip.lid = await seekShot(a.page, 40.7, "skip-lid-40s");
    check("skip: lid beat dark (film statement card stands)", report.skip.lid.beats.length === 0, JSON.stringify(report.skip.lid.beats));
    report.skip.calc = await seekShot(a.page, 41.9, "skip-calc-41s");
    check("skip: calc beat TYPICAL MEMBER + $52.80 (unchanged)", hasText(report.skip.calc, "TYPICAL MEMBER") && hasText(report.skip.calc, "$52.80"));
    report.skip.answersRide = await seekShot(a.page, 43.1, "skip-answers-ride-43s");
    check("skip: answers ride shows typical F-150", hasPhoto(report.skip.answersRide, "trucks-01.jpg") && hasText(report.skip.answersRide, "THE F-150 KING RANCH"));
    report.skip.answersHome = await seekShot(a.page, 44.3, "skip-answers-home-44s");
    check("skip: answers home shows typical lake house", hasPhoto(report.skip.answersHome, "home-03.jpg"));
    report.skip.boardCal = await seekShot(a.page, 46.0, "skip-board-calendar-46s");
    check("skip: board calendar shows typical pick", hasPhoto(report.skip.boardCal, "never-miss-a-game.jpg"));
    check("skip: board calendar note visible with exact wording", noteState(report.skip.boardCal) === "visible" && hasText(report.skip.boardCal, NOTE_TEXT), noteState(report.skip.boardCal));
    report.skip.boardEsc = await seekShot(a.page, 48.5, "skip-board-escape-48s");
    check("skip: board escape shows typical pick", hasPhoto(report.skip.boardEsc, "beach-week-grandkids.jpg"));
    check("skip: board escape note visible", noteState(report.skip.boardEsc) === "visible");
    report.skip.boardLeg = await seekShot(a.page, 50.8, "skip-board-legacy-50s");
    check("skip: board legacy shows typical pick", hasPhoto(report.skip.boardLeg, "college-paid-for-grandkids.jpg"));
    check("skip: board legacy note visible", noteState(report.skip.boardLeg) === "visible");
    /* flash window: sample several instants; ride/home steps must appear with typical photos */
    let flashPhotos = [];
    for (const t of [79.6, 80.2, 80.8, 81.4, 82.0]) {
      const st = await seekShot(a.page, t, null);
      flat(st).forEach((c) => { if (c.bg) flashPhotos.push(c.bg); });
    }
    check("skip: flash ride/home steps resolve to typical photos", flashPhotos.some((b) => b.indexOf("trucks-01.jpg") >= 0) && flashPhotos.some((b) => b.indexOf("home-03.jpg") >= 0), flashPhotos.join(" | ").slice(0, 200));
    await a.ctx.close();

    /* ---------- (2) NORMAL: own picks + answers + calc result ---------- */
    const b = await openAtS07(browser);
    await b.page.evaluate((p) => {
      TWPlayer.session.answers.calculator_spend = { backMonthly: 180, floorBackMonthly: 63, spendMonthly: 2500 };
      TWPlayer.session.answers.dream_board = { board: p };
      TWPlayer.session.answerMeta = {
        "I-01": { section: "s01", value: { label: "Yes, I do" } },
        "I-04": { section: "s02", value: { response: "money", labels: ["Money"] } }
      };
    }, OWN_PICKS);
    report.own = {};
    report.own.recapRide = await seekShot(b.page, 30.3, "own-recap-ride-30s");
    check("own: recap ride shows OWN Raptor photo", hasPhoto(report.own.recapRide, "trucks-19.jpg"));
    check("own: recap ride caption keeps YOU PICKED format", hasText(report.own.recapRide, "THE F-150 RAPTOR R YOU PICKED"));
    report.own.belief = await seekShot(b.page, 39.5, null);
    check("own: belief chip shows stored answer", hasText(report.own.belief, "Yes, I do"), JSON.stringify(flat(report.own.belief)));
    report.own.lid = await seekShot(b.page, 40.7, null);
    check("own: lid chip shows stored label", hasText(report.own.lid, "Money"), JSON.stringify(flat(report.own.lid)));
    report.own.boardCal = await seekShot(b.page, 46.0, "own-board-calendar-46s");
    check("own: board calendar shows OWN pick", hasPhoto(report.own.boardCal, "first-one-there.jpg"));
    check("own: note chip hidden on own path", noteState(report.own.boardCal) === "hidden", noteState(report.own.boardCal));
    report.own.boardEsc = await seekShot(b.page, 48.5, null);
    check("own: board escape shows OWN pick + note hidden", hasPhoto(report.own.boardEsc, "paris-with-the-one-you-love.jpg") && noteState(report.own.boardEsc) === "hidden");
    report.own.boardLeg = await seekShot(b.page, 50.8, null);
    check("own: board legacy shows OWN pick + note hidden", hasPhoto(report.own.boardLeg, "draft-the-mentor") && noteState(report.own.boardLeg) === "hidden");
    await b.ctx.close();

    /* ---------- (3) SKIPPED CALC ONLY: own picks, no calc result ---------- */
    const c = await openAtS07(browser);
    await c.page.evaluate((p) => {
      TWPlayer.session.answers.dream_board = { board: p };
      TWPlayer.session.answerMeta = {
        "I-01": { section: "s01", value: { label: "Yes, I do" } },
        "I-04": { section: "s02", value: { response: "money", labels: ["Money"] } }
      };
    }, OWN_PICKS);
    report.skipCalc = {};
    report.skipCalc.calc = await seekShot(c.page, 41.9, "skipcalc-calc-41s");
    check("skipcalc: calc beat TYPICAL MEMBER + $52.80 (unchanged)", hasText(report.skipCalc.calc, "TYPICAL MEMBER") && hasText(report.skipCalc.calc, "$52.80"));
    report.skipCalc.boardCal = await seekShot(c.page, 46.0, "skipcalc-board-calendar-46s");
    check("skipcalc: board shows OWN pick, note hidden", hasPhoto(report.skipCalc.boardCal, "first-one-there.jpg") && noteState(report.skipCalc.boardCal) === "hidden");
    report.skipCalc.answersRide = await seekShot(c.page, 43.1, null);
    check("skipcalc: answers ride shows OWN pick", hasPhoto(report.skipCalc.answersRide, "trucks-19.jpg"));
    await c.ctx.close();
  } finally {
    await browser.close();
  }
  report.checks = checks;
  const failed = checks.filter((x) => !x.ok);
  fs.writeFileSync(path.join(OUT, "report.json"), JSON.stringify(report, null, 2));
  console.log("CHECKS: " + (checks.length - failed.length) + "/" + checks.length + " passed");
  if (failed.length) process.exit(1);
})().catch((e) => { console.error("DRIVE FAILED:", e); process.exit(1); });
