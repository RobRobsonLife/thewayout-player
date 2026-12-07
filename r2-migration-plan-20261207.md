# R2 Media Migration Plan — The Way Out Player (7 Dec 2026)

**Direction (Rob):** the player repo is over GitHub Pages' size limit because all film/FAQ/clip
media lives in git. Throw away what's unneeded; store the rest somewhere else.
**Plan:** move the live media to **Cloudflare R2** on Rob's account
(`d82858f1953209f01297442ef89913d9`), served through a small Worker on `workers.dev`
(no DNS changes — thewayoutlife.com DNS stays on GoDaddy). The repo keeps only code +
manifests, so Pages builds stay small forever.

**Status: DESIGN + PREP COMPLETE. No Cloudflare writes have been made.**
Execution waits for Rob's API token (see §6 blocker).

---

## 1. Inventory — the live-referenced media set

Method: parsed the manifest at repo HEAD (commit `7827b449`, fetched via the GitHub API —
HEAD is ahead of the stale served site), extracted every media reference (section `file`s,
FAQ `file`s, gallery `file`/`clip`s, interaction `audio`, the `dreamNameClips` and
`senderSwap` bank bases), and intersected with the HEAD tree. Every referenced file was
then verified present in the local deploy folder with a byte-size identical to its HEAD
blob — **965/965 OK**, so the local folder is a ready upload source.

| Category | Files | Size | Resolved via |
|---|---:|---:|---|
| Film sections (`media/s0X-*.mp4`) | 7 | 144.2 MB | `presentation.mediaBase` |
| FAQ videos (`media/faq/*.mp4`) | 28 | 504.5 MB | `presentation.mediaBase` |
| Dream Board clips (`assets/dreamboard/clips/`) | 127 | 571.1 MB | I-10 `clipBase` |
| Dream Board stills (`assets/dreamboard/**`) | 428 | 40.9 MB | manifest gallery `file`s |
| Dream-name bank (`assets/dreamname/`) | 334 | 11.0 MB | `dreamNameClips.base` |
| Interaction audio (`assets/audio/`, manifest-driven) | 29 | 6.7 MB | manifest `audio` fields |
| Sender bank (`assets/sender/`) | 9 | 0.1 MB | `senderSwap.clipBase` |
| Brand (`assets/brand/`) | 3 | 0.6 MB | **stays on Pages** (§3) |
| **TOTAL referenced** | **965** | **1,279.1 MB** | |
| **Migration set (excl. brand)** | **962** | **1,278.5 MB** | |

Current film set at HEAD: s01-v5 · s02-v2 · s03-v4 · s04-v8.2 · s05-v8.1 · s06-v12 ·
s07-v6.1.1. FAQ library at HEAD: 28 entries.

**Referenced-but-missing: NONE.** The only unmatched manifest strings are four runtime
templates — `assets/dreamname/ride-{pickId}.mp3`, `home-{pickId}.mp3`,
`home-mid-{pickId}.mp3`, `assets/sender/sender-{ref}-aria.mp3` — which the player expands
at runtime into files that are all present in the two banks above.

**Not part of this migration (already external):** the spoken-name clips
(3,132 names × 8 clip types) already live on a separate host
(`robrobsonlife.github.io/thewayout-clips/`, wired via `presentation.spokenNames`) —
proof the player already plays cross-origin clips without issue.

### Present but unreferenced — for the slimming crew

Still at HEAD (delete from repo; **34.5 MB**):
- `media/faq/faq-p1-no-time-v1-20261127.mp4` (12.67 MB), `faq-p3-not-a-salesman-v1-20261127.mp4`
  (7.46 MB), `faq-p4-know-anybody-v1-20261127.mp4` (5.53 MB), `faq-p6-tried-before-v1-20261127.mp4`
  (6.42 MB) — v1 builds superseded by the v2 files the manifest now points to.
- 22 superseded ride stills (2.4 MB total): `assets/dreamboard/ride/ride-01.jpg` …
  `ride-12.jpg` and `assets/dreamboard/ride/boats/boats-01.jpg` … `boats-10.jpg`
  (replaced by the categorized ride galleries).

