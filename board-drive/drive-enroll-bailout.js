#!/usr/bin/env node
/* Enroll-screen bailout link drive (Rob, 6 Dec 2026).
 * A viewer who reaches the enrollment screen and isn't ready had no
 * way back. A small, quiet link — "Not ready yet? Get more
 * information" — now sits under the Income Disclosure link, above the
 * enroll button, and opens the FAQ library; the library's Get
 * Started returns to the enrollment screen.
 *
 *   node board-drive/drive-enroll-bailout.js
 * Serves via lids-drive/serve.js (port 8932) — start it first:
 *   PORT=8932 node lids-drive/serve.js
 * Screenshots + report.json land in board-drive/shots-bailout/.
 */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");

const PORT = 8932;
const ROOT = path.join(__dirname, "..");
const OUT = path.join(__dirname, "shots-bailout");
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
  results.push({ name, ok: !!ok, extra: extra || "" });
  console.log((ok ? "PASS" : "FAIL") + "  " + name + (extra ? "  — " + extra : ""));
}

async function runAt(browser, w, h, tag) {
  const page = await browser.newPage();
  const mobile = w <= 500;
  await page.emulate({
    viewport: { width: w, height: h, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile },
    userAgent: mobile
      ? "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
      : "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
  });
  await page.goto(`http://127.0.0.1:${PORT}/?name=David&ref=Rob-Robson&refphone=4803261853`, { waitUntil: "load", timeout: 30000 });
  await page.waitForFunction(() => !!window.TWPlayer, { timeout: 15000 });

  /* Stand in the viewer's shoes at the fork: red chosen, a calculator
     result and a board on the session — then land on the enrollment
     screen through the same handler the FAQ Get Started button calls. */
  await page.evaluate(() => {
    const S = TWPlayer.session;
    S.answers.fork_choice = { option: "red", label: "ENROLL & LOCK IN MY SPOT" };
    S.answers.calculator_spend = { backMonthly: 137.05, floorBackMonthly: 63.0, totalMonthly: 2520 };
    TWPlayer.faq.getStarted();
  });
  await sleep(600);

  const state = await page.evaluate(() => {
    const vis = (id) => { const e = document.getElementById(id); return !!e && !e.hidden && e.offsetParent !== null || (e && getComputedStyle(e).display !== "none" && !document.getElementById("screen-enroll").hidden); };
    const mi = document.getElementById("enroll-more-info");
    const ids = document.getElementById("enroll-ids-link");
    const btn = document.getElementById("enroll-button");
    const cs = (e) => e ? getComputedStyle(e) : null;
    const rect = (e) => { const r = e.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, height: r.height }; };
    return {
      enrollShown: !document.getElementById("screen-enroll").hidden,
      miText: mi ? mi.textContent : null,
      miFontSize: mi ? cs(mi).fontSize : null,
      idsFontSize: ids ? cs(ids).fontSize : null,
      miColor: mi ? cs(mi).color : null,
      idsColor: ids ? cs(ids).color : null,
      miIsButton: mi ? mi.classList.contains("btn") : null,
      miBg: mi ? cs(mi).backgroundColor : null,
      idsRect: ids ? rect(ids) : null,
      miRect: mi ? rect(mi) : null,
      btnRect: btn ? rect(btn) : null,
      btnText: btn ? btn.textContent : null,
      btnHref: btn ? btn.href : null,
      dueText: document.getElementById("enroll-due-title") ? document.getElementById("enroll-due-title").textContent : null,
      calcLine: document.getElementById("enroll-calc-line") ? document.getElementById("enroll-calc-line").textContent : null
    };
  });
  check(tag + ": enrollment screen shown", state.enrollShown);
  check(tag + ": bailout link text", state.miText === "Not ready yet? Get more information", JSON.stringify(state.miText));
  check(tag + ": bailout link same size as IDS link", state.miFontSize === state.idsFontSize, state.miFontSize + " vs " + state.idsFontSize);
  check(tag + ": bailout link same color as IDS link", state.miColor === state.idsColor, state.miColor);
  check(tag + ": bailout link is NOT a button", state.miIsButton === false && (state.miBg === "rgba(0, 0, 0, 0)" || state.miBg === "transparent"), "bg=" + state.miBg);
  check(tag + ": placement — under IDS link, above enroll button",
    state.miRect && state.idsRect && state.btnRect && state.miRect.top >= state.idsRect.bottom - 1 && state.miRect.bottom <= state.btnRect.top + 1,
    state.idsRect && state.miRect && state.btnRect ? `ids.bottom=${Math.round(state.idsRect.bottom)} mi=${Math.round(state.miRect.top)}-${Math.round(state.miRect.bottom)} btn.top=${Math.round(state.btnRect.top)}` : "missing rects");
  check(tag + ": enroll button intact", /Enroll as a LIFE Member Business Owner/.test(state.btnText || "") && !!state.btnHref && state.btnHref !== "#", state.btnHref);
  check(tag + ": due-today line intact", state.dueText === "Due today — $139.00", state.dueText);
  check(tag + ": calc line shows viewer number", /\$137/.test(state.calcLine || ""), state.calcLine);

  await page.screenshot({ path: path.join(OUT, `enroll-${tag}.png`), fullPage: true });

  /* Tap the bailout -> FAQ library. */
  await page.click("#enroll-more-info");
  await sleep(700);
  const faqState = await page.evaluate(() => ({
    faqShown: !document.getElementById("screen-faq").hidden,
    enrollHidden: document.getElementById("screen-enroll").hidden,
    entries: document.querySelectorAll("#faq-menu .faq-entry").length,
    headline: document.getElementById("faq-headline") ? document.getElementById("faq-headline").textContent : null
  }));
  check(tag + ": bailout opens the FAQ library", faqState.faqShown && faqState.enrollHidden, "entries=" + faqState.entries);
  check(tag + ": FAQ menu has entries", faqState.entries > 0, "entries=" + faqState.entries + " headline=" + JSON.stringify(faqState.headline));
  await page.screenshot({ path: path.join(OUT, `faq-${tag}.png`), fullPage: true });

  /* Round trip: the library's Get Started returns to enrollment. */
  await page.click("#btn-faq-start");
  await sleep(600);
  const back = await page.evaluate(() => ({
    enrollShown: !document.getElementById("screen-enroll").hidden,
    faqHidden: document.getElementById("screen-faq").hidden,
    miText: document.getElementById("enroll-more-info") ? document.getElementById("enroll-more-info").textContent : null,
    btnText: document.getElementById("enroll-button") ? document.getElementById("enroll-button").textContent : null
  }));
  check(tag + ": round trip — Get Started returns to enrollment", back.enrollShown && back.faqHidden && /Enroll as a LIFE/.test(back.btnText || ""));
  check(tag + ": bailout link still present after round trip", back.miText === "Not ready yet? Get more information");

  await page.close();
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const puppeteer = loadPuppeteer();
  const browser = await puppeteer.launch({ executablePath: chromePath(), headless: "new", args: ["--no-sandbox", "--autoplay-policy=no-user-gesture-required"] });
  try {
    await runAt(browser, 1440, 900, "desktop");
    await runAt(browser, 390, 844, "phone");
  } finally {
    await browser.close();
  }
  const failed = results.filter((r) => !r.ok);
  fs.writeFileSync(path.join(OUT, "report.json"), JSON.stringify({ results, failed: failed.length }, null, 2));
  console.log(`\n${results.length - failed.length}/${results.length} passed`);
  process.exit(failed.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
