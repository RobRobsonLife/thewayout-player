# B64 — Jar Lids quadrants on desktop (BUILD READY, not pushed)

**Rob's direction (6 Dec 2026, from his MacBook on a real viewer link, name=David):**
when the Jar Lids card (I-04, "What lids have been trapping you inside your jar?")
pops up on a laptop, only the first two choices are visible; choices 3 and 4 fall
below the fold. On the phone the card already uses the 2×2 quadrant layout and
works — do the quadrants on desktop too, so all four choices are above the fold
right away.

## Reproduction (live build, before the fix)

Drive rig: `lids-drive/drive.js` (Range-capable server + headless Chrome,
desktop UA, `?name=David&ref=Rob-Robson`, sections-menu navigation to the
end of Section 2, same path as tools/test-b45). Frames:
`lids-drive/shots-before/lids-<size>.png`, geometry in
`lids-drive/shots-before/report.json`.

| Size | Stage h | Choices visible w/o scroll | Grid scrollH vs clientH | Card scroll |
|---|---|---|---|---|
| 1512×982 | 822 | 4/4 (full-height window only) | 570 = 570 (no slack) | none |
| 1440×900 | 740 | 4/4 (zero slack) | 488 = 488 | none |
| 1366×768 | 608 | **3/4** — Golden Lid below the grid's fold | **473 > 356 (internal scroll)** | none |

Rob's field window was shorter than any full-screen size above (stage ≈ 570px
in his screenshot), where only **2 of 4** lids show — same defect, worse degree:
the stacked single-column layout only fits when the stage is at its tallest,
and the grid's internal scroll hides the rest.

## The fix — CSS only (`assets/css/player.css`)

New block **B64**, `@media (min-width: 760px)`, placed immediately after the
existing phone quadrant block (`max-width: 759px`, untouched):

- `.opt-grid.quad` becomes the same 2×2 grid the phone uses:
  `grid-template-columns: 1fr 1fr; grid-auto-rows: 1fr; gap: 10px` — one and
  two across the top, three and four across the bottom, equal cells sharing
  the card's leftover height.
