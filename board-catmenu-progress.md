# B67 — Dream Board category dropdown (Rob, 6 Dec 2026, ~23:38 MST)

Rob, from his own use on his Mac (photo sent in chat): on The Ride step the
subcategory pill strip across the top (Sports Cars · Luxury SUVs · Trucks ·
Classic Cars · Convertibles · Motorcycles · Family Haulers · Off-Road
Vehicles · …) would not scroll right, so the later types — boats and
airplanes among them — were unreachable; and the pills were not obvious
enough as a control. His prescription: ONE drop-down menu at the top, click
it and it shows all the types; same for houses if they have types.

## What changed (player.js + player.css only)

- The `.b2-chips` subcategory strip in `renderStep()` is REPLACED by a
  category dropdown (`.b2-catmenu`), rendered for any subject whose data
  carries subcategories — today that is Ride only (see data counts below):
  - Button: a 48px full-width slate bar, azure-ringed, "Type:" label in
    light blue + the current type in bold white + ▾. `aria-haspopup`,
    `aria-expanded` tracked.
  - Panel: slate sheet under the bar listing EVERY type in the data, each
    row 48px with the type name and its dream count; the current type
    wears the azure tint + ✓ chip the subject sheet uses. The panel
    scrolls internally and its height is capped
    (`max(160px, min(600px, calc(100% - 240px)))`) so it can never reach
    the pinned Choose/Skip row.
  - Picking a row calls the existing `setSubcategory()` — the same jump
    the chips made (gallery lands on that type's first dream, or the
    viewer's existing pick in it) — and closes the panel. A dim backdrop
    takes any other tap and closes it; the button toggles; Escape closes.
  - Zero layout height, as the chips were; the position counter steps
    below the bar (top 110px in the picking step, was 56px below the
    chip row). The idle-escape dock shift (54→98px) is mirrored for the
    menu and its panel.
- The `.b2-chips` CSS rules remain in the stylesheet (unrendered by the
  picking step; older board surfaces share the file). No other subject,
  control, or behavior changed: full-bleed photo, per-subject instruction
  line, headline + tap-to-edit, Choose/Skip pinned row, "More rides →"
  arrow label, subject selector pill, play/pause + Menu row all as before.

## Category counts (verified against manifest.json, I-10)

- calendar: 42 dreams, 0 subcategories — no dropdown (nothing to choose)
- escape: 44 dreams, 0 subcategories — no dropdown
- home: 30 dreams, 0 subcategories — no dropdown (Home Base has no type
  sets in the data; if house types are ever added as subcategories, the
  same dropdown renders automatically)
- ride: 270 dreams, **12 subcategories** — dropdown: Sports Cars 25 ·
  Luxury SUVs 25 · Trucks 25 · Classic Cars 25 · Convertibles 25 ·
  Motorcycles 25 · Family Haulers 25 · Off-Road Vehicles 25 ·
  Muscle Cars 25 · Electric Cars 25 · RVs & Campers 25 ·
  Boats & Aviation 15
- legacy: 42 dreams, 0 subcategories — no dropdown

## Verification (local, pre-push)

- New drive `board-drive/drive-catmenu.js`: **54/54 passed** at 1440×900
  (Rob's Mac case) and 390×844 — chip strip absent; button present, 48px,
  labelled "Type: Sports Cars"; panel lists all 12 types in data order
  with matching counts; panel bottom stays above the Choose/Skip row
  (desktop 679 vs 747; phone 630 vs 698); selecting Classic Cars /
  Sports Cars / Motorcycles / Boats & Aviation each closes the panel,
  updates the button, and lands the gallery on that type's first dream
  ("1 of 25" / "1 of 15"); backdrop tap, button toggle, and Escape all
  close it; Home Base renders no dropdown; the board completes
  end-to-end to the arrangement step at both widths.
  Screenshots: `board-drive/shots-catmenu/` (open menu at both widths,
  Boats & Aviation landed, finished board).
- Regressions: `board-drive/drive-interactions.js` **11/11**;
  `board-drive/drive-guidance.js` **22/22**; `tools/test-b66-pool.js`
  **all passed**. `tools/test-headless-v40.js` / `-red.js` fail
  identically on the pre-change baseline (verified by swap-back) —
  pre-existing staleness, untouched by this change.

## Push

- Base: live HEAD `36156d34` (local player.js `51b2c571…` / player.css
  `3a8b6f4b…` blob-identical to live at build start). Only
  `assets/js/player.js` + `assets/css/player.css` change; everything
  else pinned to the HEAD tree via base_tree.
- **Pushed: commit `d282ef5a0e7edcf56688992e42548f3906920ecd`, parented
  directly on `36156d34`.** Tree diff old-vs-new HEAD = exactly the two
  intended paths.
- **Served verification:** after the Pages build finished, the live
  site serves both files byte-identical to the pushed build —
  player.js MD5 `67d6f04008012e143388b3a8fa2555ac`, player.css MD5
  `5feccd115c37f51a5029cec74157c9d5` (matching local). A live-browser
  drive from this sandbox is not possible (headless Chrome cannot
  tunnel out: ERR_TUNNEL_CONNECTION_FAILED); the served bytes are the
  exact files that passed the full local drive above.
