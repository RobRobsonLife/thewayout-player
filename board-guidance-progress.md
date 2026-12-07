# B65 — Dream Board spoken guidance + full-bleed layout overhaul — BUILD READY (6 Dec 2026)

Base: HEAD `081ed0f7`. Changed: `assets/js/player.js`, `assets/css/player.css`,
`tools/test-audio-focus.js` (expectation update only), six new clips in
`assets/audio/`, this record, and the `board-drive/` rig. Nothing pushed.

Files: player.js 355,494 B md5 `4f787c212cff928610c06e098074bee5` ·
player.css 135,170 B md5 `8418d62949c0f84339f4d8f71ff47aa4`.

---

## 1. Spoken guidance (the board talks the viewer through it)

All new audio is player-layer aux audio — the film is untouched. Everything
runs under the existing single audio-focus guard (`playNarration` /
`playSpokenClip` stop every other aux voice first), so guidance can never
stack on a validation or the film.

### Exact final line texts (Aria, avocado_v2:MAI_01, speed 105, house finish)

Opening walkthrough, played once when the board first opens:

1. Name sentence (banked per viewer name, new clip type `lead_board_open`):
   **"{Name}, let's start your dream board."**
   Generic fallback (unbanked name): **"Let's start your dream board."**
   → `assets/audio/board-open-generic.mp3` (2.1 s)
2. How-to (generic, follows the name sentence immediately):
   **"You're going to scroll through these videos and images, and choose one
   from each of the five categories. This first one is your calendar — when
   you have control of your days. Go ahead and choose one, then press Choose
   this Dream, and go to the next."**
   → `assets/audio/board-open-howto.mp3` (14.7 s). Calendar's intro rides
   inside this, per the brief — Calendar has no separate arrival line.