- `.card-quad` gap tightened 16px → 10px (within the design's existing scale).
- Tile type stays readable — title 1.08rem, descriptor .9rem/1.35, tile
  padding 16px 18px. No copy changes: Rob's locked two-sentence descriptors
  wrap to two lines at tile width, exactly as designed.
- **player.js is byte-identical** (md5 `b4105e2d7b9ed7777fbdd89d25591166`):
  the renderer already emitted `.quad` / `.card-quad` at every width; only
  the ≥760px layout rules were missing. New player.css md5
  `c79f973e641c2a53b7893025ca89ec7a`.

## Verification (after the fix) — `lids-drive/shots-after/`

| Size | Choices visible | Grid scrollH vs clientH | Card scrollH vs clientH | Overlay scroll | Cells |
|---|---|---|---|---|---|
| 1512×982 | **4/4** | 588 = 588 | 737 = 737 | none | 313 × 287, equal |
| 1440×900 | **4/4** | 506 = 506 | 655 = 655 | none | 313 × 246, equal |
| 1366×768 | **4/4** | 374 = 374 | 523 = 523 | none | 313 × 180, equal |

At every size the full card — "DAVID — THIS ONE'S FOR YOU" kicker, headline,
"Pick the one that fits you most.", all four quadrant tiles, and the
"← Back — rewatch that part" control — is inside the stage with **no
scrolling anywhere**. Frames: `lids-drive/shots-after/lids-<size>.png`.

- **Phone unchanged (proven, not assumed):** A/B drive at 390×844 and
  390×660 against the pre-edit CSS (reconstructed by removing the B64
  block; the change is a single additive insertion inside a
  `min-width: 760px` query) — cell geometry **pixel-identical**
  ([277,24,167,231] × pattern at 844; [277,24,167,139] at 660) and grid
  scroll values identical. `lids-drive/drive-phone-ab.js`.
- **Behavior contracts (1366×768, `lids-drive/drive-behavior.js`):**
  Golden Lid tap records `{selected:["golden"], response:"golden"}`,
  grid hides, tailored validation shows, flow auto-continues (overlay
  closes on its own). Back button closes the card and rewinds the film
  (194s → 174s) as designed.
- **Locked copy (`lids-drive/drive-copy.js`):** at 1366×768 and 390×844
  every cell shows exactly one visible descriptor, byte-equal to Rob's
  locked lines; no retired lines visible; no step footer at any width
  (B50 holds).

## Belief card (I-01) — MEASURED ONLY, no change made

Per the brief, measured at the same three laptop sizes
(`lids-drive/shots-before/belief-<size>.png`): the belief card has **2
options** ("Honestly… not anymore" / "Yes, I do"), side by side in one
row — **2 of 2 fully visible above the fold at 1512×982, 1440×900 and
1366×768**, card needs no scroll at any of them (scrollH = clientH:
737 / 655 / 523). No fold problem on the belief card at laptop sizes.

## Suites

- `tools/test-b45-jar-quadrant.js` — **updated for B64**: the desktop
  branch no longer asserts the retired stacked layout; it asserts the
  same 2×2 above-the-fold quadrant contract as the phone passes, at
  1512×982 / 1440×900 / 1366×768. NOTE: the suite's own harness cannot
  open the card in this environment ("Jar card (I-04) never opened at
  390×844" — its built-in server has no HTTP Range support and the
  section media has changed since the suite was written). It fails
  **identically on the pre-change CSS**, so the failure is
  pre-existing and unrelated to this fix; every B45 assertion was
  executed instead through the drive rig above (geometry, quadrant
  arrangement, equal cells, descriptor copy, behavior).
- `test-b10-layout`, `test-b29-responsive`, `test-b40-card-safety`,
  `test-b35-nav` — all error at the harness level with **byte-identical
  signatures on the pre-change and post-change CSS** (pre-existing
  staleness, not this build).
- `test-b41-leadin-board` — **ALL PASS**. `test-audio-focus` — **ALL
  PASSED** (both were green before this change and stay green).

## Files changed

- `assets/css/player.css` — additive B64 block only.
- `tools/test-b45-jar-quadrant.js` — desktop branch updated to the new
  approved design (see above).
- `player.js` — untouched.

Drive rig + all frames + reports: `lids-drive/` in this deploy dir.

**Status: BUILD READY. Not pushed — the push is the parent's.**

## Push record (6 Dec 2026)

- **Commit:** `081ed0f7f08ce6845e471d8069d286889349bb48` on `main`,
  parented directly on `274916ca81485f2869b1ea0ee742b924a00f29ad` (the
  S05 V5 media push — HEAD had moved past 39f10c8b, so the push was
  re-parented onto the live tip). Built via the Git Data API with
  `base_tree` = the parent's tree, so every other path is pinned to its
  HEAD blob by construction.
- **Change set (tree-diffed, recursive):** exactly **one** of 1,062
  blobs changed — `assets/css/player.css`
  (`880ba77d…` → `bb608dd1…`). player.js, index.html, manifest.json,
  manifest-fallback.js and all media are byte-identical to the parent.
- **Live verification (after the Pages build settled):**
  - Served `assets/css/player.css`: 127,926 bytes, md5
    `c79f973e641c2a53b7893025ca89ec7a` — byte-equal to the fixed file ✓
  - Served `assets/js/player.js`: 349,957 bytes, md5
    `b4105e2d7b9ed7777fbdd89d25591166` — byte-equal to the parent HEAD
    blob (the UX build) ✓
  - Live manifest sections unchanged: s01-v3.mp4 · s02-v2.mp4 ·
    s03-v3.mp4 · s04-v5.mp4 · **s05-v5.mp4** · s06-v5.mp4 · s07-v4.mp4 ✓
  - Live maria-activity window: still **19.9–30.2** ✓

