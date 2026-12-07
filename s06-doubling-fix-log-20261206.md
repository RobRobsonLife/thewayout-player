# S06 diagram doubling fix — log (6 Dec 2026)

**Report:** Rob's screenshot (6 Dec 19:47, live player): on the Section 6 two-team
diagram every label read TWICE — "Larry Larry Mo Mo and curly curly" — and at the
YOU slot the viewer's name (DAWSON) painted in a dark box over a half-visible
baked "YOU". **Verdict: player-side.** The served s06-v12 film frames are clean
(single first-name labels, measured below); the doubling came from the player
chip beat `team-2` (s06 65.74–76.88) in `assets/js/player.js`.

## What the beat painted before (chipBeatData, team-2)

| Chip | Text | Box (x, y, w, h %) | Meant to cover | Baked ink (measured, s06-v12 settled frames) | Error |
|---|---|---|---|---|---|
| teamCovers()[0] | inviter first name (cond: inviter) | 53.9, 27.1, 8.5, 5.2 | baked "ROB" | x 54.30–58.83, y 23.89–25.83 | box started 1.3% BELOW the ink's bottom — a second ROB printed under the baked one |
| teamCovers()[1] | viewer first name | 53.9, 49.8, 8.5, 5.2 | baked "YOU" | x 54.92–58.67, y 49.17–51.11 | box top sliced through the glyphs (top ~0.6% peeked above); chip text centred ~1.3% low |
| chainBStoogeCovers() "Larry" | "Larry" | 34.1, 61.0, 12.9, 4.2 | OLD baked "LARRY STOOGE" | LARRY x 33.75–39.84, y 58.61–60.69 | box began where the baked label ended — second LARRY below |
| chainBStoogeCovers() "Moe" | "Moe" | 35.7, 69.4, 10.9, 4.2 | OLD baked "MOE STOOGE" | MOE x 35.55–39.61, y 66.94–69.17 | same, ~0.2–2.5% below |
| chainBStoogeCovers() "Curly" | "Curly" | 34.2, 77.4, 12.5, 4.4 | OLD baked "CURLY STOOGE" | CURLY x 33.91–39.84, y 75.56–77.64 | box top cut through the baked glyphs, second CURLY below |

The Stooge covers were B39-era: authored when the film baked FULL names, to hide
them behind first names. The v8–v12 film fixes settled the baked labels as first
names only (Rob's Stooge rule), so the covers lost their purpose and doubled
every label. All ink measured by row-density profiles on extracted s06-v12
frames (66.0 / 69.0 / 71.0 / 73.5 / 76.0s); label cap height 15px; the local
navy behind the YOU slot is a uniform #0D1F39 (x 600–790, y 320–390).

## The fix (player.js only)

- **Removed:** the inviter cover and all three Stooge covers
  (`chainBStoogeCovers()` deleted). The film carries ROB / LARRY / MOE / CURLY
  itself now — first names only.
- **Kept + rebuilt:** the one personalization that matters — the YOU slot shows
  the VIEWER's first name. New cover, measured on the served film frames:
  `C(53.9, 48.3, 12.0, 3.7, V1, { bg:"#0D1F39", fs:2.9, weight:800, italic:true,
  upper:true, pad:0.4, maxChars:10 })`. The box contains the baked YOU ink with
  ~0.9% margins on every side, centres its text on the baked label's centre
  (50.14%), starts its ink at x 54.3% (the baked ROB label's own left edge), and
  renders in the diagram's label style (800 italic; fs 2.9 = the baked 15px cap
  height). maxChars 10 shrinks long names to fit the wider box instead of
  clipping (verified with CHRISTOPHER, 11 chars, fully legible).

## Sweep (same doubling class)

- **s07 stack span:** NO name chips exist there. `stackChips()` is uncalled
  dead code (definition only); the s07 chip beats in that region are the
  calculator number chips and recap pick chips — none paints a name over the
  film's baked stack labels. Composed drive at s07 170/190/205 confirms
  `chips: []`.
- **Manifest maria-activity cover (s06 19.700–28.767):** by design — it replaces
  the baked placeholder "Maria" in the Activity header with the viewer's name;
  its box (x 52.7–62.8, y 8.2–13.2) fully contains the baked ink
  (x 52.9–59.9, y 8.6–12.8). Not doubling.
- **s06 demo beats (list/contact/welcome):** by design — they cover baked
  placeholder names ("Maria", "Rob") with the viewer's/inviter's own; geometry
  re-measured and drive-verified in the s06 v6 demo rebuild. Not doubling.

## SEPARATE FINDING — not fixed here (parent decision)

The player's s07 STACK SCENE (a DOM overlay, `syncStack`, windows
161.46–196.80) predates the s07 v5 re-time and no longer aligns with the film:
the composed drive shows it painting its six people over the film's WORST-CASE
card at 170s (the card's item 4 line visible below the scene), and over the
film's own baked stack build at 190s, where its wait stage also collides its
own "YOUR FRIEND" and "LARRY" labels mid-transition. The scene — not chips —
is the s07 issue, and re-timing or retiring it is a design call (it carries
that span's personalization). It will collide head-on with s07 v6.1's in-film
stack (~184–220s) when that ships: for 184–196.8 the scene would hide the
film's stack behind its own gradient. Evidence: board-drive/shots-doubling/
s07-Dawson-170.png and s07-Dawson-190.png.

## Verification

- **Drive (new, board-drive/drive-doubling.js):** composed screenshots on
  ?name=Dawson, ?name=Christopher, ?name=Rob at s06 66.5 / 73.5 / 76.0.
  BEFORE: 5 chips, every label doubled (shots-doubling-before/). AFTER: exactly
  ONE chip (the viewer's name at 53.9/48.3/12.0/3.7), every label reads exactly
  once, no trace of the baked YOU, name in the diagram's own italic style
  (shots-doubling/).
- **drive-interactions.js: 11/11.**
- **test-b66-pool.js: ALL PASS.**
- **test-b28-chips.js / test-b39-demo.js:** their team-2 assertions encoded the
  old covers; updated to the new behavior (viewer cover only). Failure sets are
  identical to the pre-change baselines (b28: 6, b39: 4 — all pre-existing
  maria-window / retired-dark-path staleness, none team-2).

## Push

- player.js only; media and manifests untouched. Parented on live HEAD
  1a97564a (S06 V12) via base_tree; post-push tree diff = exactly
  `assets/js/player.js`. **New HEAD: 13d99e8b5882969730ad4e67ab15dd54e0cc4703.**
- Push script: ~/workspace/tmp-scratch/push-s06-doubling-fix.py.
- Live verification: served `assets/js/player.js` MD5 ecb8c89ecfd80dd2859149a29094351e —
  byte-identical to the pushed file; served manifest pointers unchanged
  (s04-v8.1, s05-v6, s06-v12).