Subject arrival lines (once per subject per board session, played when the
subject becomes current — after the previous pick's validation finishes if
one is playing; essences are the board's own manifest descriptors):

- Escape: **"This is your escape — the trips you take."** → `board-arrive-escape.mp3` (2.6 s)
- Home Base: **"This is your home base — where you live."** → `board-arrive-home.mp3` (2.6 s)
- The Ride: **"This is the ride — the car in your driveway."** → `board-arrive-ride.mp3` (2.9 s)
- Legacy: **"This is your legacy — what you leave behind."** → `board-arrive-legacy.mp3` (2.9 s)

Wiring (dreamboard renderer scope): `playBoardIntro()` fires at the end of
the first `renderStep()` — the named path chains `playSpokenClip(lead_board_open)`
→ `playNarration(how-to)`; the unbanked path chains the two local clips via
`playNarrationChain`. `queueArrival(catId)` fires on every later step render:
plays immediately when the narration channel is free, otherwise polls at
300 ms and plays the moment the current line (in the drive: the Calendar
validation) ends — measured gap in the drive: **77 ms** after the
validation's `ended`. If the viewer moves to another subject first, the wait
dissolves unplayed and re-queues when they land back. Selector jumps count as
arrivals (verified for Legacy). Returning to Calendar replays nothing.
Existing post-pick validations are byte-for-byte untouched.
`lead_board_open` was added to `SPOKEN_CLIP_TYPES`, so it prefetches like
every other name clip; a name missing from the bank (or a clip that errors)
degrades silently to the generic sentence, per the standing silent-skip
doctrine.

First-pick hint: on the first subject, until the first pick is made anywhere
on the board, the Choose pill carries `.board-pick-hint` — a gentle azure
box-shadow pulse (2.2 s loop, off under `prefers-reduced-motion`). Applied in
`refreshStep` where the pill's state is finalised; retires the moment any
entry exists.

ASR verification (faster-whisper, local): generic open, how-to, and the
sampled arrival lines transcribe word-for-word as written above. One note:
Aaron's banked name clip transcribes as "Erin, let's start your dream
board" — Aaron/Erin are near-homophones and this is the recogniser's
spelling of the same sound (the TTS input was "Aaron"); the existing banks
carry the same property.

### Name bank + lead_* render status (checked in ~/workspace/tmp-scratch/lead-lids-aria-20261205/)

- `lead_board_open`: **rendering now** — 1,574 / 3,132 on disk when this
  record was written (`out-lead_board_open/`), via `bank-board-open.py`
  (same pipeline as bank.py: tts CLI Aria MAI_01 @105 → finish.py). The
  process is detached (setsid/nohup, log `bank-board-open2.log`) and the
  script is idempotent — it skips finished names, so it can be topped up by
  re-running. **Push note:** the clips host needs
  `names/<name>/lead_board_open.mp3` for the bank + `lead_board_open` added
  to the host index's clipTypes. Until a given name's clip is on the host,
  that viewer simply hears the how-to without the name sentence (error →
  silent skip); unbanked names get the generic sentence from the player's
  own assets. No viewer can wedge.
- Pre-existing `lead_*` status (for the parent's queue): `lead_lids`
  3,132/3,132 rendered (live), `welcome_hi` 3,132/3,132 (live),
  `lead_belief` **1,115/3,132 — partial, bank2.py not currently running**,
  `lead_calculator` / `lead_dreamboard` / `lead_recap` / `lead_faq`:
  0 rendered locally (the clips host still serves the 28 Nov MAI_03 renders
  listed in clips-index.json).

## 2. Layout overhaul — full-bleed picking step (governing direction)

Rob's laptop screenshot showed the board as a narrow centred column with the
photo a shallow slit and the action row half-buried under a black band; a
click snapped it right. The restructure (CSS block **B65/B65.1** at the end
of player.css, scoped to `.card-step` — the arrangement step keeps its own
layout; renderBoard already removes `card-step`):

- The step is **one full-stage layer**: the dream photo/video is
  `position:absolute; inset:0` inside the step — measured **photo rect ==
  stage rect exactly** at every tested size. The wrap pulls through the
  overlay's vertical padding too (`.wrap-step`, toggled by player.js in
  renderStep/renderBoard), so no black frame remains on any side.
- Headline (serif), description and helper line ride **on the photo's lower
  portion** over a dark gradient scrim (`.b3-capzone` re-anchored to the
  step's bottom, its padding clearing the action row). Top bar (Back /
  progress pill) overlays the photo top over a short top scrim.
- Action row = compact pills (**44 px**, matching the transport scale)
  absolutely pinned to the step's bottom edge, z-index above every photo
  layer, `flex:none` geometry — Choose this Dream (azure) + Skip (frosted
  dark). Validation received the same full-bleed treatment (it now covers
  the whole step; its shade pads clear of the pinned row, which stays
  tappable above it, as the B63 design intended).
- Ride subcategory chips drop to top:54px, below the overlaid top bar.

### Root cause of the first-render defect (for the record)

The old step was a **flow stack of fixed reservations** — head ~30 px +
photo floor 230 px + caption reservation 176 px (156 px short-viewport) +
action row ~66 px. Whenever that sum exceeded the stage height (short
laptop windows, Manase's phone), the excess fell into the card's internal
scroll and the action row landed below the visible bottom edge on first
paint — buried under the stage's black lower band. Any later interaction
(a click that scrolled/focused, a reflow when the dream clip's metadata
landed) snapped it back, which is why one click "fixed" it. The new step
has no flow stack left to overflow: photo, scrim and actions are absolutely
positioned layers of one bounded box. Drive proof: at all seven sizes the
**cold (no-click) geometry is byte-identical to the settled and post-click
geometry** — first paint IS the final layout.

### Idle escape dock

The wrap-level fallback row ("Skip this question" / fallback Continue) is
now `position:absolute` at the stage's **top-right, just under the head
band** (top:52px) in board mode — out of the card's flow entirely, so the
card no longer shrinks when it appears after 60 s idle. First placement
sat inside the head band and clipped the centred progress pill at phone
width (caught on the drive screenshot); the final dock clears Back, the
progress pill, the photo counter, the arrows and the action row, verified
by rect-intersection checks. While it is up, the Ride chips step down
(top:98px) so it can't cover them either. On the arrangement step the same
dock keeps the fallback Continue visible and unburied.

## 3. Navigation clarity (Manase never saw the other dreams)

- Both photo arrows are now **56 px frosted dark circles**, bold white
  chevrons, border + shadow + backdrop blur — measured 56×56 and plainly
  visible against the busiest Calendar crowd shot in the cold screenshots.
- The forward arrow carries a **label pill** with words: Calendar "More
  dream days" · Escape "More escapes" · Home Base "More homes" · Ride
  "More rides" · Legacy "More legacy dreams". It shows whenever a next stop
  exists. At the sequence ends the arrows now **hide** (they used to sit
  dimmed at 30%): left hidden on the first dream, right hidden on the
  final ("Your own") stop. Interpretation note: the label stays through
  the last gallery dream, whose next stop is the viewer's own-dream card.
- First-teach hint, Calendar dream 1 only, until the first advance (arrow
  or swipe — `flip()` is the single funnel): **"Tap the arrow — more dream
  days you can experience when you own your days."** — a frosted pill under
  the label. Gone permanently after the first advance, including when the
  viewer flips back to dream 1 (verified).
- Nothing about the arrows overlaps the action row or the "1 of 42"
  counter (mid-height vs bottom/top respectively — rect-checked).

## 4. Drive verification (board-drive/, server lids-drive/serve.js :8932)

- **Layout** (`drive-board.js`, cold/settled/clicked at 390×844, 390×660,
  360×640, 1512×750, 1366×640, 1920×1080, + 1512×982/1366×768 in the
  pre-bleed pass): photo == stage, pick 44 px and topmost at its centre
  (`elementFromPoint` = the button itself), zero scroll in card and
  overlay, cold == settled == clicked at every size.
  Frames: `board-drive/shots-after/`, `shots-bleed2/`, `shots-final/`
  (before-state: `shots-before/` — includes the phone-emulation flake
  documented in §5).
- **Guidance** (`drive-guidance.js`, clips host stubbed by request
  interception — real index shape + Aaron's fresh bank clip): **22/22
  checks** — named sentence plays and the how-to follows; generic fallback
  for an unbanked name with no named attempt; hint/label/pulse present on
  dream 1; hint retires on first advance and stays retired; pick →
  validation; Escape arrival queued behind the validation (77 ms gap,
  never stacked); selector jump → Legacy arrival + "More legacy dreams"
  label; return to Calendar replays nothing.
  Frames: `board-drive/shots-guidance/`.
- **Interactions** (`drive-interactions.js`): **11/11 checks** — swipe
  flips both ways on the full-bleed stage; headline tap-to-edit opens and
  Escape cancels; validation covers the full stage (694/694) with the
  action row on top; idle escape appears at 60 s docked clear of the
  action row, the counter and the progress pill.
  Frames: `board-drive/shots-interactions/`.
- Rig note: this VM's headless media clock crawls (~0.4×) under load, so
  the guidance drive waits on audio conditions, not wall-clock sleeps.
  First `drive-board` phone run caught a start-screen flake (zero rects);
  a probe run + every later run measured cleanly — flagged here so a
  single odd run isn't mistaken for a product defect.

## 5. Existing suites

- `test-audio-focus.js`: **ALL PASS** — after updating its prefetch
  expectation from 7 to 8 clip types (the new `lead_board_open` type
  prefetches like the others; the change is in the suite, noted here).
- `test-b41-leadin-board.js`: **ALL PASS** — it caught one real bug in this
  build: `queueArrival` called `document.contains` unguarded (the house
  pattern guards it, player.js's keyboard-fit code is the model); fixed.
- `test-board-layout.js` and `test-b43-board-photo-size.js`: fail
  **identically on the pristine HEAD baseline** (live-downloaded
  player.js/css in a hardlinked copy, ~/workspace/tmp-scratch/baseline-player/)
  — the first expects the filmstrip retired in B61, the second's harness
  can't seek (no Range support) so the board never opens there either.
  Pre-existing staleness, not this build.
