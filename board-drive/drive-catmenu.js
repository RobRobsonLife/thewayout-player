#!/usr/bin/env node
/* B67 — Dream Board category dropdown drive.
 * Rob (6 Dec 2026): the Ride subcategory chip strip would not
 * scroll on his Mac, stranding the later types (Boats &
 * Aviation), and the pills were not obvious as a control. The
 * strip is now ONE dropdown ("Type: Classic Cars ▾") listing
 * every type in the data.
 *
 *   node board-drive/drive-catmenu.js
 * Serves via lids-drive/serve.js (port 8932) — start it first:
 *   PORT=8932 node lids-drive/serve.js
 * Screenshots + report.json land in board-drive/shots-catmenu/.
 */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");

const PORT = 8932;
const ROOT = path.join(__dirname, "..");
const OUT = path.join(__dirname, "shots-catmenu");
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

/* Expected board data, straight from the served manifest. */
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "manifest.json"), "utf8"));
let i10 = null;
for (const s of manifest.sections || []) for (const it of s.interactions || []) if (it.id === "I-10") i10 = it;
if (!i10) throw new Error("I-10 not found in manifest");
const ride = i10.categories.find((c) => c.id === "ride");
const SUBS = ride.subcategories.map((s) => ({
  id: s.id, title: s.title, count: (s.gallery || []).length,
  firstLabel: (s.gallery || [])[0] && (s.gallery || [])[0].label
}));

const results = [];
function check(name, ok, extra) {
  results.push({ name, ok: !!ok, extra: extra || "" });
  console.log((ok ? "PASS" : "FAIL") + "  " + name + (extra ? "  — " + extra : ""));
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
    return cc && cc.interaction && cc.interaction.id === "I-10" && document.querySelector(".board-pick");
  }, { timeout: 60000 }).then(() => true).catch(() => false);
  if (!up) { await page.close(); throw new Error(`board never opened at ${w}x${h}`); }
  await sleep(600);
  return page;
}

async function gotoSubject(page, name) {
  await page.click("#board-subject-pill");
  await page.waitForFunction(() => {
    const sh = document.querySelector(".b3-subject-sheet");
    return sh && !sh.hidden;
  }, { timeout: 8000 });
  const clicked = await page.evaluate((n) => {
    const rows = [...document.querySelectorAll(".b3-subject-row")];
    const row = rows.find((r) => (r.textContent || "").includes(n));
    if (row) { row.click(); return true; }
    return false;
  }, name);
  if (!clicked) throw new Error("subject row not found: " + name);
  await sleep(700);
}

const menuState = () => ({
  chips: document.querySelectorAll(".b2-chips").length,
  btn: (() => { const b = document.querySelector(".b2-catmenu-btn"); if (!b) return null;
    const r = b.getBoundingClientRect();
    return { text: b.textContent.trim(), expanded: b.getAttribute("aria-expanded"),
             rect: { top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right), height: Math.round(r.height) } }; })(),
  panelHidden: (() => { const p = document.querySelector(".b2-catmenu-panel"); return p ? p.hidden : null; })(),
  rows: [...document.querySelectorAll(".b2-catmenu-row")].map((r) => ({
    sub: r.dataset.sub, name: (r.querySelector(".b2-catmenu-name") || {}).textContent || "",
    count: (r.querySelector(".b2-catmenu-count") || {}).textContent || "",
    current: r.classList.contains("current")
  })),
  panel: (() => { const p = document.querySelector(".b2-catmenu-panel"); if (!p) return null;
    const r = p.getBoundingClientRect();
    return { top: Math.round(r.top), bottom: Math.round(r.bottom), height: Math.round(r.height) }; })(),
  actions: (() => { const a = document.querySelector(".b3-actions"); if (!a) return null;
    const r = a.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom) }; })(),
  headline: (document.querySelector(".dream-full-label") || {}).textContent || null,
  pos: (document.querySelector(".dream-stage-pos") || {}).textContent || null,
  current: (document.querySelector(".b2-catmenu-current") || {}).textContent || null
});

