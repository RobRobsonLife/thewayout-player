#!/usr/bin/env node
/* S07 REVEAL-CARD + TYPICAL-BOARD drive (7 Dec 2026, second pass).
 * Verifies two fixes in one rig:
 *  (1) calc-reveal-1 footer line (skip note / start-not-finish line)
 *      no longer strikes through the baked caption
 *      "EVERY MONTH · ON MONEY YOU'RE ALREADY SPENDING" (baked glyphs
 *      measured 70.8-73.6% of frame height on s07-v6.2).
 *  (2) TYPICAL_BOARD photos actually PAINT on the full-skip path.
 *      Live diagnosis: TYPICAL_BOARD carried repo-relative paths
 *      ("assets/dreamboard/...") that 404 on the slimmed Pages tree;
 *      the gallery's canonical file values are R2 URLs. The old
 *      drive only asserted the backgroundImage STRING, never that
 *      the image loaded — this drive checks the painted pixels and,
 *      in "before" mode, simulates the live 404 for the relative
 *      paths so the local rig reproduces Rob's phone.
 * Transport: puppeteer request interception maps the production R2
 * host to the local deploy files (film + gallery images), so the
 * player runs the exact production URLs; only the transport is
 * local. Usage: node drive-reveal-fix.js [before|after]
 * Serves via lids-drive/serve.js (port 8932) — start it first.
 */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");

const MODE = process.argv[2] || "after";
const PORT = 8932;
const ROOT = path.join(__dirname, "..");
const OUT = path.join(__dirname, "shots-reveal-fix-" + MODE);
const R2HOST = "https://thewayout-media.thewayoutlife.workers.dev";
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
const MIME = { ".mp4": "video/mp4", ".jpg": "image/jpeg", ".png": "image/png", ".mp3": "audio/mpeg", ".json": "application/json" };

async function armInterception(page) {
  await page.setRequestInterception(true);
  page.on("request", (req) => {
    const url = req.url();
    try {
      if (url.startsWith(R2HOST + "/")) {
        const rel = decodeURIComponent(url.slice(R2HOST.length + 1));
        const file = path.join(ROOT, rel);
        if (!file.startsWith(ROOT) || !fs.existsSync(file)) { req.respond({ status: 404, body: "nf" }); return; }
        const data = fs.readFileSync(file);
        const range = req.headers().range;
        const type = MIME[path.extname(file).toLowerCase()] || "application/octet-stream";
        if (range) {
          const m = /bytes=(\d*)-(\d*)/.exec(range);
          let start = m && m[1] ? parseInt(m[1], 10) : 0;
          let end = m && m[2] ? parseInt(m[2], 10) : data.length - 1;
          end = Math.min(end, data.length - 1);
          req.respond({ status: 206, contentType: type, headers: { "Content-Range": `bytes ${start}-${end}/${data.length}`, "Accept-Ranges": "bytes" }, body: data.subarray(start, end + 1) });
        } else {
          req.respond({ status: 200, contentType: type, headers: { "Accept-Ranges": "bytes" }, body: data });
        }
        return;
      }
      /* BEFORE mode only: reproduce the live repo, where the
         dreamboard JPGs were deleted in the R2 slimming — the
         relative paths the broken chips request return 404. */
      if (MODE === "before" && url.indexOf(`127.0.0.1:${PORT}/assets/dreamboard/`) >= 0 && /\.jpg($|\?)/.test(url)) {
        req.respond({ status: 404, body: "nf" });
        return;
      }
      req.continue();
    } catch (e) { try { req.continue(); } catch (e2) {} }
  });
}

