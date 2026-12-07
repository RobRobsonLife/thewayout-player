# S07 TYPICAL BOARD — skip-path blanks fix (7 Dec 2026)

Rob's directive (00:38): he tested the skip path himself — skip the board +
some questions and the closing section comes up blank, which reads as a
mistake. His fix, mirroring the TYPICAL MEMBER number treatment: show typical
dreams (a house and a car like the old baked F-150 / lake house demo pair)
with a plain "you skipped the Dream Board — we picked some for you" line
under the focus board. No spoken naming for the fallback.

## Per-beat findings (s07-local, film s07-v6.1.1)

Frame-checked the no-answer state of every close beat against the shipped
film before changing anything:

- **answers-belief (38.90–40.10)** — NOT blank. The film card is a designed
  statement card ("YOU SAID YES. / THE DREAM IS STILL POSSIBLE"); the
  viewer's stored answer paints under it when present, and when they
  skipped, the chip stays dark and the statement card stands alone.
- **answers-lid (40.10–41.30)** — NOT blank, same shape ("WHAT'S BEEN
  HOLDING YOU IN THE JAR?").
- **Belief/lid collapse — not applicable, and not possible player-side:**
  the narration runs unbroken over the roll ("Every answer was a small
  decision. / And together, they say something about who you are.",
  38.90–44.92, script of record + v6.1 delivery notes), so there is no
  silent window to skip past, and the cards themselves never render
  empty. No answer was fabricated for either beat. No change.
- **answers-calc (41.30–42.50)** — already covered by the TYPICAL MEMBER
  treatment ($52.80 + label). Untouched, re-verified on both skip paths.
- **recap-ride-1 (29.60–31.03), recap-home-2 (31.03–35.30),
  recap-home-2b (35.30–37.53), answers-ride (42.50–43.73),
  answers-home (43.73–44.93)** — BLANK on the no-pick path (empty white
  mat, bare navy ground). FIXED by the typical-board fallback.
- **board-calendar / board-escape / board-legacy (44.93–52.03)** — BLANK
  (bare "YOUR DREAM BOARD" ground). FIXED by the fallback + the note line.
- **recap-flash (79.20–82.37)** — ride/home steps now resolve from the
  typical board too (same refresh path); the collage step still skips on
  the no-pick path (it has no honest typical form — the mosaic is the
  viewer's own tiles by design), and belief/lid steps skip as before.
- **bestcase-goals collage (207.37–209.37)** — unchanged: on the no-pick
  path it stays dark and the film's own "THE GOALS YOU PICTURED" card
  stands, which is a designed card, not a blank.
- **calc-price / reveals** — untouched (typical-number treatment already).

## The change (player.js only + manifest note)

- `TYPICAL_BOARD` beside `PICK_CAPTION_FORMATS`: one gallery pick per
  category — ride `assets/dreamboard/ride/trucks/trucks-01.jpg`
  "F-150 King Ranch" and home `assets/dreamboard/home/home-03.jpg`
  "Lake house at sunset" (the old baked demo pair of record), calendar
  "Never miss a game again", escape "A beach week with the grandkids",
  legacy "College paid for — every grandkid".
- `refreshPickBeat`: when the viewer has NO board material of any kind
  (the `viewerHasBoardPicks()` test — no photo, text or upload pick in
  any category), a category with no photo pick resolves from
  TYPICAL_BOARD. Any viewer with a pick of their own is untouched, and a
  partial board's empty categories stay dark exactly as today (their
  board was not skipped; substituting silently would misstate their
  answers). Typical-path captions never claim a pick: the ride format
  drops "YOU PICKED" → "THE F-150 KING RANCH"; the other formats are
  bare labels already.
- Note chip (`boardNote` kind, new) added to the three board-focus
  beats, a small strip directly under the caption band, visible ONLY on
  the typical path. **Exact wording (Muse's, in Rob's plain style —
  FLAGGED for his eye): "You skipped the Dream Board — so we picked
  some dreams for you."**
- The personalized pick line is untouched: the film speaks its own line
  at 29.58–31.96 for everyone, and the player adds no spoken naming on
  the fallback path.

## Verification

- New drive `board-drive/drive-typicalboard.js` — **28/28 passed**:
  (1) full-skip path: typical photos + captions on all five pick beats
  and all three focus beats, note visible with exact wording on all
  three focus beats, belief/lid beats dark with the film cards standing,
  calc TYPICAL MEMBER + $52.80, flash ride/home steps resolving to the
  typical photos; (2) normal path: viewer's own picks everywhere
  (incl. "THE F-150 RAPTOR R YOU PICKED"), stored belief/lid answers
  shown, note hidden on all three focus beats; (3) skipped-calc-only:
  typical number treatment intact, own board picks, note hidden.
  Screenshots + report.json in `board-drive/shots-typicalboard/`
  (visually checked: F-150 mat + caption; focus beat photo + caption +
  note strip reading clean under the caption band).
- Regressions: `board-drive/drive-interactions.js` **11/11**;
  `tools/test-b66-pool.js` **ALL PASSED**. Suites with pre-existing
  staleness verified unchanged vs the pristine HEAD player.js:
  test-b28-chips 7 failures before and after (s06 v1-timing asserts),
  test-finalpass-wiring 2 before and after, test-b39-demo 17 before
  and after.
- Base hygiene: local player.js and manifest.json diffed against the
  live HEAD blobs before pushing — the only differences were this
  change (player.js) and the buildNote prepend (manifest.json).

## Push

Files: assets/js/player.js, manifest.json, assets/js/manifest-fallback.js
(regenerated). Parented on the live HEAD at push time; everything else
pinned to HEAD blobs. Push result recorded below after the push lands.

PUSH RESULT: **LIVE** — commit `e5bf8d578df1084784d5121ae76fc8984d6961e3`,
parented on live HEAD `db06279b` (fetched fresh at push time; local
player.js/manifest.json had been diffed against the HEAD blobs — only this
change differed). Pages build for e5bf8d57 completed; served bytes verified
byte-identical to the pushed files: player.js MD5
`27732086d84d43a7a7b838a3d2bc027d`, manifest.json
`4305d0c9a983e4804cc8472f47043c5c`, manifest-fallback.js
`73baf0cf8704fc4fae5ab7e134a5dce0`; the served player.js contains the
TYPICAL_BOARD / boardNote code.