NOT unreferenced (do not delete): the 6 fonts (CSS `../fonts/`), `og-way-out.png` +
`way-out-jar.svg` (index.html), and 7 code-literal mp3s in `assets/audio/`
(`board-arrive-{escape,home,ride,legacy}.mp3`, `board-open-generic.mp3`,
`board-open-howto.mp3`, `close-dreamline-generic.mp3`) — referenced from player.js
literals, and they stay on Pages under this plan (§3).

Local-folder only (not at HEAD, never migrate): a further ~865 MB in the local deploy
folder — 32 superseded section files (600.7 MB), 22 superseded FAQ files (194.0 MB),
45 `.wav` audio masters (68.1 MB), 22 stills (2.4 MB). These are already out of the repo;
some `.wav`s are the only local masters, so local deletion is a separate decision — this
plan does not delete anything.

HEAD tree today: 1,031 blobs / 1,316.2 MB. After this migration + the slimming list:
**~2.5 MB** (code, manifests, CSS, fonts, brand, 7 literal mp3s, README).

---

## 2. Serving design

- **Bucket:** `thewayout-media` (R2, Rob's account). Object keys mirror repo paths
  exactly (`media/s01-v5.mp4`, `assets/dreamboard/clips/…`), so the player change is a
  pure prefix swap and rollback is a manifest restore.
- **Public access: a dedicated Worker** (e.g. `thewayout-media`, served at
  `https://thewayout-media.thewayoutlife.workers.dev/`) with an R2 binding that serves
  GET/HEAD from the bucket. Chosen over the `r2.dev` public URL because r2.dev is
  rate-limited and documented as not for production; the Worker gives full control of
  the headers below and egress from Workers/R2 is free. No DNS records change anywhere.
  (Interim fallback if the Worker step snags: enable the bucket's r2.dev URL, repoint
  there, swap to the Worker later — the manifest makes it a one-line change.)
- **Range requests (required for film seeking / resume / forward-limit):** the Worker
  passes the request's `Range` header into the R2 `get()` call and answers `206` with
  `Content-Range` / `Accept-Ranges: bytes` (the standard Cloudflare R2-from-Worker
  pattern). R2 itself stores/serves ranges natively. Verified explicitly in the test
  phase (§5, step 4) with a real seek, not just playback start.
- **CORS:** media is loaded by `<video>`/`<audio>`/`<img>` elements, which play
  cross-origin without CORS; but the Worker still returns
  `Access-Control-Allow-Origin: *` (public content, no credentials) so any `fetch()`
  use and future tooling works. Do NOT add `crossorigin` attributes in the player —
  no code needs it, and element playback is unaffected either way.
- **Caching:** `Cache-Control: public, max-age=31536000, immutable` — every media
  filename in this project is versioned (`s01-v5`, `faq-…-v2-20261207`), so a name's
  bytes never change; new content always arrives under a new name.
- **Service worker / buffering pool (B66):** the player itself registers no service
  worker (the SW in the wider system belongs to the CRM, a different origin), so
  nothing intercepts these requests. The B66 3-element pool only assigns `.src` and
  calls `load()`/`play()` — cross-origin URLs behave identically; the drive phase
  re-runs the B66 suite plus the interaction suites against R2 URLs to prove it.
- **Cost:** the set is 1.28 GB — inside R2's free tier (10 GB storage); Worker serving
  of R2 objects has no egress fees.

## 3. Exact player changes (data-only — no player.js edits)

All media addressing already flows through manifest values, so the migration is a
**manifest rewrite**, applied to `manifest.json` and then regenerated into
`assets/js/manifest-fallback.js` with the existing tool (`python3 tools/sync-manifest.py`):

1. `presentation.mediaBase`: `"media/"` →
   `"https://thewayout-media.thewayoutlife.workers.dev/media/"`
   (one value repoints all 7 sections + 28 FAQ videos — player.js `mediaUrl()` and the
   FAQ player both build from it).
2. I-10 `clipBase`: `"assets/dreamboard/clips/"` → Worker base + same suffix.
3. I-10 `dreamNameClips.base`: `"assets/dreamname/"` → Worker base + same suffix.
4. `personalization.senderSwap.clipBase`: `"assets/sender/"` → Worker base + same suffix.
5. Every remaining literal `assets/…` media string in the manifest (gallery stills,
   interaction audio, dream-name clip entries) gets the Worker base prefixed, path
   unchanged. A small script does this mechanically over the parsed JSON (only string
   values ending in a media extension and starting with `assets/`), so nothing is
   hand-typed.

**Stays on Pages (unchanged):** `index.html`, `assets/js/player.js`, CSS, the 6 fonts,
brand files, and the 7 player.js-literal mp3s in `assets/audio/` (0.41 MB total) —
player.js addresses those by relative literal, and leaving them keeps this a
zero-code-change migration. (Optional later cleanup: prefix those literals too and
move the last 0.4 MB; not needed for Pages health.)

Rollback = push the pre-migration manifest pair again; R2 objects stay put, nothing
breaks.

## 4. Upload manifest

Ready to execute: **`r2-upload-manifest-20261207.csv`** (same folder as this plan) —
962 rows: `source_path` (relative to the deploy folder), `size_bytes`, `category`,
`r2_key` (= source path unchanged). Total 1,278.5 MB. Upload sources are the local
deploy-folder files, verified byte-size-identical to HEAD blobs (§1).

## 5. Execution sequence (when the token lands)

1. **Permission check:** verify the token (§6); enable R2 on the account if never used
   (one-time opt-in — API if possible, otherwise Rob clicks it once in the dashboard).
2. Create bucket `thewayout-media`; create + deploy the media Worker (R2 binding,
   Range/CORS/cache behavior per §2). Smoke-test with one small object.
3. Upload all 962 objects from the CSV (R2 REST API with the token; single-part PUTs —
   largest file is ~64 MB, far under limits). Verify: object count + per-category byte
   totals against the CSV; spot-check ETags (= MD5 for single-part uploads) on the 7
   section files and the 5 largest FAQs.
4. **Test copy:** copy the deploy folder to a scratch dir, apply the §3 rewrite, serve
   locally, and drive-verify against R2 URLs: full playback start on all 7 sections,
   a mid-film **seek** (Range proof), interactions 11/11, B66 pool suite, Dream Board
   drive (stills + clips + dream-name chain), FAQ open + play, sender-swap clip.
5. **Repoint push:** apply the same rewrite to the real `manifest.json`, regenerate the
   fallback, push via the normal gh_push flow (code-only push, small). Verify the
   served site plays from R2 (network check on the live page).
6. **Tree cleanup (follow-up commit, only after step 5 verifies live):** delete the
   migrated media + the §1 slimming list from the repo tree; confirm the Pages build
   succeeds and the tree is ~2.5 MB.
   Note: deleting from the tree fixes Pages (it builds from the tree). The old blobs
   remain in git *history* — rewriting history is a separate, optional decision for
   Rob, not part of this plan.

## 6. BLOCKER — the token needs an R2 permission

Rob's token is being created with **Workers Scripts Edit + D1 Edit**. Neither covers R2.
Before execution, the token must also carry:

- **Account → Workers R2 Storage → Edit** (dashboard label: "Workers R2 Storage Write")

That one addition covers bucket creation + object upload. Workers Scripts Edit (already
on the token) covers deploying the media Worker. If the token arrives without the R2
permission, add it in the Cloudflare dashboard (My Profile → API Tokens → the token →
Edit) — no new token needed. No Cloudflare writes for this migration go through the
connector, so no approval taps are involved once the token is connected.

---

*Prepared 7 Dec 2026. Companion file: `r2-upload-manifest-20261207.csv` (962 objects,
1,278.5 MB). Nothing has been uploaded, created, or deleted.*
