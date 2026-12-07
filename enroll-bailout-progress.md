# Enroll-screen bailout link — build record (6 Dec 2026, late)

**Rob's direction (23:55, with his screen video):** a viewer who reaches the
enrollment/registration page and isn't ready has no way back. Add a bailout —
small, not prevalent — like the "Read the full Income Disclosure Statement"
link — that takes them to more information (the FAQ page).

## What was built

- **Placement:** on `#screen-enroll`, directly UNDER the Income Disclosure
  link and directly ABOVE the big blue "Enroll as a LIFE Member Business
  Owner" button. Its own `<p><a id="enroll-more-info" href="#"></a></p>` in
  index.html, mirroring the IDS link's markup exactly.
- **Treatment:** shares the IDS link's CSS rule — player.css now reads
  `#enroll-ids-link, #enroll-more-info { color: var(--brand-light, #9DBEFF);
  font-weight: 700; }`. Plain small text link, transparent background, no
  button classes — nothing that competes with the enroll button.
- **Text:** "Not ready yet? Get more information" — Muse's wording (Rob
  didn't dictate exact words), stored as `enrollmentScreen.moreInfoLabel`
  in manifest.json with a `moreInfoFlag` marking it FLAGGED for Rob's
  markup. renderEnrollment sets the label from the manifest (fallback to
  the same string if the field is absent).
- **Destination:** the player's own FAQ library — the click calls the
  existing `openFaq()` (wired once in boot, null-guarded, logs
  `enroll_more_info`), the exact entry point the blue fork branch, the
  in-player FAQ button, and the CRM FAQ door (`?view=faq`) all use. No URL
  invented; the FAQ layer is fully live in the current build (16 entries
  rendered in the drive). Viewer context (name/ref/refphone) is session
  state, so it rides along untouched — the FAQ landing greets the viewer
  by name and shows their sender line, and the enroll screen the library
  returns to still carries their number and the ref'd enroll href.
- **Round trip:** enroll screen → bailout link → FAQ library → the
  library's "Get Started" button (`faqGetStarted`) → `renderEnrollment()`
  + enrollment screen again, bailout link present, enroll button intact.
  (The library's other exit restarts the presentation from Section 1 —
  pre-existing behaviour, unchanged.)

## Files changed (5, everything else pinned to HEAD via base_tree)

- `index.html` — the link element.
- `assets/js/player.js` — renderEnrollment sets the label; one boot-wired
  click handler (`enroll_more_info` event + `openFaq()`).
- `assets/css/player.css` — the shared link rule.
- `manifest.json` — `enrollmentScreen.moreInfoLabel` + `moreInfoFlag` +
  buildNote.
- `assets/js/manifest-fallback.js` — regenerated via tools/sync-manifest.py.

## Push

- Base: live HEAD `753f580c` (readback trim push). All five base blobs
  verified identical to the local build base before pushing.
- **Pushed: commit `be387f424514b1886c1e2df467dd3d9f49ee30f1`**, parented
  directly on `753f580c` (wrapper ~/workspace/tmp-scratch/push-enroll-bailout.py).
  Tree diff old-vs-new HEAD = exactly the five intended paths.
- Note: the Pages build for `753f580c` ERRORED ("Page build failed"), so
  until this push the live site still served `d282ef5a`. The build for
  `be387f42` completed ("built"), so the live site now serves this commit —
  which contains the readback changes too, since it parents on `753f580c`.

## Verification

- New drive `board-drive/drive-enroll-bailout.js`: **26/26 passed** at
  1440×900 and 390×844 — screen renders; link text exact; font-size and
  color identical to the IDS link (16px, rgb(157,190,255)); not a button
  (transparent bg, no .btn); geometry: IDS bottom 1023 → link 1045–1064 →
  enroll button top 1086 (desktop; phone 1233 → 1251–1270 → 1288); enroll
  button text + href intact (https://www.lifeguardswayout.com/enroll/Rob-Robson
  on the test link); "Due today — $139.00" intact; viewer's calc line shows
  their number ($137 / $1,644); click opens the FAQ library (16 entries,
  "GO DEEPER — PICK YOUR QUESTION"); Get Started round-trips back to the
  enrollment screen with the link still present.
  Screenshots: `board-drive/shots-bailout/` (enroll + FAQ, both widths) +
  report.json.
- Regressions: `board-drive/drive-interactions.js` **11/11**;
  `tools/test-b66-pool.js` **all passed**; `test-b42-faq-link`,
  `test-b46-faq-top-buttons`, `test-faq-door`, `test-b43-enroll-link` all pass.
- **Served verification:** after the Pages build finished, all five files
  serve byte-identical to the pushed build (MD5 — index.html
  `ddb17151d0c448068defe2cf9bd28719`, player.js
  `e140c79bb38e92437333a9306ad608bf`, player.css
  `b8a0d06fe9a152d6895118f2daca459d`, manifest.json
  `1b6c6b413460e80d6b2b5e768fd312a4`, manifest-fallback.js
  `4ecae794fbcfa6acbc5f649e2d27cb97`), and the served HTML/manifest contain
  the new link id and label. A live-browser drive from this sandbox is not
  possible (headless Chrome cannot tunnel out: ERR_TUNNEL_CONNECTION_FAILED —
  same limitation the B67 crew recorded); the served bytes are the exact
  files that passed the full local drive above.