async function runSize(browser, w, h) {
  const tag = `${w}x${h}`;
  console.log(`\n===== ${tag} =====`);
  const page = await openBoardAt(browser, w, h);
  try {
    await gotoSubject(page, "The Ride");

    let st = await page.evaluate(menuState);
    check(`${tag}: chip strip gone`, st.chips === 0, `chips=${st.chips}`);
    check(`${tag}: dropdown button present`, !!st.btn, st.btn ? st.btn.text : "");
    check(`${tag}: button is a big target (>=46px)`, !!st.btn && st.btn.rect.height >= 46, st.btn ? `h=${st.btn.rect.height}` : "");
    check(`${tag}: button shows Type: + first category`, !!st.btn && st.btn.text.includes("Type:") && st.current === SUBS[0].title,
      st.btn ? st.btn.text : "");
    check(`${tag}: panel starts closed`, st.panelHidden === true);

    /* open the menu */
    await page.click(".b2-catmenu-btn");
    await sleep(400);
    st = await page.evaluate(menuState);
    check(`${tag}: panel opens`, st.panelHidden === false && st.btn.expanded === "true");
    check(`${tag}: panel lists every category in the data`, st.rows.length === SUBS.length,
      `rows=${st.rows.length} expected=${SUBS.length}`);
    check(`${tag}: row order + counts match the data`,
      JSON.stringify(st.rows.map((r) => [r.sub, r.name, Number(r.count)])) ===
      JSON.stringify(SUBS.map((s) => [s.id, s.title, s.count])),
      st.rows.map((r) => r.name).join(" · "));
    check(`${tag}: current row marked`, st.rows.filter((r) => r.current).length === 1 && st.rows[0].current);
    check(`${tag}: panel never reaches the Choose/Skip row`,
      !!st.panel && !!st.actions && st.panel.bottom <= st.actions.top + 1,
      st.panel && st.actions ? `panel.bottom=${st.panel.bottom} actions.top=${st.actions.top}` : "");
    await page.screenshot({ path: path.join(OUT, `catmenu-${tag}-open.png`) });

    /* select: middle-ish (Classic Cars, idx 3), first, middle (Motorcycles idx 5), last (Boats & Aviation) */
    for (const idx of [3, 0, 5, SUBS.length - 1]) {
      const want = SUBS[idx];
      if (!(await page.evaluate(() => { const p = document.querySelector(".b2-catmenu-panel"); return p && !p.hidden; }))) {
        await page.click(".b2-catmenu-btn");
        await sleep(300);
      }
      await page.evaluate((sub) => {
        const row = document.querySelector(`.b2-catmenu-row[data-sub="${sub}"]`);
        if (row) row.scrollIntoView({ block: "nearest" });
      }, want.id);
      await sleep(150);
      await page.click(`.b2-catmenu-row[data-sub="${want.id}"]`);
      await sleep(700);
      st = await page.evaluate(menuState);
      check(`${tag}: select "${want.title}" closes the panel`, st.panelHidden === true);
      check(`${tag}: select "${want.title}" — button shows it`, st.current === want.title, `current=${st.current}`);
      check(`${tag}: select "${want.title}" — gallery lands on its first dream`,
        st.headline === want.firstLabel && st.pos === `1 of ${want.count}`,
        `headline=${st.headline} pos=${st.pos}`);
      if (idx === SUBS.length - 1) await page.screenshot({ path: path.join(OUT, `catmenu-${tag}-boats.png`) });
    }

    /* backdrop tap closes */
    await page.click(".b2-catmenu-btn");
    await sleep(300);
    const stagePt = await page.evaluate(() => {
      const s = document.querySelector(".dream-stage").getBoundingClientRect();
      return { x: Math.round(s.left + s.width / 2), y: Math.round(s.top + s.height / 2) };
    });
    await page.mouse.click(stagePt.x, stagePt.y);
    await sleep(300);
    st = await page.evaluate(menuState);
    check(`${tag}: tap elsewhere (backdrop) closes`, st.panelHidden === true);

    /* toggle closes */
    await page.click(".b2-catmenu-btn");
    await sleep(250);
    await page.click(".b2-catmenu-btn");
    await sleep(250);
    st = await page.evaluate(menuState);
    check(`${tag}: button toggles closed`, st.panelHidden === true && st.btn.expanded === "false");

    /* Escape closes */
    await page.click(".b2-catmenu-btn");
    await sleep(250);
    await page.keyboard.press("Escape");
    await sleep(250);
    st = await page.evaluate(menuState);
    check(`${tag}: Escape closes`, st.panelHidden === true);

    /* Home Base: no categories in the data -> no dropdown, no chips */
    await gotoSubject(page, "Home Base");
    st = await page.evaluate(menuState);
    check(`${tag}: Home Base has no dropdown (no category data)`, !st.btn && st.chips === 0,
      `btn=${!!st.btn} chips=${st.chips}`);

    /* complete the board end-to-end: pick + forward through every subject */
    let arranged = false;
    for (let i = 0; i < 14 && !arranged; i++) {
      arranged = await page.evaluate(() => !!document.querySelector(".card-bento"));
      if (arranged) break;
      const did = await page.evaluate(() => {
        const pick = document.querySelector(".board-pick");
        if (pick && !pick.disabled) { pick.click(); return "pick"; }
        return null;
      });
      await sleep(600);
      if (!did) {
        const fwd = await page.evaluate(() => {
          const f = document.querySelector(".board-forward");
          if (f) { f.click(); return true; }
          return false;
        });
        if (!fwd) break;
        await sleep(600);
        continue;
      }
      await sleep(400);
      await page.evaluate(() => {
        const f = document.querySelector(".board-forward");
        if (f) f.click();
      });
      await sleep(700);
    }
    arranged = arranged || await page.evaluate(() => !!document.querySelector(".card-bento"));
    check(`${tag}: board completes end-to-end (arrangement reached)`, arranged);
    await page.screenshot({ path: path.join(OUT, `catmenu-${tag}-board.png`) });
  } finally {
    await page.close();
  }
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const puppeteer = loadPuppeteer();
  const browser = await puppeteer.launch({ executablePath: chromePath(), headless: true, args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required", "--mute-audio"] });
  try {
    await runSize(browser, 1440, 900);
    await runSize(browser, 390, 844);
  } finally {
    await browser.close();
  }
  const failed = results.filter((r) => !r.ok);
  fs.writeFileSync(path.join(OUT, "report.json"), JSON.stringify({ results, failed: failed.length }, null, 1));
  console.log(`\n== catmenu drive: ${results.length - failed.length}/${results.length} passed ==`);
  process.exit(failed.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
