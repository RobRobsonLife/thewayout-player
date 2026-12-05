# The Way Out — Interactive Player v1 (foundation)

The owned interactive presentation player. A static web app: a manifest-driven
HTML5 player that chains the film's section MP4s, pauses at each interaction
point, renders the card, captures the answer, validates it, and resumes —
ending on an answer-recap screen with the referring member's CTA.

**Status: code only.** Nothing here is published or deployed. No domain, DNS,
hosting, GoHighLevel, or external service is touched. The player makes **no
network calls** beyond loading its own files from the same folder (the event
log is local — see below).

**Update — interactions pass, 25 Nov 2026:** Jar-lids cards now carry Rob's
R-06 bullet lists; the demo personalization passage resolves from the share
link with the recorded blank-name fallback (word map §10.1); the end screen
carries the three-branch Best Case readback (close redraft Addendum 4); the
nine §3 viewing events are emitted to a local outbox — delivery target is the
single config value `presentation.eventEndpoint` in `manifest.json`, shipped
**null** (no-op transport, still zero network calls) until Kevin's CRM
ingestion endpoint exists; every interaction card is laid out to fit above
the fold at 1440×1080 and 390×844. Full record:
`~/workspace/goals/royal-starfish-idecide-style-presentation/files/player-interactions-update-20261125.md`.

**Update — interactive-flow pass, 22 Nov 2026:** the player now carries the
**V40 film** in 7 sections (media in `~/workspace/your_files/v40-player-sections/`,
symlinked into `media/`) wired to exactly the **six locked interactions** —
I-01 belief, I-04 Jar lids, I-07 Tap 1, I-09 Royal Calculator, I-10 Dream Board,
I-11 blue/red fork — each with spoken prompts and per-answer readbacks
(`assets/audio/`). RED on the fork resumes the film's own ending, then shows the
personalized **enrollment screen** (Dream Board picture + calculator estimate,
itemized $139, both $62.40/$59.28 renewal pairs, refund terms, IDS before
payment, button "Enroll as a LIFE Member Business Owner"); BLUE plays its
readback and ends on the recap screen. The retired interactions (I-00/I-02/
I-03/I-05/I-06/I-08) are out of the main flow. Headless tests:
`node tools/test-headless-v40.js` (blue branch) and
`node tools/test-headless-v40-red.js` (red branch) — both fully green.
Full record: `~/workspace/goals/royal-starfish-idecide-style-presentation/files/player-interactive-flow-pass-20261122.md`.
(The sections below that describe the V34 film / 11-section map are the v1
foundation record and no longer describe the current manifest.)

---

## Preview it

**Recommended (full behavior, manifest loads by fetch):**

```bash
cd ~/workspace/your_files/thewayout-player-v1
python3 -m http.server 8931
# open http://127.0.0.1:8931/
```

**Personalized link (the real-world shape):**

```
http://127.0.0.1:8931/?ref=Rob&name=Alex&city=Lehi
```

**Straight from disk:** double-click `index.html`. Browsers block the
`manifest.json` fetch over `file://`, so the player automatically falls back
to `assets/js/manifest-fallback.js` — a generated copy of the same manifest.
After editing `manifest.json`, refresh the copy:

```bash
python3 tools/sync-manifest.py
```

**Headless verification** (runs the real player code end-to-end in Node —
full viewing, every interaction answered, end screen, event log):

```bash
node tools/test-headless.js                                  # file:// fallback path
TW_PROTOCOL=https: TW_FETCH=manifest node tools/test-headless.js   # http fetch path
```

## What's in the folder

