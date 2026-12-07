# Belief validation killed unheard — fix log (7 Dec 2026, launch day)

**Rob's device report (06:10):** at the first interaction (belief, end of
Section 1) he answered "Yes, I do" and Aria's validation did NOT play — the
film went straight into Section 2.

## Reproduction (rig, tools harness pattern — /tmp/test-belief-repro.js)
- Normal clip: card waits, proceeds ~0.8s after the 6.9s clip ends (7.4s). ✓
- Phone-like SLOW clip (play() requested, nothing sounds for 6.5s — a cold
  fetch): PRE-FIX the card proceeded at **5,322ms** and the response clip was
  stopped at currentTime=0, never heard; film playing. Exactly Rob's report.
- Assets ruled out: live i01-yes_i_do.mp3 / i01-not_anymore.mp3 are intact
  (6.93s / 6.25s, mean −24 dB), byte-identical local↔live; manifest +
  fallback wiring identical live↔local; live player.js was byte-identical
  to local pre-fix.

## Root cause
`armAutoContinue`'s ~5s "no narration ever plays" fallback cannot tell a
clip that will never sound from one that is merely still loading. The
interaction response clips are NOT prefetched (only the spoken-name clips
are), so on a phone the validation clip is a cold fetch; if it reaches
first sound after the 5s mark, the watcher proceeds and
`closeCardAndProceed` → `stopNarration()` kills the clip unheard.

## Fix (assets/js/player.js only)
- `playNarration` records failure of the CURRENT clip (element 'error'
  event / rejected play() promise, token+element guarded) in the new
  `narrationFailed` flag; `stopNarration` resets it.
- `armAutoContinue`: the ~5s no-narration exit now fires only when no
  live clip is pending (`pending = clip exists && !ended && !failed`).
  A pending clip gets until the existing 55s hard cap; a failed clip
  still proceeds at ~5s. Same watcher serves belief, Jar lids, the fork,
  and the calculator readback (line ~4757).

## Post-fix rig verification
- slow: clip plays out (starts 6.5s, ends 13.4s); card proceeds 14,206ms. ✓
- error (clip fails at +1s): proceeds 5,308ms — no 55s trap. ✓
- normal yes_i_do: 7,698ms (unchanged). ✓ not_anymore: 7,384ms. ✓

## Regressions
- drive-interactions (puppeteer): **11/11 PASS**
- test-audio-focus: PASS · test-b66-pool: PASS · test-b43-calc-skip: PASS ·
  test-b55-calc-card: PASS
- test-b31-spoken: same 2 pre-existing failures as pre-fix (prefetch count
  — the bank's 8th clip type), unchanged.
- test-headless-v40 / -red / test-b40-card-safety / test-b41-leadin-board:
  fail IDENTICALLY on the pristine pre-fix player (verified by swap-back
  run) — pre-existing stale suites, not regressions.
