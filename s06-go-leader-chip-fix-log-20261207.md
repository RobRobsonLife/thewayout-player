# S06 GO LEADER NAME CHIP — move + full-slide hold (7 Dec 2026, Rob)

Rob's photo of the live player (Mac, viewer "John"): on the Go Leader
slide a black name chip sat mid-figure, covering the top of the
"Team 2" label, and it was only there for a split second. Rob LIKES
the viewer's name appearing as the leader on this slide — keep the
feature; move the chip up beside the leader figure's head and hold
it for the slide's entire on-screen span.

## BEFORE (implementation as found, before this change)

There was NO dedicated Go Leader chip. The chip Rob saw was the
team-2 beat's viewer cover bleeding onto the slide:

- Beat: `{ id: "team-2", sec: "s06", from: 65.74, to: 76.88, chips: teamCovers() }`
  (assets/js/player.js, chipBeatData()).
- teamCovers() chip: `C(53.9, 48.3, 12.0, 3.7, V1, { bg: "#0D1F39",
  fs: 2.9, weight: 800, italic: true, upper: true, pad: 0.4,
  maxChars: 10 })` — authored for the CHAIN diagram's baked YOU
  (ink x 54.92–58.67% / y 49.17–51.11% on the navy chain frames,
  6 Dec doubling fix). Fallback: V1 = viewer's first name, or
  "You" → painted "YOU" when no name is in state.
- The Go Leader slide's true span, frame-measured on the served
  media (media/s06-v12.mp4, 30fps, brightness-classified frame
  grabs): first slide frame 2288, last slide frame 2924 →
  **76.267–97.500**. The old beat therefore overhung the slide by
  76.267→76.88 = 0.61s — Rob's "split second" — painting the name
  at y 48.3–52.0%, x 53.9–65.9% across the slide's "Team 2" label
  (label ink ≈ x 58–68% / y 48.6–52% at the slide's opening zoom).

## AFTER

- team-2 beat now ends at 76.267 (the chain diagram's last frame
  is 2287): its YOU cover leaves with the picture it belongs to.
- New beat `go-leader`, s06 **76.267–97.500** (arrives and leaves
  with the slide), one chip: the viewer's first name (same V1
  source, same "YOU" fallback), in the house name-chip treatment
  of the diagram labels (navy #0D1F39 tag, white, 800 italic,
  uppercase, pad 0.4, maxChars shrink-to-fit).
- Position: `C(54.5, 38.6, 13.5, 3.7, …, fs 3.0, maxChars 11)`.
  Leader figure's head, pixel-measured on slide frames at 76.3 /
  85 / 97s: centre x ≈ 50.5%, right edge ≈ 53.7%, head band
  y ≈ 35.4–47.4% (head + shoulders; centre ≈ 40–42.5%). The chip
  starts 0.8% right of the head's edge and centres vertically on
  the head (38.6–42.3%). It covers only the slide's white ground
  at every zoom state of the slide's slow push-in; "Team 2"
  (y ≥ 48.6%) and the figure's connector lines (y ≥ ~48% at that
  x) stay fully clear. Long names shrink via maxChars 11 instead
  of clipping (box w 13.5 ends at x 68.0, still clear of the PV
  table at x ≈ 79%).

## Verification (7 Dec 2026)

- New drive `board-drive/drive-goleader.js` — ALL CHECKS PASS
  (report + composed screenshots in `board-drive/shots-goleader/`):
  - name=Rob: chain cover intact at 76.1 (old spot, on its own
    picture); go-leader chip present at 76.5 / 86 / 97.2 at exactly
    x 54.5 / y 38.6 / w 13.5 / h 3.7; chip bottom 42.3 — clear of
    the Team 2 label band (starts 48.6); NO chips at 97.6 (leaves
    with the slide). Screenshots show ROB beside the head, "Team 2"
    fully readable, at start/mid/end zoom states.
  - name=Christopher: CHRISTOPHER at the head at 76.5 / 86 / 97.2,
    fits its box (scrollWidth ≤ clientWidth, not clipped).
  - No name: fallback chip reads YOU beside the head (unchanged
    fallback behavior).
- drive-interactions: 11/11. test-b66-pool: ALL PASSED.
- test-b39-demo: chain-B assertions all pass; its 17 failures
  (maria-activity window, s07 stack scene, no-result dyn chips)
  are byte-identical when run against the pre-change HEAD
  player.js — pre-existing staleness, untouched by this change.

## Push

- player.js only (manifests untouched — no pointers changed).
  Commit **db06279b21f32e34ee8cb35af2e3ec29ceac355a**, parented on
  live HEAD be387f42; local player.js blob a1dbb69a == uploaded
  blob; diff vs HEAD was exactly the two edits above.
- The next push (S07 TYPICAL BOARD, e5bf8d57) parented directly on
  db06279b and its player.js was re-read from the API: go-leader
  beat, goLeaderChips() and the 76.267 team-2 end are all present
  in the current live tip. (Direct github.io byte fetch from this
  sandbox failed on the network, as before; verification is blob
  identity against the bytes that passed the full local drive.)