| Path | What it is |
|---|---|
| `index.html` | The shell: start screen, player screen, end screen, debug panel |
| `manifest.json` | **The product.** Sections, interactions, copy, CTA — all data, no code |
| `assets/js/player.js` | The engine (player + interaction renderers + local event log) |
| `assets/js/manifest-fallback.js` | GENERATED copy of the manifest for `file://` preview — do not hand-edit |
| `assets/css/player.css` | Prezi blue system styling (see Brand) |
| `assets/brand/` | Official lockups copied from `~/workspace/brand/` (white STARFISH lockup + icon, all-white ROYAL STARFISH lockup) |
| `assets/fonts/` | Montserrat 700 / 800 / 800-italic / 900-italic from `~/workspace/brand/fonts/` |
| `media/s01.mp4` … `s11.mp4` | **Symlinks** to the 11 section files in `~/workspace/your_files/v34-sections/` (swapped from v31 media 19 Nov 2026 — see that folder's `INDEX.md` for the mapping and verification) — repoint a link (or the manifest `file`) to swap media |
| `assets/audio/i04-*.mp3` | I-04 narration clips (question + five tailored responses), split from the approved master recording — see the manifest's I-04 `audioNote` |
| `tools/sync-manifest.py` | Regenerates the fallback manifest |
| `tools/test-headless.js` | End-to-end logic test (94 checks) |

## How it plays

1. **Start screen** — official STARFISH lockup, the locked tagline, a greeting
   built from the URL params (`?name=`, `?city=`), the inviter credit
   (`?ref=`), and one big tap to start (the tap also unlocks audio and fires
   the `started` event).
2. **Sections play inline** (`playsinline` everywhere — iPhone Safari never
   hijacks into the native player, and nothing depends on fullscreen). The
   next section preloads in a hidden second `<video>` while the current one
   plays.
3. **Interactions pause the film.** Boundary cards fire just before the
   section's own silent card hold (the manifest's `secondsBeforeEnd` equals
   the film's card hold), so the interactive card replaces the silent hold.
   I-00 fires mid-section at its timestamp and the film resumes after.
4. **Every card** shows the question big and bold; options light up in turn
   (the visual pass of Rob's "options light up as the narrator speaks them"
   rule — narration-audio sync is a later phase); the answer is captured,
   the per-answer validation shows, and Continue resumes.
5. **End screen** — motto beat, the answer recap ("We asked you … — you said
   … Everyone says that."), the belief-question callback, "The Joneses are in
   the jar too.", and the CTA built from `?ref=`.

There is deliberately **no skip-around navigation** (Rob's rule): the
experience is customized by answers carrying forward — the Royal Calculator
lists categories matching your Tap 2 ranking first, in your order.

## Personalization (URL params)

| Param | Effect |
|---|---|
| `?ref=<member>` | Sharer credit in the header, "Invited by …" on the start screen, and the close CTA is built from it: `cta.urlTemplate` with `{ref}` substituted |
| `?name=<first name>` | Greeting on the start screen; recap header on the end screen |
| `?city=<city>` | Shown with the greeting |
| `?debug=1` | Opens the local event-log panel (also: press **L** three times) |

## Event log (local only in v1)

Every event — `started`, `section_started`, `interaction_shown`,
`interaction_answered` (with the answer), `section_completed`, `finished`,
`cta_clicked` — is recorded against the session and persisted in
`localStorage` (`twayout.player.log.v1`). The debug panel (see above) shows
the full JSON, with Download / Clear buttons. **No data leaves the device in
v1** — the GoHighLevel relay (contact upsert, pipeline, sharer notifications)
is the next phase per the delivery research, and the player's own event log
is the system of record it will relay from.

## The manifest format

```jsonc
{
  "presentation": { "id": "the-way-out", "mediaBase": "media/", "brand": { … } },
  "cta":    { "urlTemplate": "…{ref}…", "fallbackUrl": "…", "buttonLabel": "…", "noteWithRef": "…", "noteGeneric": "…" },
  "endScreen": { "motto": [...], "recapTitle": "…", "recapPattern": "We asked you {question} — you said {answer}. Everyone says that.", "beliefCallback": "…", "jonesesLine": "…" },
  "sections": [
    {
      "id": "s01", "n": 1, "file": "s01.mp4", "title": "…", "filmRange": "0:00.0-1:34.8",
      "interactions": [
        {
          "id": "I-01", "type": "binary",           // binary | ranking | multiselect | quiz | choice_response | calculator | bestyear | dreamboard
          "timing": { "mode": "endMinus", "secondsBeforeEnd": 5.2 },   // or { "mode": "at", "atSeconds": 49.5 } for a mid-section card
          "question": "…", "instruction": "…",
          "options": [ { "id": "yes_i_do", "label": "Yes, I do", "accent": "green" } ],
          "validations": { "yes_i_do": "…per-answer line…" },
          "capture": "belief",                       // answers-store key
          "remembered": true,                        // called back later (recap / close)
          "recap": { "questionShort": "…" }          // end-screen recap phrasing
        }
      ]
    }
  ]
}
```

Type-specific fields (figures, response rows, calculator categories, dream
categories, quiz `answer`, ranking `trueRank`, …) live on the interaction
object — see `manifest.json` itself; every non-obvious field carries a
`source` / `todo` / `…Note` annotation saying where the copy came from or
what is still owed.

## Wired vs stubbed

**Fully wired (approved copy in place):**

- **I-00** Seg 1 binary and **I-01** belief question — per-answer validation
  lines from `interaction-response-lines-drafts-20261118.md`; Yes on the
  RIGHT on both (walk-through ruling); I-01's "Yes, I do" in wealth green.
- **I-02** inflation ranking — tap-in-order with per-tap figure reveal; the
  validation reveals the true order with the accredited Segment 2 figures
  (Insurance +56% · Housing +40% · Transportation +37.7% · Eating out/travel/
  entertainment +30% · Groceries +26%; BLS CPI, 2020→2026) and lands the
  drafted closing line.
- **I-05 / I-06** guess games — pick locks in, correct option lights green,
  film resumes; the next hearing clip is the reveal (locked design — no
  answer card).
- **I-07** Tap 1 — choice + "You don't have to choose." response card with
  Rob's approved Debt Freedom wording, the resolved Online Security content
  (encryption + direct bank drafts + "much more private than any card —
  similar to cash"), and Maximum Rewards at the **20% ceiling with the floor
  qualifier** per Rob's 18 Nov rulings.
- **I-08** Tap 2 (redesigned) — "Which of these categories do you spend the
  most money on?" ranked by the viewer; "Smart pick." validation keeps Rob's
  superlative (his ruling) over the locked floor facts; the ranking carries
  forward into the calculator.
- **I-09** Royal Calculator — eight SEPARATE categories, each pre-populated
  with a typical household amount under "Typical household spending — adjust
  for your home", each displaying its range from the 2.5% floor to that
  category's actual high (Apparel's high is genuinely 22% — Callaway Golf),
  each with a short reminder list of example brands/services. The result is
  computed **only from the viewer's own entries**, per category at that
  category's TOP rate (Rob's re-confirmed design, 25 Nov 2026 — this
  supersedes the older floor-only description that used to stand here),
  and the reveal frames it as money the financial matrix is currently
  taking from the viewer that they can TAKE BACK. The $63/$756 figures are
  the 2.5%-floor example on the pre-filled typicals and appear only where
  no viewer number exists; screens with a viewer number always show the
  viewer's actual computed number.

**Built, with clearly marked TODO stubs where copy is still owed:**

- **I-03** — the film's published-median rows as a tap-to-reveal default path
  (Year 1 $60,000 · Year 10 ≈$71,000 · Year 20 $87,000 · Year 25 $92,700 →
  $40,300 short; NY Fed & Georgetown CEW credit), then the **Occupation
  Explorer** (Rob's redesign, wired 19 Nov 2026): a career dropdown showing
  each career's published BLS OOH May 2025 median against the $133,000 need
  (7 careers from the Segment 3 restructure draft), then personal income-band
  placement. All four band lines are filled — as data-grounded drafts built
  only from the segment's sourced figures (Rob's markup still applies; see
  the manifest's `validationsNote`). STILL MISSING: per-career degree cost
  (time + money) — the College Board careers sheet the spec cites is not in
  the workspace; the careers carry `degreeTime`/`degreeCost` as null and the
  panel renders those rows only when data lands (manifest `careersTodo`).
  The bands themselves still await Rob's confirmation against the new curve.
- **I-04** Jar scarcity multi-select — **fully wired (19 Nov 2026):** Rob's
  approved revised response lines are in the manifest (`validations`), and
  the recorded narration is split into per-response clips in
  `assets/audio/`. The question clip plays when the card opens; tapping Done
  shows the tailored line for the pick pattern (one lid → its line; two or
  three → "multiple"; none → "none" — Done is always available) and plays
  its clip immediately, before Continue — so the response lands before the
  three-steps beat that opens s05 (Rob's ordering rule). Selections are
  captured and remembered (with the response key).
- **I-10** Dream Board — **full build (19 Nov 2026):** one category at a
  time (THE RIDE · HOME BASE · THE ESCAPE · THE CALENDAR · THE LEGACY),
  each with a browsable local photo gallery (photos in
  `assets/dreamboard/<cat>/`, sources in `assets/dreamboard/SOURCES.md`),
  a tag-based "More like this" strip after a pick, type-your-own, and an
  **Upload your own** button per category (client-side only — the photo is
  downscaled in the browser, held in session state, never uploaded; the
  persisted answer records labels/flags, never image bytes). The finished
  board is a Canva-style **collage** (mixed tile sizes + a "HOLD THAT
  PICTURE" words tile) headed by the settled title **"THE LIFE I'VE
  ALWAYS WANTED"** (LIFE in Brand Blue), personalized with `?name=`. The
  per-category lines and the board-complete line are the Batch 3 drafts.
  Exports render client-side on canvas (zero network): **Save my board**
  (1200×1500) and **Save as phone wallpaper** (1179×2556); both log a
  `dreamboard_export` event. TODO: narration audio (Batch 3 lines await
  Rob's markup + recording — `audioTodo` in the manifest), the "Text it to
  me" delivery stub (`dreamboard_text_requested` event is logged), gallery
  depth toward Rob's ~50–60-per-category target, and the production
  licensing pass over `SOURCES.md`. Note: canvas export can be blocked by
  tainted-canvas rules on the `file://` preview path; over http(s) the
  images are same-origin and export works.
- **I-10 · THE RIDE — Top-25 subcategory rebuild (19 Nov 2026):** The Ride
  is now 12 curated subcategory lists — Sports Cars, Luxury SUVs, Trucks,
  Classic Cars, Convertibles, Motorcycles, Family Haulers, Off-Road
  Vehicles, Muscle Cars, Electric Cars, RVs & Campers (25 each) plus Boats
  & Aviation (Top 15) = **290 grid slots / 270 unique photos**. A
  subcategory chip strip sits above the grid; the grid shows one
  subcategory at a time (25 photos); a pick from any subcategory completes
  The Ride. Shared vehicles (20 of them — G-Class, Wrangler, Rivian R1S…)
  are stored ONCE under their canonical subcategory and tagged into the
  other (`cat.subcategories` in the manifest; `cat.gallery` stays the
  deduped flattened union). The master checklist is
  `dreamboard-ride-top25-lists-RECONCILED-20261119.md` in the presentation
  goal files. **Production model (Rob, 19 Nov): the final images are
  AI-CREATED, split three ways — Gemini: Sports / Luxury SUVs /
  Convertibles / Electric; ChatGPT: Trucks / Family / Motorcycles / RVs;
  Muse: Classics / Muscle / Off-Road / Boats & Aviation.** The photos
  currently on disk are interim placeholders (stock photos collected
  before the switch; Family slots 11 and 16–25 are labeled "IMAGE COMING"
  slates). To land an AI drop, run
  `python3 tools/intake-ride-drops.py <folder-of-images>`: it reads the
  briefs' file naming (`<list>-<NN>-<vehicle>.jpg`), normalizes each image
  (≤1000px long edge, q80 JPEG), and writes it over the matching slot file
  in `assets/dreamboard/ride/<sub>/` — no manifest change needed; re-run
  `tools/audit-galleries.py` and `node tools/test-headless.js` after a
  drop.
- **CTA** — `cta.urlTemplate` is a placeholder format
  (`https://thewayoutlife.com/enroll?ref={ref}`) until the real per-member
  enrollment link format is supplied.
- **End screen** — a recap *skeleton*: Modules 8 (Step 3) and 9 (close +
  Income Disclosure) are not yet in the manifest because the v31 section
  files end at the Step 3 hand-off. When their interaction-delimited section
  files land, append them to `sections` and the recap/CTA flow already
  handles the rest. The Income Disclosure must be a dwell-until-dismissed
  screen when it is added (compliance surface).

**Known v1 simplifications:**

- The section files (now the v34 film's) still contain the film's own
  burned-in silent card holds at their tails; the overlay fires just before
  them, but a frame or two of the film card can flash, and I-00's burned
  inline card still plays inside Segment 1 after the overlay resumes. The
  film's own Dream Board card (in s10) also still shows the film's "I
  DECIDE" title — the player's overlay replaces it with the settled board
  title, but the card itself is a film-side artifact.
- Options "light up in turn" is a visual pass only; recorded narration
  speaking each question/option in sync is a later phase.
- No resume-where-you-left-off yet (v1.5 in the research plan); a reopened
  link starts a fresh session (the log keeps every session).
- Validation lines for I-00/I-01/I-02 are the current DRAFTS from the
  response-lines file — Rob's markup still applies when he edits them;
  they're data in the manifest, so edits need no code change.

## Swapping in new section files (e.g., the v33 film)

1. Cut the new film into interaction-delimited section files (same method as
   `~/workspace/your_files/v31-sections/INDEX.md`).
2. Drop the files into `media/` (replace the symlinks, or copy real files),
   keeping the `sNN.mp4` names — or point each section's `file` in
   `manifest.json` at new names.
3. If a card hold changed length, update that interaction's
   `secondsBeforeEnd` to match the new hold; if an interaction moved
   mid-section, switch its `timing` to `{ "mode": "at", "atSeconds": … }`.
4. Run `python3 tools/sync-manifest.py`, then `node tools/test-headless.js`.

No player code changes are needed for a media swap.

## Phone preview status (19 Nov 2026)

The player folder was served over local HTTP and every resource the player
references returned 200 (414 URLs: pages, manifest, all 11 section videos,
the 6 I-04 audio clips, and all 392 Dream Board images). All 11 v34 section
files pass a full ffmpeg decode with zero errors. The CSS and shell were
audited statically at phone width (390px): viewport meta is correct, every
container is fluid with `clamp()` type, and the only fixed width is the
110px calculator input inside a flexible row — no overflow defects found.
A live rendered walk in a real browser at 390×844 is still outstanding:
the only Chromium on this machine is the platform-managed browser binary,
which refuses direct launch (it requires the browser service's WebGL
domain policy and task binding), so the rendered-layout check, real video
playback, and the canvas export downloads still need one pass in a normal
browser before deployment. The export code loads only same-origin images,
so over http it should not taint the canvas.

## Brand

Prezi blue system, no gold: gradient **#3377F4 → #2456D8**, Royal Navy
**#0F2D5F**, Slate Panel **#1B2C3E**, Cool White **#F5F6F8**, problem red
**#CD362F**, wealth green **#5DB44A → #3E7C22**; Montserrat, extra-bold
italic headlines with exactly one word in blue. Brand names appear only as
the official lockup artwork in `assets/brand/` — never as styled text.

## Player v3 — Cut C sectioning + FAQ library (27 Nov 2026)

- Film: Cut C of the v48 master (22:43.5), planned as **8 sections, each
  strictly under 5 minutes**, encoded from the master lineage at the player
  spec (1280×720/30, H.264 High/yuv420p, AAC 128k). The film's burned-in
  Jar-lids card span is dropped from the player media (the I-04 overlay
  replaces it), so the player film runs ≈22:41.9.
- Interactions: exactly five, in order — I-01 belief (end of s01), I-04 Jar
  lids (end of s02), I-09 Royal Calculator (end of s03), I-10 Dream Board
  (end of s04), I-11 blue/red fork (end of s07; the closing tail is s08).
  **I-07 (Tap 1) is removed** — retired by Rob 27 Nov 2026; no trace remains
  in the flow, the capture payload, or the event names.
- FAQ library wired in: blue path → recap readback → FAQ landing (Revision 3
  text) → category menu under "GO DEEPER — PICK YOUR QUESTION" → entries play
  in-player with watched ticks; a persistent "I'M READY — GET STARTED" button
  on the landing, menu, and every entry routes to the same enrollment screen
  as the red path. 16 built videos in categories A/B/D; Category C (Meet the
  Community) stays hidden until a video exists. The Orrin video ships as a
  web re-encode (55.3 MB) — the 115 MB master exceeds GitHub's file limit.
- **MEDIA HOLD:** section encodes wait for the fixed Cut C build (narration
  defect flagged by Rob right after the college sequence). Section
  boundaries in the manifest are the plan measured on Cut C and must be
  re-measured on the fixed file before encoding. Deploy/push also held.
- Tests: `tools/test-player-update-20261125.js`,
  `tools/test-headless-v40-red.js`, `tools/test-callback-branches.js` — all
  adapted to the 8-section / 5-interaction flow and extended with an FAQ
  library scenario; all pass. Full detail:
  `~/workspace/goals/royal-starfish-idecide-style-presentation/hidden_files/player-v3-build-log-20261127.md`.