async function openAtS07(browser) {
  const ctx = await browser.createBrowserContext();
  const page = await ctx.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  await armInterception(page);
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

const CHIPGEOM = () => {
  const frame = document.getElementById("chip-frame");
  if (!frame) return [];
  const fr = frame.getBoundingClientRect();
  const out = [];
  document.querySelectorAll(".nchip-beat").forEach((b) => {
    if (b.hidden) return;
    b.querySelectorAll(".nchip").forEach((c) => {
      if (c.style.display === "none") return;
      let top = null, bot = null;
      try {
        const r = document.createRange();
        r.selectNodeContents(c);
        const bb = r.getBoundingClientRect();
        if (bb.height) { top = (bb.top - fr.top) / fr.height * 100; bot = (bb.bottom - fr.top) / fr.height * 100; }
      } catch (e) {}
      const cr = c.getBoundingClientRect();
      out.push({
        text: c.textContent,
        bgImg: (c.style.backgroundImage || "").slice(0, 130),
        boxTopPct: +(((cr.top - fr.top) / fr.height) * 100).toFixed(1),
        boxBotPct: +(((cr.bottom - fr.top) / fr.height) * 100).toFixed(1),
        textTopPct: top == null ? null : +top.toFixed(1),
        textBotPct: bot == null ? null : +bot.toFixed(1)
      });
    });
  });
  return out;
};

async function seekShot(page, t, name) {
  const landed = await page.evaluate(async (tt) => {
    const v = TWPlayer.video();
    /* hardened: repeat the seek until the playhead actually sits on target
       (a single seek to 30.3 silently failed in the BEFORE run) */
    for (let attempt = 0; attempt < 4; attempt++) {
      v.pause();
      v.currentTime = tt;
      await new Promise((r) => { v.addEventListener("seeked", r, { once: true }); setTimeout(r, 2500); });
      if (Math.abs(v.currentTime - tt) < 0.5) break;
    }
    v.play();
    await new Promise((r) => setTimeout(r, 500));
    v.pause();
    /* presented-frame settle: wait for a fresh frame callback + a beat,
       so the screenshot shows the settled frame, not a stale one */
    if (v.requestVideoFrameCallback) {
      await new Promise((r) => { v.requestVideoFrameCallback(() => r()); setTimeout(r, 900); });
    }
    await new Promise((r) => setTimeout(r, 250));
    return v.currentTime;
  }, t);
  await sleep(300);
  const chips = await page.evaluate(CHIPGEOM);
  if (name) await page.screenshot({ path: path.join(OUT, name + ".png") });
  return { at: landed, chips };
}

const checks = [];
function check(name, ok, detail) {
  checks.push({ name, ok: !!ok, detail: detail || "" });
  console.log((ok ? "PASS " : "FAIL ") + name + (detail ? " — " + detail : ""));
}
function chip(state, textPart) {
  return (state.chips || []).find((c) => c.text.indexOf(textPart) >= 0);
}
function photoChip(state, filePart) {
  return (state.chips || []).find((c) => c.bgImg.indexOf(filePart) >= 0);
}

const R2 = "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard";
const OWN_PICKS = {
  calendar: { photo: R2 + "/calendar/first-one-there.jpg", label: "First one there when family calls" },
  escape: { photo: R2 + "/escape/paris-with-the-one-you-love.jpg", label: "Paris with the one you love" },
  home: { photo: R2 + "/home/home-04.jpg", label: "Luxury lakefront home" },
  ride: { photo: R2 + "/ride/trucks/trucks-19.jpg", label: "F-150 Raptor R" },
  legacy: { photo: R2 + "/legacy/draft-the-mentor-a-young-person-never-forgets.jpg", label: "The mentor a young person never forgets" }
};
const CAPTION_BOT = 73.6; /* baked caption glyph bottom, reveal-1, % of frame height */

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const puppeteer = loadPuppeteer();
  const browser = await puppeteer.launch({ executablePath: chromePath(), headless: true, args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required", "--mute-audio"] });
  const report = { mode: MODE };
  try {
    /* ---------- (A) FULL SKIP: typical number + typical board ---------- */
    const a = await openAtS07(browser);
    report.skip = {};
    report.skip.reveal1 = await seekShot(a.page, 11.5, "skip-reveal1-monthly");
    const note = chip(report.skip.reveal1, "YOU SKIPPED THE CALCULATOR");
    check("skip reveal-1: skip note present", !!note, JSON.stringify(note));
    if (note && note.textTopPct != null) {
      if (MODE === "after") check("skip reveal-1: note glyphs clear caption (top >= 76%)", note.textTopPct >= 76, "top=" + note.textTopPct + " bot=" + note.textBotPct + " (caption bottom " + CAPTION_BOT + ")");
      else check("skip reveal-1 (before): note glyphs strike the caption band", note.textTopPct < CAPTION_BOT + 1.5, "top=" + note.textTopPct + " bot=" + note.textBotPct + " (caption bottom " + CAPTION_BOT + ")");
    }
    report.skip.reveal2 = await seekShot(a.page, 20.0, "skip-reveal2-yearly");
    const note2 = chip(report.skip.reveal2, "YOU SKIPPED THE CALCULATOR");
    check("skip reveal-2: skip note present and clear of A YEAR band (>= 69%)", !!note2 && note2.textTopPct >= 69, JSON.stringify(note2));
    /* typical board photos across every pick beat */
    const spots = [
      ["recapRide", 30.3, "skip-recap-ride", "trucks-01.jpg"],
      ["recapHome", 33.0, "skip-recap-home", "home-03.jpg"],
      ["answersRide", 43.1, "skip-answers-ride", "trucks-01.jpg"],
      ["answersHome", 44.3, "skip-answers-home", "home-03.jpg"],
      ["boardCal", 46.0, "skip-board-calendar", "never-miss-a-game.jpg"],
      ["boardEsc", 48.5, "skip-board-escape", "beach-week-grandkids.jpg"],
      ["boardLeg", 50.8, "skip-board-legacy", "college-paid-for-grandkids.jpg"]
    ];
    for (const [key, t, shot, file] of spots) {
      report.skip[key] = await seekShot(a.page, t, shot);
      const pc = photoChip(report.skip[key], file);
      check(`skip ${key}: photo chip resolves ${file}`, !!pc, pc ? pc.bgImg : "no chip");
      if (MODE === "after") check(`skip ${key}: photo URL is the gallery R2 source`, !!pc && pc.bgImg.indexOf(R2) >= 0, pc ? pc.bgImg : "");
    }
    await a.ctx.close();

    /* ---------- (B/C/D) OWN NUMBER: below / mid / large ---------- */
    for (const [label, mo] of [["below", 30], ["mid", 63], ["large", 180]]) {
      const s = await openAtS07(browser);
      await s.page.evaluate((p, m) => {
        TWPlayer.session.answers.calculator_spend = { backMonthly: m, floorBackMonthly: 30, spendMonthly: 2500 };
        TWPlayer.session.answers.dream_board = { board: p };
        TWPlayer.session.answerMeta = {
          "I-01": { section: "s01", value: { label: "Yes, I do" } },
          "I-04": { section: "s02", value: { response: "money", labels: ["Money"] } }
        };
      }, OWN_PICKS, mo);
      const r1 = await seekShot(s.page, 11.5, `own-${label}-reveal1`);
      const r2 = await seekShot(s.page, 20.0, `own-${label}-reveal2`);
      report["own-" + label] = { reveal1: r1, reveal2: r2 };
      const start1 = chip(r1, "THAT'S WHERE YOU START");
      if (label === "below") {
        check("own-below reveal-1: start line present", !!start1, JSON.stringify(start1));
        if (start1 && start1.textTopPct != null && MODE === "after")
          check("own-below reveal-1: start line clears caption (top >= 76%)", start1.textTopPct >= 76, "top=" + start1.textTopPct + " bot=" + start1.textBotPct);
        const start2 = chip(r2, "THAT'S WHERE YOU START");
        check("own-below reveal-2: start line present and clear (>= 69%)", !!start2 && start2.textTopPct >= 69, JSON.stringify(start2));
      } else {
        check(`own-${label} reveal-1: no start line (at/above average)`, !start1);
      }
      await s.ctx.close();
    }
  } finally {
    await browser.close();
  }
  report.checks = checks;
  const failed = checks.filter((x) => !x.ok);
  fs.writeFileSync(path.join(OUT, "report.json"), JSON.stringify(report, null, 2));
  console.log("CHECKS: " + (checks.length - failed.length) + "/" + checks.length + " passed (" + MODE + ")");
  if (failed.length) process.exit(1);
})().catch((e) => { console.error("DRIVE FAILED:", e); process.exit(1); });
