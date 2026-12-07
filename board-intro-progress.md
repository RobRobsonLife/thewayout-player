# B66 — Dream Board spoken introduction + standing instruction lines — LIVE (6 Dec 2026)

Rob-approved script (6 Dec 20:40). Player base: HEAD `98082511`; pushed as
`4f4426f1` (thewayout-player). A later s07 v6.1.1 push (`ad139d71`) parented
directly on it and carried every B66 change forward — verified in the remote
HEAD tree (SUBJECT_INSTRUCTIONS + .b3-instruct present in player.js/css).

## 1. The new opening walkthrough (replaces the B65 open + 14.7 s how-to)

- Name sentence, per-name bank clip `lead_board_open` (same clip type and
  host paths as B65; bank content REPLACED, the calculator-intro precedent):
  **"{Name}, welcome to your Dream Board."** — full 3,132-name bank
  re-rendered in Aria (avocado_v2:MAI_01, speed 105, house finish),
  durations 2.05–4.09 s. Clips host commit `74faf96a` (thewayout-clips).
  Neidi/Pieder rendered with the carrier-sentence technique, as in the
  prior bank. ASR spot checks (samples + a 10-name random sample) read the
  sentence exactly; name spellings vary only in the recogniser's known
  homophone class (Aaron/Erin, Manase/Manasseh, Amie/Amy).
- The remainder, one generic render replacing `board-open-howto.mp3`:
  "There are five parts, and we'll take them one at a time. This first
  part is Calendar — dream a dream day. Tap the arrow to scroll to the
  right, and look through the days. Choose one, to represent what it'll
  feel like when you buy your days back with pipeline income. Then we'll
  move on to the next part. After Calendar, you'll pick your Escape — the
  trips you'll take. Then Home Base — where you'll live. Then the Ride —
  the car in your driveway. And last, your Legacy — what you'll leave
  behind. Go ahead — find your dream day." — **31.89 s**, ASR word-perfect.
- Generic fallback `board-open-generic.mp3` re-rendered:
  "Welcome to your Dream Board." (2.37 s).
- Wiring unchanged (`playBoardIntro`: name clip → how-to; generic chain
  otherwise) — the old "{Name}, let's start your dream board" greeting is
  superseded by the script's own greeting; nothing stacks. Per-subject
  arrival lines untouched.

## 2. Standing instruction lines (Rob's paired direction)

`.b3-instruct` — first line of the caption zone on EVERY dream of a
subject (gallery and custom card), highlight cyan, above the headline,
clear of the photo subject and the pinned Choose/Skip row:

- Calendar — "Look through the days and choose the one that excites you"
- Escape — "Choose the trip you want most"
- Home Base — "Choose the home you want to live in"
- Ride — "Choose the car you want in your driveway"
- Legacy — "Choose the legacy you want to leave"

## 3. Verification

- Board-intro drive (Manase link, clips host stubbed with the new bank
  render): **9/9** — name sentence plays, full intro follows and plays to
  its natural end (31.89 s), all five instruction lines exact, board
  completes to the arrangement step. Re-run against the combined
  B66 + s07-v6.1.1 player: **9/9** again.
- Existing guidance drive: **22/22**. Interactions drive: **11/11**.
  test-audio-focus, test-b41-leadin-board, test-b66-pool: **ALL PASS**
  (b66 pool + audio-focus re-run on the combined state too).
- Live byte verification: served lead_board_open for rob / manase /
  zachary MD5-identical to the new renders; served player.js identical
  to the pushed B66 build; served board-open-howto/generic identical to
  the new renders.
- Screenshots: ~/workspace/tmp-scratch/board-intro-20261206/shots/
  (calendar-instruction.png + one per subject + board-complete.png).
  Build workspace: ~/workspace/tmp-scratch/board-intro-20261206/.
