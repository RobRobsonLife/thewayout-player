window.PLAYER_MANIFEST = {
  "manifestVersion": 2,
  "buildNote": "FAQ RESTRUCTURE (20 Dec 2026): Rob's ruling — the FAQ library opens on 'Is This Legit?' (the Pyramid film first); the former first category 'Why the Old Plan Stopped Working' moves last, retitled 'Economic Realities', with the Occupation Calculator highlighted at its head (46 careers vs the $133,000 line). Category letters reassigned to position. No film changes. Prior: B120 (20 Dec 2026): STAGED-BATCH LIVE SHIP — Rob watched the staging player (B116 + B119 state) and ruled it ready: 'I think it's ready to ship there's a few small edits but nothing structurally so let's ship what we have.' Promoted from staging as a deliberate merge onto the B118 live manifest (NOT a staging-manifest copy — staging sits on a stale base): (1) player.js = the staging build, MD5 8e2a498b9e65d07f22e67a60cb21bd4e — B111 landscape S7 variants + Dream Board generic lead-in, B112 NO-path close redesign, B113 Dream Board chain on the spoken element with per-clip retry, B114 first-start standby prime, B115 gate guard + frame-settled swaps + insertShift beat translation, B116 frame-gated un-mute and Dream Board canplay gating, the Randy Go Leader name-chip fix (portrait fs 2.05 / maxChars 4), and the SPOKEN_OVERRIDES block exactly as staged (Orrin's Aria lead_belief / lead_faq / lead_recap served from this player's own clips/ assets; the bank-wide Aria conversion of those three clip types remains a separate, unshipped decision). (2) player.css = the staging build (adds the Randy portrait RLAA scale fix only). (3) index.html = the staging build (adds the muted attribute on #video-main, the B114 cold-start fix). (4) Section 7 = the v14 batch (see sections[6] buildNote): EN v14 base + 9 portrait + 9 landscape variant films, insertShift declared, B112 fork NO-path redesign; CA/ES S7 films and Spanish fork text UNCHANGED (live B103/B105 state). (5) Section 4 = the Randy Brady-caption films (s04-listeningfix-20261219.mp4 + portrait): the burned caption now reads 'THAT LISTENING TO' — Brady says 'listening' (Rob's 19 Dec ruling); same cut, audio bit-identical, only the caption window re-rendered. NOTE: the current staging manifest had lost these pointers in a 19 Dec manifest overwrite (the same reversion that dropped the Go Leader chip fix, which was restored in player.js only); the fixed films were verified in R2 by MD5 and frame check and are promoted per the batch scope. CA watches the EN S4 film, so Canada inherits the caption fix. (6) Section 3 portrait = the B119 bitrate-capped re-encode of the v5 cut (portrait/s03-portrait-v5-capped-20261220.mp4, peak 8.1 Mbps, audio bit-identical to v5): the v5 encode's 43 Mbps spike at the cash beat froze Rob's staging watch and looped the stall recovery; content verified the same cut as the live B88 portrait (SSIM >= 0.996 every second, durations 200.978 vs 200.981). Landscape S3 keeps the live B88 film. (7) Calculator read (I-09) is now one Aria voice end to end: assets/audio/i09-opener.mp3 and i09-readback-bridge.mp3 on the media worker replaced with the staged Aria re-renders (the calc/board fix, 19 Dec); the manifest's worker URLs are unchanged. (8) New player assets added: assets/audio/board-open-intro.mp3 and assets/audio/lead-dreamboard-generic.mp3 (Dream Board introduction chain), clips/names/orrin/lead_{belief,faq,recap}.mp3. PRESERVED LIVE-ONLY STATE (staging predates it): FAQ i1 EN v12 (B118) and CA v5 (B117); Section 1 counter films (B95/B105); Section 2 and Section 5 films (live B88 / orrinfreeze are newer than staging's copies); S7 CA/ES films; all hook/personalization content. The YES-card card-free S7 films are NOT in this ship (separate gate, still pending Rob's go). Rollback: restore the B118 manifest + fallback and the B118 player.js/player.css/index.html from the repo history, and the two original i09 clips (saved in the ship work folder); every film object referenced by the old manifest is untouched in R2.",
  "presentation": {
    "brand": {
      "iconWhite": "assets/brand/starfish-icon-white.png",
      "logoWhite": "assets/brand/starfish-logo-white.png",
      "royalLockupOnDark": "assets/brand/royal-starfish-lockup-prezi.png"
    },
    "id": "the-way-out",
    "mediaBase": "https://thewayout-media.thewayoutlife.workers.dev/media/",
    "tagline": "A better way to pay and GET paid",
    "title": "The Way Out",
    "filmVersion": "aria-final-20261205",
    "forwardLimitNote": "All caught up — this is the furthest you've watched. We can't fast-forward past the parts you haven't seen… we'd hate to spoil the ending.",
    "runtimeNote": "Player v3 (28 Nov 2026) — FILM FIX PASS: film = assembly v2 fix pass 5 (presentation-assembly-v2-fixpass5-20261128.mp4, 21:36.7; fix pass 2 plus three more duration-neutral Section 7 repairs: the 'WE REMOVED THE RISK' caption re-timed onto its spoken line — it ran about 1.7 seconds early and flashed for 3 frames as it left — the close audio repaired, restoring the blue-pill sentence's missing words 'away your value. The' ahead of the red pill and 'someday' in 'What doesn't work — is someday.', and the fork passage re-laid with a tighter ending and a longer clean beat before 'Think about it.' so the two lines can't blur together); the Section 4/5 pause point was also moved 0.4 seconds earlier so the Dream Board pause no longer cuts through 'Hold that picture.' — that line now plays whole, right after the board, ahead of 'The key…' re-sectioned into 8 sections, each strictly under 5 minutes, single-pass encodes at the player spec; boundaries are the picture-lock beats mapped through the fix-pass edit (+0.68s after the never-taught line repair, +11.61s after the Golden Lid bridge insertion, +8.40s after the two-men junction trim, +7.27s after the recap trim). The film's own burned-in Jar-lids card (assembly v2 288.58-289.04, narration-silent) is dropped from the player media — the I-04 overlay card replaces it — so the player film runs 21:36.2. Interactions: exactly five, in order — I-01 belief (end of s01), I-04 Jar lids (end of s02), I-09 Royal Calculator (end of s03), I-10 Dream Board (end of s04), I-11 fork (end of s07; the tail is s08). FAQ library carries the 28 Nov meeting-pass videos: the standard pushback and the scoped refund close are in all 15 rebuildable videos (each about 21 seconds longer); the Orrin re-house is web-capped to <=21 MB at its new 411.6s duration; I-1 is unchanged (its rebuild is still gated). | B30 FILM PASS (28 Nov 2026): film = assembly v3 filmpass (presentation-assembly-v3-filmpass-20261128.mp4, 21:34.9) — the calculator intro card is excised from the film itself ('So let's run your numbers.' / 'How much do you spend in a month?' removed; the commercial now closes, the I-09 card pauses at the s03 end, and s04 opens natively on 'Taking back our money is only the beginning.' — the B27 startSkip is retired); the commercial's spoken closing line is re-voiced to the locked wording '...and even more back at hundreds of merchants in the Starfish network.' (the on-screen card already carried it); the Step 3 demo and team visuals bake in Larry Stooge / Moe Stooge / Curly Stooge (contacts list, sent list, Larry's contact page, figures diagram, both team windows — Curly added below the viewer in team window 1), and the close stacking is rebuilt with four circles below the viewer (friend + all three Stooges) and the wait-phase label clear of the caption band; the corresponding B28 Stooge chips are retired and the stack chips re-timed (new stack-wait beat carries the viewer's name to the bottom of the wait stack). All downstream boundaries shift -1.73s; s05's content is unchanged, only its filmRange label moves. B33 (29 Nov 2026): one B-roll shot replaced at film 19:43.7-19:45.6 (s07 local ~120.4-122.3) — the incidental Priceline app UI on a phone (corporate 'Making a Difference' scene M-18) swapped for the project's family-evening clip (family on a couch with a photo album) at identical duration, 58 frames; total runtime, all section boundaries and the audio track are unchanged, and the GAP gift card footage at ~8:18 is untouched per Rob's ruling. | CUT D PASS (1 Dec 2026, Rob + war room locked cut list; spec files/shortening-plan-20261201.md): film = assembly v3 Cut D (presentation-assembly-v3-cutD-20261201-full.mp4, 20:52.6) — B1 (s02 Matrix flourish line out, whole shot), B2 (s03 'say the whole thing plainly' passage compressed to its two load-bearing lines), B4 (s03 three-problems restatement out, the Turn sentence whole), B12 (s06 leverage arithmetic compressed to the sending beat + 'That is what leverage looks like'; the figures-diagram shot and its name chips retired; downstream s06 player windows shifted -4.76s), A1 (s06 $1,600 restatement spliced out — 'And just by maintaining leader or above for a year, you receive a one-time cash award of $6,000'). B13 checked against the shipped s07 and SKIPPED: the v38 price softeners ('Yours for good' / 'All of it today' / 'It redirects money that was already leaving') are absent from the shipped wording, so s07 is byte-identical, as are s01/s04/s05/s08; every founder clip untouched (B3/B5/B6-B11 kept in full). MUSIC PASS (1 Dec 2026, on Cut D): new settled music map laid onto the Cut D film — problem side now B (heavy clock) into A (modern dark) with the founders movement and Dream Board / founder-story / fork-resolve beats on the warm register, solution side on rock C; narration, founder audio, picture, interaction timings and all section durations byte-for-byte the Cut D timeline (master still 1252.634s); the Turn pivot hard silence (s03 95.753-96.553, 0.80s), the no-score commercial span and the $139 price silence preserved exactly. NARRATION FIX PASS (1 Dec 2026, Rob's rulings): s02 jar lead-in re-ordered — Golden Lid setup first, then 'So be honest.', then the question — by swapping the existing Helio segments (duration-neutral; the music pass's s02 register switch at 23.18 is untouched by the swap, which sits at 188-200s); I-04 card copy replaced with Rob's LID titles and two-sentence descriptors (titles + descriptors are the cards' complete visible copy; answer keys money/ability/opportunity/golden and all spoken validation audio unchanged); the project's original FFT de-ess treatment re-applied to the two narration regions that measured regressed against the 20261130 master (s02 opening 0-43.87s, s06 opening 0-21.08s — band medians restored to the master's levels); s03's opening line 'Start with the system.' re-voiced in the house voice (avocado_v2:MAI_03), level- and processing-matched to its neighbours and spliced in place, wording unchanged. Master still 1252.634s (60,126,448 audio samples); every interaction timing unchanged; the three no-music treatments (Turn pivot 0.80s at s03 95.753-96.553, commercial span, $139 silence) verified intact. | COMBINED PASS SHIP (2 Dec 2026, Rob's 10:09 ruling): film = combined-pass items 1-15 master (presentation-assembly-v3-combinedpass-20261202-full.mp4, 20:59.6) — music beds raised (problem side +9 dB, solution side +8 dB, s06 +5 dB with the HF tame, s07 +6 dB, s08 +5 dB; the Turn silence, the commercial span and the $139 silence stay at zero bed), the damaged s03/s04 splice repaired ('Taking back our money is only the beginning.' laid whole, the orphan fragment after 'network.' removed), jar definition inserted with the three-things preamble cut (s02 -11.95s), Golden Lid setup and bucket beat replaced with Rob's locked wording, the Step 3 steps-recap inserted at the old announcement point, the s07 pivot line now 'owning assets and pipeline income', the claim-your-spot question inserted ahead of the price itemization, s06 'ONLY' re-voiced, the $100 card-eating animation retimed onto its narration and the stale 40-years caption flash removed. Sections re-encoded at the Phase-2 recipe (crf 22 / maxrate 1200k / bufsize 480k, audio stream-copied bit-identical, section durations exact) — 1-s peak bitrates now 0.87-1.35 Mbps against the shipped master's 2.03 Mbps peak. player.js data windows remapped to the new edit maps (s07 calc chips -0.30s, calc-price +4.63s, stack scene +4.03s with a further -0.40s after old 184.51, close cover/swap/zoom beats -0.30s with the cover end held at 82.7 per the passage-end derivation; s06 windows +0.151s for the ONLY splice) and the I-12/I-13 triggers moved to 10.0/38.2. Deferred to the next pass: the Challenge bridge line, 'Let's say they sent it to just four people.', the Step 2 restructure and Rob's final library-block wording. Step 2 ship (2 Dec): s04 140.100, s05 312.917 (STEP 3 card move + 0.95s head cut), total 1271.3s. S07 lines restored (3 Dec 2026): s07 233.867, total 1272.2s; player.js s07 windows remapped (Dream cover end 83.30, calc-price 98.50-112.75, stack scene 161.96-197.30). S07 tail trim + s01 tail-flash fix (3 Dec 2026): s07 230.767, total 1269.1s; s01 picture-only, duration unchanged. Boundary re-split (3 Dec 2026): s05 314.967, s06 104.466, s07 230.267, total 1269.1s; s06 windows -1.95 with the demo contact collapse, s07 windows -0.50. | S04 one-take ship (3 Dec 2026): s04 147.835, total 1281.5s; the 'three levels of motivation' clause kept per Rob's ruling (script of record amended); s05-s08 filmRange labels +12.402. | S06 pause + S07 neutral line/caption ship (3 Dec 2026): s06 104.836, s07 230.267, total 1281.9s; s06 windows after 27.63 +0.37.",
    "spokenNames": {
      "baseUrl": "https://robrobsonlife.github.io/thewayout-clips/",
      "indexUrl": "https://robrobsonlife.github.io/thewayout-clips/index.json",
      "note": "B31 (29 Nov 2026): pre-rendered narrator name clips on the clips host. The player fetches index.json async at load; when the viewer's first name (lowercase) is in index.names, that name's clips (names/<name>/<clipType>.mp3) are prefetched and played in player-owned pause windows — welcome stitch (welcome_hi + inviters/<inviter>/welcome_sent.mp3), a lead-in before each interaction, the recap lead-in, the FAQ landing. Missing name/inviter, a failed fetch, or a clip error all skip silently with zero change to the flow."
    },
    "eventEndpoint": "https://starfish-crm.vercel.app/api/way-out/events",
    "eventEndpointNote": "Player event layer (CRM-GHL integration spec section 3, 25 Nov 2026): the player queues the nine viewing events locally and, ONLY when an endpoint is configured here, POSTs them to the CRM's ingestion endpoint. null = no-op transport: events stay in the local outbox and the player makes no network calls. Kevin's CRM build supplies the URL; wiring it is this one value. The player NEVER posts to GoHighLevel directly - the CRM forwards capture_submitted / enroll_clicked to GHL (spec section 4).",
    "titleES": "The Way Out — Presentación",
    "descriptionES": "Alguien que se preocupa por ti te envió esto. Una película corta sobre por qué el plan viejo nunca llega al sueño norteamericano — y los tres pasos para salir del frasco financiero. Unos 21 minutos. Activa el sonido."
  },
  "hook": {
    "note": "V16 assembly: [hi clip if the viewer name is covered] + full/{inviter}.mp3; covered name + unknown inviter: hi + full/generic.mp3 (the 'Someone' line); no covered name: fb/{inviter}.mp3 ('Hi.' splice); neither: fb/generic.mp3. CA links use the SAME hook-v16 files ('North American Dream' keeps the US/CA audio set shared); linesCA still serves Canadian stage surfaces. body points at full/rob.mp3 only to satisfy the hook gate. Audio lives under hook-v16/ (fresh filenames for Rob's 12 Dec 2026 stat reframing); hook-v15 stays on R2, unserved, as rollback. Greetings are UNCHANGED: hiTemplate points at the v14 merged bank (hook-v14/hi/). ES HOOK v16 (12 Dec 2026, Rob's direct order): the Spanish 90/10 sentence is reframed to match EN v16 — 'Antes de 1971, el 90% de nosotros podía vivir el sueño norteamericano. Hoy es apenas el 10%, y no se detendrá por sí solo.' — replacing 'ganaba más que nuestros padres. Hoy es el 10%'. Spanish full/fb lines now live under hook-es-v16/ (fresh filenames); the hook-es/ set stays on R2 unserved as rollback. Greetings unchanged (hook-es/hi bank). CA+ES links take the SAME hook-es-v16 set ('norteamericano' keeps the Spanish audio shared across countries). Rob directed shipping ahead of Kevin Conover's translation review; Kevin was emailed the shipped line the same night — any wording fix he returns is a one-line re-cut. APPROVED SCRIPT (Rob, 12 Dec 2026 - v15 script with only the 90/10 sentence reframed): Hi, [Name].  [Inviter] invited you to check this out because you're someone with a bigger vision and higher ideals for your family and for your community.  There really is a villain in this story: the financial matrix — a system that has been siphoning value from all of us. And your instincts are right: before 1971, 90% of us were able to live the North American Dream. Today it's roughly 10%. And it won't stop on its own.  This isn't a normal video. It's an interactive presentation, personalized for you, showing you a strategy to immediately start taking your money back.  The way out has three steps: Wealth Savings. Wealth Thinking. Wealth Building.  Which part of the way out pulls you in first? (asked ONCE, by the card, when the buttons appear — it is not part of the spoken lead-in)",
    "id": "I-00",
    "type": "hookchoice",
    "capture": "hook_pull",
    "remembered": true,
    "noBack": true,
    "timing": {
      "mode": "prelude"
    },
    "question": "Which part of the way out seems most important to you now?",
    "options": [
      {
        "id": "savings",
        "label": "Taking back our money from the banking matrix",
        "step": "Wealth Savings"
      },
      {
        "id": "thinking",
        "label": "Programming your mind for success with reading, listening, and association",
        "step": "Wealth Thinking"
      },
      {
        "id": "building",
        "label": "Building ongoing income outside of your job",
        "step": "Wealth Building"
      }
    ],
    "validations": {
      "savings": "Taking your money back from the banking matrix lets you build your wealth savings instead of funding their tyranny. And wait until you see how simple the new tech makes it. Let's pull back the curtain on how the math shifted.",
      "thinking": "Taking charge of what programs your mind is where real change starts. Let's pull back the curtain.",
      "building": "Protecting yourself by building ongoing income outside your job isn't optional anymore. Let's pull back the curtain on how the math shifted."
    },
    "audio": {
      "question": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i00-question-v2.mp3",
      "responses": {
        "savings": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i00-savings-v3.mp3",
        "thinking": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i00-thinking-v2.mp3",
        "building": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i00-building-v3.mp3"
      }
    },
    "autoContinue": true,
    "spoken": {
      "neutralGeneric": false,
      "note": "V15 assembly: [hi clip if the viewer name is covered] + full/{inviter}.mp3; covered name + unknown inviter: hi + full/generic.mp3 (the 'Someone' line); no covered name: fb/{inviter}.mp3 ('Hi.' splice); neither: fb/generic.mp3. CA links use the SAME hook-v15 files (the script has no 'American Dream' wording - the only v13 US/CA difference - so the audio converged); linesCA still serves Canadian stage surfaces. body points at full/rob.mp3 only to satisfy the hook gate. Audio lives under hook-v15/ (fresh filenames for Rob's 8 Dec 17:06 MST approved script); the v13 full/fb renders stay on R2, unserved. Greetings are UNCHANGED: hiTemplate points at the v14 merged bank (hook-v14/hi/, 3,049 clean 'Hi, <Name>.' clips). ES ship (8 Dec 2026): Spanish links (?lang=ES) take the hook-es set — a Spanish link whose viewer name the Spanish greeting bank covers (hook-es/hi/, indexed by hiIndexES incl. accented alias keys) plays hi + the inviter's full Spanish line, exactly the English assembly; an uncovered name plays the fb splice (\"Hola.\" + the inviter's full Spanish line) for a known inviter and fb/generic otherwise; full/ holds the same lines without the greeting. Stage lines are visuals.linesES; cues are the cuesByKey es: sets measured on the delivered fb clips (fb chains) and on the delivered full clips (es:full- sets, hi chains).",
      "hiTemplate": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/hook-v14/hi/{name}.mp3",
      "fullTemplate": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/hook-v16/full/{inviter}.mp3",
      "fullTemplateCA": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/hook-v16/full/{inviter}.mp3",
      "fullGeneric": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/hook-v16/full/generic.mp3",
      "fullGenericCA": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/hook-v16/full/generic.mp3",
      "fbTemplate": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/hook-v16/fb/{inviter}.mp3",
      "fbTemplateCA": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/hook-v16/fb/{inviter}.mp3",
      "fbGeneric": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/hook-v16/fb/generic.mp3",
      "fbGenericCA": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/hook-v16/fb/generic.mp3",
      "inviterKeys": [
        "amy",
        "andrew",
        "charlotte",
        "cordell",
        "dave",
        "desica",
        "evan",
        "janelle",
        "jeremy",
        "kevin",
        "laska",
        "london",
        "michael",
        "neil",
        "nichelle",
        "paul",
        "randy",
        "rob",
        "ron",
        "shane",
        "suzanne",
        "taylor",
        "troy",
        "veronica"
      ],
      "body": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/hook-v16/full/rob.mp3",
      "fallback": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/hook-v16/fb/generic.mp3",
      "fullTemplateES": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/hook-es-v16/full/{inviter}.mp3",
      "fullGenericES": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/hook-es-v16/full/generic.mp3",
      "fbTemplateES": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/hook-es-v16/fb/{inviter}.mp3",
      "fbGenericES": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/hook-es-v16/fb/generic.mp3",
      "hiTemplateES": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/hook-es/hi/{name}.mp3",
      "hiIndexES": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/hook-es/hi-index.json"
    },
    "visuals": {
      "kicker": "THE WAY OUT",
      "lines": [
        {
          "id": "vision",
          "parts": [
            {
              "t": "A BIGGER "
            },
            {
              "t": "VISION",
              "blue": true
            },
            {
              "t": " & HIGHER IDEALS"
            }
          ]
        },
        {
          "id": "matrix",
          "parts": [
            {
              "t": "THE FINANCIAL "
            },
            {
              "t": "MATRIX",
              "blue": true
            }
          ]
        },
        {
          "id": "instincts",
          "parts": [
            {
              "t": "YOUR INSTINCTS ARE "
            },
            {
              "t": "RIGHT",
              "blue": true
            }
          ]
        },
        {
          "id": "stats",
          "parts": [
            {
              "t": "90%",
              "hot": "n90"
            },
            {
              "t": " → "
            },
            {
              "t": "10%",
              "hot": "n10"
            },
            {
              "t": "SINCE ",
              "block": true
            },
            {
              "t": "1971",
              "hot": "n1971"
            }
          ]
        },
        {
          "id": "interactive",
          "parts": [
            {
              "t": "INTERACTIVE & "
            },
            {
              "t": "PERSONALIZED",
              "blue": true
            }
          ]
        },
        {
          "id": "steps",
          "parts": [
            {
              "t": "WEALTH ",
              "hot": "s1",
              "block": true
            },
            {
              "t": "SAVINGS",
              "blue": true,
              "hot": "s1"
            },
            {
              "t": "WEALTH ",
              "hot": "s2",
              "block": true
            },
            {
              "t": "THINKING",
              "blue": true,
              "hot": "s2"
            },
            {
              "t": "WEALTH ",
              "hot": "s3",
              "block": true
            },
            {
              "t": "BUILDING",
              "blue": true,
              "hot": "s3"
            }
          ]
        }
      ],
      "cues": [
        {
          "at": 2.63,
          "line": "vision"
        },
        {
          "at": 9.43,
          "line": "matrix"
        },
        {
          "at": 14.49,
          "line": "instincts"
        },
        {
          "at": 15.77,
          "line": "stats"
        },
        {
          "at": 15.77,
          "hot": "n1971"
        },
        {
          "at": 17.01,
          "hot": "n90"
        },
        {
          "at": 21.17,
          "hot": "n10"
        },
        {
          "at": 26.19,
          "line": "interactive"
        },
        {
          "at": 35.13,
          "line": "steps",
          "hot": "s1"
        },
        {
          "at": 36.47,
          "hot": "s2"
        },
        {
          "at": 37.61,
          "hot": "s3"
        }
      ],
      "fallbackCues": [
        {
          "at": 3.5,
          "line": "vision"
        },
        {
          "at": 10.14,
          "line": "matrix"
        },
        {
          "at": 15.32,
          "line": "instincts"
        },
        {
          "at": 16.44,
          "line": "stats"
        },
        {
          "at": 16.44,
          "hot": "n1971"
        },
        {
          "at": 17.62,
          "hot": "n90"
        },
        {
          "at": 22.18,
          "hot": "n10"
        },
        {
          "at": 26.94,
          "line": "interactive"
        },
        {
          "at": 36.02,
          "line": "steps",
          "hot": "s1"
        },
        {
          "at": 37.1,
          "hot": "s2"
        },
        {
          "at": 38.06,
          "hot": "s3"
        }
      ],
      "linesCA": [
        {
          "id": "vision",
          "parts": [
            {
              "t": "A BIGGER "
            },
            {
              "t": "VISION",
              "blue": true
            },
            {
              "t": " & HIGHER IDEALS"
            }
          ]
        },
        {
          "id": "matrix",
          "parts": [
            {
              "t": "THE FINANCIAL "
            },
            {
              "t": "MATRIX",
              "blue": true
            }
          ]
        },
        {
          "id": "instincts",
          "parts": [
            {
              "t": "YOUR INSTINCTS ARE "
            },
            {
              "t": "RIGHT",
              "blue": true
            }
          ]
        },
        {
          "id": "stats",
          "parts": [
            {
              "t": "90%",
              "hot": "n90"
            },
            {
              "t": " → "
            },
            {
              "t": "10%",
              "hot": "n10"
            },
            {
              "t": "SINCE ",
              "block": true
            },
            {
              "t": "1971",
              "hot": "n1971"
            }
          ]
        },
        {
          "id": "interactive",
          "parts": [
            {
              "t": "INTERACTIVE & "
            },
            {
              "t": "PERSONALIZED",
              "blue": true
            }
          ]
        },
        {
          "id": "steps",
          "parts": [
            {
              "t": "WEALTH ",
              "hot": "s1",
              "block": true
            },
            {
              "t": "SAVINGS",
              "blue": true,
              "hot": "s1"
            },
            {
              "t": "WEALTH ",
              "hot": "s2",
              "block": true
            },
            {
              "t": "THINKING",
              "blue": true,
              "hot": "s2"
            },
            {
              "t": "WEALTH ",
              "hot": "s3",
              "block": true
            },
            {
              "t": "BUILDING",
              "blue": true,
              "hot": "s3"
            }
          ]
        }
      ],
      "cuesByKey": {
        "amy": [
          {
            "at": 3.09,
            "line": "vision"
          },
          {
            "at": 9.97,
            "line": "matrix"
          },
          {
            "at": 15.55,
            "line": "instincts"
          },
          {
            "at": 16.97,
            "line": "stats"
          },
          {
            "at": 16.97,
            "hot": "n1971"
          },
          {
            "at": 18.17,
            "hot": "n90"
          },
          {
            "at": 22.73,
            "hot": "n10"
          },
          {
            "at": 28.07,
            "line": "interactive"
          },
          {
            "at": 37.49,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.69,
            "hot": "s2"
          },
          {
            "at": 39.85,
            "hot": "s3"
          }
        ],
        "ca:amy": [
          {
            "at": 3.09,
            "line": "vision"
          },
          {
            "at": 9.97,
            "line": "matrix"
          },
          {
            "at": 15.55,
            "line": "instincts"
          },
          {
            "at": 16.97,
            "line": "stats"
          },
          {
            "at": 16.97,
            "hot": "n1971"
          },
          {
            "at": 18.17,
            "hot": "n90"
          },
          {
            "at": 22.73,
            "hot": "n10"
          },
          {
            "at": 28.07,
            "line": "interactive"
          },
          {
            "at": 37.49,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.69,
            "hot": "s2"
          },
          {
            "at": 39.85,
            "hot": "s3"
          }
        ],
        "fb-amy": [
          {
            "at": 3.82,
            "line": "vision"
          },
          {
            "at": 10.7,
            "line": "matrix"
          },
          {
            "at": 16.28,
            "line": "instincts"
          },
          {
            "at": 17.7,
            "line": "stats"
          },
          {
            "at": 17.7,
            "hot": "n1971"
          },
          {
            "at": 18.9,
            "hot": "n90"
          },
          {
            "at": 23.46,
            "hot": "n10"
          },
          {
            "at": 28.8,
            "line": "interactive"
          },
          {
            "at": 38.22,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 39.42,
            "hot": "s2"
          },
          {
            "at": 40.58,
            "hot": "s3"
          }
        ],
        "ca:fb-amy": [
          {
            "at": 3.82,
            "line": "vision"
          },
          {
            "at": 10.7,
            "line": "matrix"
          },
          {
            "at": 16.28,
            "line": "instincts"
          },
          {
            "at": 17.7,
            "line": "stats"
          },
          {
            "at": 17.7,
            "hot": "n1971"
          },
          {
            "at": 18.9,
            "hot": "n90"
          },
          {
            "at": 23.46,
            "hot": "n10"
          },
          {
            "at": 28.8,
            "line": "interactive"
          },
          {
            "at": 38.22,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 39.42,
            "hot": "s2"
          },
          {
            "at": 40.58,
            "hot": "s3"
          }
        ],
        "andrew": [
          {
            "at": 2.85,
            "line": "vision"
          },
          {
            "at": 9.55,
            "line": "matrix"
          },
          {
            "at": 15.11,
            "line": "instincts"
          },
          {
            "at": 16.63,
            "line": "stats"
          },
          {
            "at": 16.63,
            "hot": "n1971"
          },
          {
            "at": 17.91,
            "hot": "n90"
          },
          {
            "at": 22.39,
            "hot": "n10"
          },
          {
            "at": 27.49,
            "line": "interactive"
          },
          {
            "at": 37.07,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.21,
            "hot": "s2"
          },
          {
            "at": 39.37,
            "hot": "s3"
          }
        ],
        "ca:andrew": [
          {
            "at": 2.85,
            "line": "vision"
          },
          {
            "at": 9.55,
            "line": "matrix"
          },
          {
            "at": 15.11,
            "line": "instincts"
          },
          {
            "at": 16.63,
            "line": "stats"
          },
          {
            "at": 16.63,
            "hot": "n1971"
          },
          {
            "at": 17.91,
            "hot": "n90"
          },
          {
            "at": 22.39,
            "hot": "n10"
          },
          {
            "at": 27.49,
            "line": "interactive"
          },
          {
            "at": 37.07,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.21,
            "hot": "s2"
          },
          {
            "at": 39.37,
            "hot": "s3"
          }
        ],
        "fb-andrew": [
          {
            "at": 3.58,
            "line": "vision"
          },
          {
            "at": 10.28,
            "line": "matrix"
          },
          {
            "at": 15.83,
            "line": "instincts"
          },
          {
            "at": 17.36,
            "line": "stats"
          },
          {
            "at": 17.36,
            "hot": "n1971"
          },
          {
            "at": 18.64,
            "hot": "n90"
          },
          {
            "at": 23.12,
            "hot": "n10"
          },
          {
            "at": 28.22,
            "line": "interactive"
          },
          {
            "at": 37.8,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.94,
            "hot": "s2"
          },
          {
            "at": 40.1,
            "hot": "s3"
          }
        ],
        "ca:fb-andrew": [
          {
            "at": 3.58,
            "line": "vision"
          },
          {
            "at": 10.28,
            "line": "matrix"
          },
          {
            "at": 15.83,
            "line": "instincts"
          },
          {
            "at": 17.36,
            "line": "stats"
          },
          {
            "at": 17.36,
            "hot": "n1971"
          },
          {
            "at": 18.64,
            "hot": "n90"
          },
          {
            "at": 23.12,
            "hot": "n10"
          },
          {
            "at": 28.22,
            "line": "interactive"
          },
          {
            "at": 37.8,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.94,
            "hot": "s2"
          },
          {
            "at": 40.1,
            "hot": "s3"
          }
        ],
        "charlotte": [
          {
            "at": 3.03,
            "line": "vision"
          },
          {
            "at": 9.81,
            "line": "matrix"
          },
          {
            "at": 14.89,
            "line": "instincts"
          },
          {
            "at": 16.15,
            "line": "stats"
          },
          {
            "at": 16.15,
            "hot": "n1971"
          },
          {
            "at": 17.25,
            "hot": "n90"
          },
          {
            "at": 21.03,
            "hot": "n10"
          },
          {
            "at": 25.95,
            "line": "interactive"
          },
          {
            "at": 34.91,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 36.15,
            "hot": "s2"
          },
          {
            "at": 37.23,
            "hot": "s3"
          }
        ],
        "ca:charlotte": [
          {
            "at": 3.03,
            "line": "vision"
          },
          {
            "at": 9.81,
            "line": "matrix"
          },
          {
            "at": 14.89,
            "line": "instincts"
          },
          {
            "at": 16.15,
            "line": "stats"
          },
          {
            "at": 16.15,
            "hot": "n1971"
          },
          {
            "at": 17.25,
            "hot": "n90"
          },
          {
            "at": 21.03,
            "hot": "n10"
          },
          {
            "at": 25.95,
            "line": "interactive"
          },
          {
            "at": 34.91,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 36.15,
            "hot": "s2"
          },
          {
            "at": 37.23,
            "hot": "s3"
          }
        ],
        "fb-charlotte": [
          {
            "at": 3.76,
            "line": "vision"
          },
          {
            "at": 10.54,
            "line": "matrix"
          },
          {
            "at": 15.62,
            "line": "instincts"
          },
          {
            "at": 16.88,
            "line": "stats"
          },
          {
            "at": 16.88,
            "hot": "n1971"
          },
          {
            "at": 17.98,
            "hot": "n90"
          },
          {
            "at": 21.76,
            "hot": "n10"
          },
          {
            "at": 26.68,
            "line": "interactive"
          },
          {
            "at": 35.64,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 36.88,
            "hot": "s2"
          },
          {
            "at": 37.96,
            "hot": "s3"
          }
        ],
        "ca:fb-charlotte": [
          {
            "at": 3.76,
            "line": "vision"
          },
          {
            "at": 10.54,
            "line": "matrix"
          },
          {
            "at": 15.62,
            "line": "instincts"
          },
          {
            "at": 16.88,
            "line": "stats"
          },
          {
            "at": 16.88,
            "hot": "n1971"
          },
          {
            "at": 17.98,
            "hot": "n90"
          },
          {
            "at": 21.76,
            "hot": "n10"
          },
          {
            "at": 26.68,
            "line": "interactive"
          },
          {
            "at": 35.64,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 36.88,
            "hot": "s2"
          },
          {
            "at": 37.96,
            "hot": "s3"
          }
        ],
        "cordell": [
          {
            "at": 2.97,
            "line": "vision"
          },
          {
            "at": 9.79,
            "line": "matrix"
          },
          {
            "at": 15.05,
            "line": "instincts"
          },
          {
            "at": 16.61,
            "line": "stats"
          },
          {
            "at": 16.61,
            "hot": "n1971"
          },
          {
            "at": 17.81,
            "hot": "n90"
          },
          {
            "at": 22.19,
            "hot": "n10"
          },
          {
            "at": 27.33,
            "line": "interactive"
          },
          {
            "at": 36.39,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.55,
            "hot": "s2"
          },
          {
            "at": 38.57,
            "hot": "s3"
          }
        ],
        "ca:cordell": [
          {
            "at": 2.97,
            "line": "vision"
          },
          {
            "at": 9.79,
            "line": "matrix"
          },
          {
            "at": 15.05,
            "line": "instincts"
          },
          {
            "at": 16.61,
            "line": "stats"
          },
          {
            "at": 16.61,
            "hot": "n1971"
          },
          {
            "at": 17.81,
            "hot": "n90"
          },
          {
            "at": 22.19,
            "hot": "n10"
          },
          {
            "at": 27.33,
            "line": "interactive"
          },
          {
            "at": 36.39,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.55,
            "hot": "s2"
          },
          {
            "at": 38.57,
            "hot": "s3"
          }
        ],
        "fb-cordell": [
          {
            "at": 3.7,
            "line": "vision"
          },
          {
            "at": 10.51,
            "line": "matrix"
          },
          {
            "at": 15.78,
            "line": "instincts"
          },
          {
            "at": 17.34,
            "line": "stats"
          },
          {
            "at": 17.34,
            "hot": "n1971"
          },
          {
            "at": 18.54,
            "hot": "n90"
          },
          {
            "at": 22.92,
            "hot": "n10"
          },
          {
            "at": 28.06,
            "line": "interactive"
          },
          {
            "at": 37.12,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.28,
            "hot": "s2"
          },
          {
            "at": 39.3,
            "hot": "s3"
          }
        ],
        "ca:fb-cordell": [
          {
            "at": 3.7,
            "line": "vision"
          },
          {
            "at": 10.51,
            "line": "matrix"
          },
          {
            "at": 15.78,
            "line": "instincts"
          },
          {
            "at": 17.34,
            "line": "stats"
          },
          {
            "at": 17.34,
            "hot": "n1971"
          },
          {
            "at": 18.54,
            "hot": "n90"
          },
          {
            "at": 22.92,
            "hot": "n10"
          },
          {
            "at": 28.06,
            "line": "interactive"
          },
          {
            "at": 37.12,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.28,
            "hot": "s2"
          },
          {
            "at": 39.3,
            "hot": "s3"
          }
        ],
        "dave": [
          {
            "at": 2.83,
            "line": "vision"
          },
          {
            "at": 9.17,
            "line": "matrix"
          },
          {
            "at": 14.15,
            "line": "instincts"
          },
          {
            "at": 15.51,
            "line": "stats"
          },
          {
            "at": 15.51,
            "hot": "n1971"
          },
          {
            "at": 16.79,
            "hot": "n90"
          },
          {
            "at": 21.31,
            "hot": "n10"
          },
          {
            "at": 26.15,
            "line": "interactive"
          },
          {
            "at": 34.97,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 36.33,
            "hot": "s2"
          },
          {
            "at": 37.43,
            "hot": "s3"
          }
        ],
        "ca:dave": [
          {
            "at": 2.83,
            "line": "vision"
          },
          {
            "at": 9.17,
            "line": "matrix"
          },
          {
            "at": 14.15,
            "line": "instincts"
          },
          {
            "at": 15.51,
            "line": "stats"
          },
          {
            "at": 15.51,
            "hot": "n1971"
          },
          {
            "at": 16.79,
            "hot": "n90"
          },
          {
            "at": 21.31,
            "hot": "n10"
          },
          {
            "at": 26.15,
            "line": "interactive"
          },
          {
            "at": 34.97,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 36.33,
            "hot": "s2"
          },
          {
            "at": 37.43,
            "hot": "s3"
          }
        ],
        "fb-dave": [
          {
            "at": 3.56,
            "line": "vision"
          },
          {
            "at": 9.9,
            "line": "matrix"
          },
          {
            "at": 14.88,
            "line": "instincts"
          },
          {
            "at": 16.24,
            "line": "stats"
          },
          {
            "at": 16.24,
            "hot": "n1971"
          },
          {
            "at": 17.52,
            "hot": "n90"
          },
          {
            "at": 22.04,
            "hot": "n10"
          },
          {
            "at": 26.88,
            "line": "interactive"
          },
          {
            "at": 35.7,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.06,
            "hot": "s2"
          },
          {
            "at": 38.16,
            "hot": "s3"
          }
        ],
        "ca:fb-dave": [
          {
            "at": 3.56,
            "line": "vision"
          },
          {
            "at": 9.9,
            "line": "matrix"
          },
          {
            "at": 14.88,
            "line": "instincts"
          },
          {
            "at": 16.24,
            "line": "stats"
          },
          {
            "at": 16.24,
            "hot": "n1971"
          },
          {
            "at": 17.52,
            "hot": "n90"
          },
          {
            "at": 22.04,
            "hot": "n10"
          },
          {
            "at": 26.88,
            "line": "interactive"
          },
          {
            "at": 35.7,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.06,
            "hot": "s2"
          },
          {
            "at": 38.16,
            "hot": "s3"
          }
        ],
        "desica": [
          {
            "at": 2.91,
            "line": "vision"
          },
          {
            "at": 9.77,
            "line": "matrix"
          },
          {
            "at": 14.97,
            "line": "instincts"
          },
          {
            "at": 16.53,
            "line": "stats"
          },
          {
            "at": 16.53,
            "hot": "n1971"
          },
          {
            "at": 17.85,
            "hot": "n90"
          },
          {
            "at": 22.37,
            "hot": "n10"
          },
          {
            "at": 27.37,
            "line": "interactive"
          },
          {
            "at": 36.41,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.57,
            "hot": "s2"
          },
          {
            "at": 38.65,
            "hot": "s3"
          }
        ],
        "ca:desica": [
          {
            "at": 2.91,
            "line": "vision"
          },
          {
            "at": 9.77,
            "line": "matrix"
          },
          {
            "at": 14.97,
            "line": "instincts"
          },
          {
            "at": 16.53,
            "line": "stats"
          },
          {
            "at": 16.53,
            "hot": "n1971"
          },
          {
            "at": 17.85,
            "hot": "n90"
          },
          {
            "at": 22.37,
            "hot": "n10"
          },
          {
            "at": 27.37,
            "line": "interactive"
          },
          {
            "at": 36.41,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.57,
            "hot": "s2"
          },
          {
            "at": 38.65,
            "hot": "s3"
          }
        ],
        "fb-desica": [
          {
            "at": 3.64,
            "line": "vision"
          },
          {
            "at": 10.5,
            "line": "matrix"
          },
          {
            "at": 15.7,
            "line": "instincts"
          },
          {
            "at": 17.26,
            "line": "stats"
          },
          {
            "at": 17.26,
            "hot": "n1971"
          },
          {
            "at": 18.58,
            "hot": "n90"
          },
          {
            "at": 23.1,
            "hot": "n10"
          },
          {
            "at": 28.1,
            "line": "interactive"
          },
          {
            "at": 37.14,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.3,
            "hot": "s2"
          },
          {
            "at": 39.38,
            "hot": "s3"
          }
        ],
        "ca:fb-desica": [
          {
            "at": 3.64,
            "line": "vision"
          },
          {
            "at": 10.5,
            "line": "matrix"
          },
          {
            "at": 15.7,
            "line": "instincts"
          },
          {
            "at": 17.26,
            "line": "stats"
          },
          {
            "at": 17.26,
            "hot": "n1971"
          },
          {
            "at": 18.58,
            "hot": "n90"
          },
          {
            "at": 23.1,
            "hot": "n10"
          },
          {
            "at": 28.1,
            "line": "interactive"
          },
          {
            "at": 37.14,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.3,
            "hot": "s2"
          },
          {
            "at": 39.38,
            "hot": "s3"
          }
        ],
        "evan": [
          {
            "at": 3.03,
            "line": "vision"
          },
          {
            "at": 10.45,
            "line": "matrix"
          },
          {
            "at": 16.09,
            "line": "instincts"
          },
          {
            "at": 17.81,
            "line": "stats"
          },
          {
            "at": 17.81,
            "hot": "n1971"
          },
          {
            "at": 19.13,
            "hot": "n90"
          },
          {
            "at": 23.99,
            "hot": "n10"
          },
          {
            "at": 29.83,
            "line": "interactive"
          },
          {
            "at": 39.47,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 40.77,
            "hot": "s2"
          },
          {
            "at": 41.85,
            "hot": "s3"
          }
        ],
        "ca:evan": [
          {
            "at": 3.03,
            "line": "vision"
          },
          {
            "at": 10.45,
            "line": "matrix"
          },
          {
            "at": 16.09,
            "line": "instincts"
          },
          {
            "at": 17.81,
            "line": "stats"
          },
          {
            "at": 17.81,
            "hot": "n1971"
          },
          {
            "at": 19.13,
            "hot": "n90"
          },
          {
            "at": 23.99,
            "hot": "n10"
          },
          {
            "at": 29.83,
            "line": "interactive"
          },
          {
            "at": 39.47,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 40.77,
            "hot": "s2"
          },
          {
            "at": 41.85,
            "hot": "s3"
          }
        ],
        "fb-evan": [
          {
            "at": 3.76,
            "line": "vision"
          },
          {
            "at": 11.17,
            "line": "matrix"
          },
          {
            "at": 16.82,
            "line": "instincts"
          },
          {
            "at": 18.54,
            "line": "stats"
          },
          {
            "at": 18.54,
            "hot": "n1971"
          },
          {
            "at": 19.86,
            "hot": "n90"
          },
          {
            "at": 24.72,
            "hot": "n10"
          },
          {
            "at": 30.56,
            "line": "interactive"
          },
          {
            "at": 40.2,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 41.5,
            "hot": "s2"
          },
          {
            "at": 42.58,
            "hot": "s3"
          }
        ],
        "ca:fb-evan": [
          {
            "at": 3.76,
            "line": "vision"
          },
          {
            "at": 11.17,
            "line": "matrix"
          },
          {
            "at": 16.82,
            "line": "instincts"
          },
          {
            "at": 18.54,
            "line": "stats"
          },
          {
            "at": 18.54,
            "hot": "n1971"
          },
          {
            "at": 19.86,
            "hot": "n90"
          },
          {
            "at": 24.72,
            "hot": "n10"
          },
          {
            "at": 30.56,
            "line": "interactive"
          },
          {
            "at": 40.2,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 41.5,
            "hot": "s2"
          },
          {
            "at": 42.58,
            "hot": "s3"
          }
        ],
        "janelle": [
          {
            "at": 2.89,
            "line": "vision"
          },
          {
            "at": 9.71,
            "line": "matrix"
          },
          {
            "at": 14.97,
            "line": "instincts"
          },
          {
            "at": 16.51,
            "line": "stats"
          },
          {
            "at": 16.51,
            "hot": "n1971"
          },
          {
            "at": 17.83,
            "hot": "n90"
          },
          {
            "at": 22.17,
            "hot": "n10"
          },
          {
            "at": 27.37,
            "line": "interactive"
          },
          {
            "at": 36.53,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.73,
            "hot": "s2"
          },
          {
            "at": 38.69,
            "hot": "s3"
          }
        ],
        "ca:janelle": [
          {
            "at": 2.89,
            "line": "vision"
          },
          {
            "at": 9.71,
            "line": "matrix"
          },
          {
            "at": 14.97,
            "line": "instincts"
          },
          {
            "at": 16.51,
            "line": "stats"
          },
          {
            "at": 16.51,
            "hot": "n1971"
          },
          {
            "at": 17.83,
            "hot": "n90"
          },
          {
            "at": 22.17,
            "hot": "n10"
          },
          {
            "at": 27.37,
            "line": "interactive"
          },
          {
            "at": 36.53,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.73,
            "hot": "s2"
          },
          {
            "at": 38.69,
            "hot": "s3"
          }
        ],
        "fb-janelle": [
          {
            "at": 3.62,
            "line": "vision"
          },
          {
            "at": 10.44,
            "line": "matrix"
          },
          {
            "at": 15.7,
            "line": "instincts"
          },
          {
            "at": 17.24,
            "line": "stats"
          },
          {
            "at": 17.24,
            "hot": "n1971"
          },
          {
            "at": 18.56,
            "hot": "n90"
          },
          {
            "at": 22.9,
            "hot": "n10"
          },
          {
            "at": 28.1,
            "line": "interactive"
          },
          {
            "at": 37.26,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.46,
            "hot": "s2"
          },
          {
            "at": 39.42,
            "hot": "s3"
          }
        ],
        "ca:fb-janelle": [
          {
            "at": 3.62,
            "line": "vision"
          },
          {
            "at": 10.44,
            "line": "matrix"
          },
          {
            "at": 15.7,
            "line": "instincts"
          },
          {
            "at": 17.24,
            "line": "stats"
          },
          {
            "at": 17.24,
            "hot": "n1971"
          },
          {
            "at": 18.56,
            "hot": "n90"
          },
          {
            "at": 22.9,
            "hot": "n10"
          },
          {
            "at": 28.1,
            "line": "interactive"
          },
          {
            "at": 37.26,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.46,
            "hot": "s2"
          },
          {
            "at": 39.42,
            "hot": "s3"
          }
        ],
        "jeremy": [
          {
            "at": 2.89,
            "line": "vision"
          },
          {
            "at": 9.49,
            "line": "matrix"
          },
          {
            "at": 14.87,
            "line": "instincts"
          },
          {
            "at": 16.63,
            "line": "stats"
          },
          {
            "at": 16.63,
            "hot": "n1971"
          },
          {
            "at": 18.01,
            "hot": "n90"
          },
          {
            "at": 22.27,
            "hot": "n10"
          },
          {
            "at": 27.39,
            "line": "interactive"
          },
          {
            "at": 36.31,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.45,
            "hot": "s2"
          },
          {
            "at": 38.37,
            "hot": "s3"
          }
        ],
        "ca:jeremy": [
          {
            "at": 2.89,
            "line": "vision"
          },
          {
            "at": 9.49,
            "line": "matrix"
          },
          {
            "at": 14.87,
            "line": "instincts"
          },
          {
            "at": 16.63,
            "line": "stats"
          },
          {
            "at": 16.63,
            "hot": "n1971"
          },
          {
            "at": 18.01,
            "hot": "n90"
          },
          {
            "at": 22.27,
            "hot": "n10"
          },
          {
            "at": 27.39,
            "line": "interactive"
          },
          {
            "at": 36.31,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.45,
            "hot": "s2"
          },
          {
            "at": 38.37,
            "hot": "s3"
          }
        ],
        "fb-jeremy": [
          {
            "at": 3.62,
            "line": "vision"
          },
          {
            "at": 10.22,
            "line": "matrix"
          },
          {
            "at": 15.59,
            "line": "instincts"
          },
          {
            "at": 17.36,
            "line": "stats"
          },
          {
            "at": 17.36,
            "hot": "n1971"
          },
          {
            "at": 18.74,
            "hot": "n90"
          },
          {
            "at": 23.0,
            "hot": "n10"
          },
          {
            "at": 28.12,
            "line": "interactive"
          },
          {
            "at": 37.04,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.18,
            "hot": "s2"
          },
          {
            "at": 39.1,
            "hot": "s3"
          }
        ],
        "ca:fb-jeremy": [
          {
            "at": 3.62,
            "line": "vision"
          },
          {
            "at": 10.22,
            "line": "matrix"
          },
          {
            "at": 15.59,
            "line": "instincts"
          },
          {
            "at": 17.36,
            "line": "stats"
          },
          {
            "at": 17.36,
            "hot": "n1971"
          },
          {
            "at": 18.74,
            "hot": "n90"
          },
          {
            "at": 23.0,
            "hot": "n10"
          },
          {
            "at": 28.12,
            "line": "interactive"
          },
          {
            "at": 37.04,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.18,
            "hot": "s2"
          },
          {
            "at": 39.1,
            "hot": "s3"
          }
        ],
        "kevin": [
          {
            "at": 2.65,
            "line": "vision"
          },
          {
            "at": 9.45,
            "line": "matrix"
          },
          {
            "at": 14.71,
            "line": "instincts"
          },
          {
            "at": 16.05,
            "line": "stats"
          },
          {
            "at": 16.05,
            "hot": "n1971"
          },
          {
            "at": 17.15,
            "hot": "n90"
          },
          {
            "at": 21.13,
            "hot": "n10"
          },
          {
            "at": 26.27,
            "line": "interactive"
          },
          {
            "at": 34.99,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 36.31,
            "hot": "s2"
          },
          {
            "at": 37.31,
            "hot": "s3"
          }
        ],
        "ca:kevin": [
          {
            "at": 2.65,
            "line": "vision"
          },
          {
            "at": 9.45,
            "line": "matrix"
          },
          {
            "at": 14.71,
            "line": "instincts"
          },
          {
            "at": 16.05,
            "line": "stats"
          },
          {
            "at": 16.05,
            "hot": "n1971"
          },
          {
            "at": 17.15,
            "hot": "n90"
          },
          {
            "at": 21.13,
            "hot": "n10"
          },
          {
            "at": 26.27,
            "line": "interactive"
          },
          {
            "at": 34.99,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 36.31,
            "hot": "s2"
          },
          {
            "at": 37.31,
            "hot": "s3"
          }
        ],
        "fb-kevin": [
          {
            "at": 3.38,
            "line": "vision"
          },
          {
            "at": 10.17,
            "line": "matrix"
          },
          {
            "at": 15.44,
            "line": "instincts"
          },
          {
            "at": 16.78,
            "line": "stats"
          },
          {
            "at": 16.78,
            "hot": "n1971"
          },
          {
            "at": 17.88,
            "hot": "n90"
          },
          {
            "at": 21.86,
            "hot": "n10"
          },
          {
            "at": 27.0,
            "line": "interactive"
          },
          {
            "at": 35.72,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.04,
            "hot": "s2"
          },
          {
            "at": 38.04,
            "hot": "s3"
          }
        ],
        "ca:fb-kevin": [
          {
            "at": 3.38,
            "line": "vision"
          },
          {
            "at": 10.17,
            "line": "matrix"
          },
          {
            "at": 15.44,
            "line": "instincts"
          },
          {
            "at": 16.78,
            "line": "stats"
          },
          {
            "at": 16.78,
            "hot": "n1971"
          },
          {
            "at": 17.88,
            "hot": "n90"
          },
          {
            "at": 21.86,
            "hot": "n10"
          },
          {
            "at": 27.0,
            "line": "interactive"
          },
          {
            "at": 35.72,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.04,
            "hot": "s2"
          },
          {
            "at": 38.04,
            "hot": "s3"
          }
        ],
        "laska": [
          {
            "at": 2.97,
            "line": "vision"
          },
          {
            "at": 9.43,
            "line": "matrix"
          },
          {
            "at": 14.81,
            "line": "instincts"
          },
          {
            "at": 16.05,
            "line": "stats"
          },
          {
            "at": 16.05,
            "hot": "n1971"
          },
          {
            "at": 17.21,
            "hot": "n90"
          },
          {
            "at": 21.37,
            "hot": "n10"
          },
          {
            "at": 26.11,
            "line": "interactive"
          },
          {
            "at": 34.93,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 36.09,
            "hot": "s2"
          },
          {
            "at": 37.19,
            "hot": "s3"
          }
        ],
        "ca:laska": [
          {
            "at": 2.97,
            "line": "vision"
          },
          {
            "at": 9.43,
            "line": "matrix"
          },
          {
            "at": 14.81,
            "line": "instincts"
          },
          {
            "at": 16.05,
            "line": "stats"
          },
          {
            "at": 16.05,
            "hot": "n1971"
          },
          {
            "at": 17.21,
            "hot": "n90"
          },
          {
            "at": 21.37,
            "hot": "n10"
          },
          {
            "at": 26.11,
            "line": "interactive"
          },
          {
            "at": 34.93,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 36.09,
            "hot": "s2"
          },
          {
            "at": 37.19,
            "hot": "s3"
          }
        ],
        "fb-laska": [
          {
            "at": 3.7,
            "line": "vision"
          },
          {
            "at": 10.16,
            "line": "matrix"
          },
          {
            "at": 15.54,
            "line": "instincts"
          },
          {
            "at": 16.78,
            "line": "stats"
          },
          {
            "at": 16.78,
            "hot": "n1971"
          },
          {
            "at": 17.94,
            "hot": "n90"
          },
          {
            "at": 22.1,
            "hot": "n10"
          },
          {
            "at": 26.84,
            "line": "interactive"
          },
          {
            "at": 35.66,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 36.82,
            "hot": "s2"
          },
          {
            "at": 37.92,
            "hot": "s3"
          }
        ],
        "ca:fb-laska": [
          {
            "at": 3.7,
            "line": "vision"
          },
          {
            "at": 10.16,
            "line": "matrix"
          },
          {
            "at": 15.54,
            "line": "instincts"
          },
          {
            "at": 16.78,
            "line": "stats"
          },
          {
            "at": 16.78,
            "hot": "n1971"
          },
          {
            "at": 17.94,
            "hot": "n90"
          },
          {
            "at": 22.1,
            "hot": "n10"
          },
          {
            "at": 26.84,
            "line": "interactive"
          },
          {
            "at": 35.66,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 36.82,
            "hot": "s2"
          },
          {
            "at": 37.92,
            "hot": "s3"
          }
        ],
        "london": [
          {
            "at": 3.05,
            "line": "vision"
          },
          {
            "at": 9.81,
            "line": "matrix"
          },
          {
            "at": 15.35,
            "line": "instincts"
          },
          {
            "at": 16.73,
            "line": "stats"
          },
          {
            "at": 16.73,
            "hot": "n1971"
          },
          {
            "at": 18.07,
            "hot": "n90"
          },
          {
            "at": 22.25,
            "hot": "n10"
          },
          {
            "at": 27.35,
            "line": "interactive"
          },
          {
            "at": 36.53,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.71,
            "hot": "s2"
          },
          {
            "at": 38.75,
            "hot": "s3"
          }
        ],
        "ca:london": [
          {
            "at": 3.05,
            "line": "vision"
          },
          {
            "at": 9.81,
            "line": "matrix"
          },
          {
            "at": 15.35,
            "line": "instincts"
          },
          {
            "at": 16.73,
            "line": "stats"
          },
          {
            "at": 16.73,
            "hot": "n1971"
          },
          {
            "at": 18.07,
            "hot": "n90"
          },
          {
            "at": 22.25,
            "hot": "n10"
          },
          {
            "at": 27.35,
            "line": "interactive"
          },
          {
            "at": 36.53,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.71,
            "hot": "s2"
          },
          {
            "at": 38.75,
            "hot": "s3"
          }
        ],
        "fb-london": [
          {
            "at": 3.78,
            "line": "vision"
          },
          {
            "at": 10.54,
            "line": "matrix"
          },
          {
            "at": 16.08,
            "line": "instincts"
          },
          {
            "at": 17.46,
            "line": "stats"
          },
          {
            "at": 17.46,
            "hot": "n1971"
          },
          {
            "at": 18.8,
            "hot": "n90"
          },
          {
            "at": 22.98,
            "hot": "n10"
          },
          {
            "at": 28.08,
            "line": "interactive"
          },
          {
            "at": 37.26,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.44,
            "hot": "s2"
          },
          {
            "at": 39.48,
            "hot": "s3"
          }
        ],
        "ca:fb-london": [
          {
            "at": 3.78,
            "line": "vision"
          },
          {
            "at": 10.54,
            "line": "matrix"
          },
          {
            "at": 16.08,
            "line": "instincts"
          },
          {
            "at": 17.46,
            "line": "stats"
          },
          {
            "at": 17.46,
            "hot": "n1971"
          },
          {
            "at": 18.8,
            "hot": "n90"
          },
          {
            "at": 22.98,
            "hot": "n10"
          },
          {
            "at": 28.08,
            "line": "interactive"
          },
          {
            "at": 37.26,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.44,
            "hot": "s2"
          },
          {
            "at": 39.48,
            "hot": "s3"
          }
        ],
        "michael": [
          {
            "at": 2.95,
            "line": "vision"
          },
          {
            "at": 9.85,
            "line": "matrix"
          },
          {
            "at": 14.97,
            "line": "instincts"
          },
          {
            "at": 16.49,
            "line": "stats"
          },
          {
            "at": 16.49,
            "hot": "n1971"
          },
          {
            "at": 17.87,
            "hot": "n90"
          },
          {
            "at": 22.21,
            "hot": "n10"
          },
          {
            "at": 27.39,
            "line": "interactive"
          },
          {
            "at": 36.53,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.63,
            "hot": "s2"
          },
          {
            "at": 38.65,
            "hot": "s3"
          }
        ],
        "ca:michael": [
          {
            "at": 2.95,
            "line": "vision"
          },
          {
            "at": 9.85,
            "line": "matrix"
          },
          {
            "at": 14.97,
            "line": "instincts"
          },
          {
            "at": 16.49,
            "line": "stats"
          },
          {
            "at": 16.49,
            "hot": "n1971"
          },
          {
            "at": 17.87,
            "hot": "n90"
          },
          {
            "at": 22.21,
            "hot": "n10"
          },
          {
            "at": 27.39,
            "line": "interactive"
          },
          {
            "at": 36.53,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.63,
            "hot": "s2"
          },
          {
            "at": 38.65,
            "hot": "s3"
          }
        ],
        "fb-michael": [
          {
            "at": 3.68,
            "line": "vision"
          },
          {
            "at": 10.58,
            "line": "matrix"
          },
          {
            "at": 15.7,
            "line": "instincts"
          },
          {
            "at": 17.22,
            "line": "stats"
          },
          {
            "at": 17.22,
            "hot": "n1971"
          },
          {
            "at": 18.6,
            "hot": "n90"
          },
          {
            "at": 22.94,
            "hot": "n10"
          },
          {
            "at": 28.12,
            "line": "interactive"
          },
          {
            "at": 37.26,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.36,
            "hot": "s2"
          },
          {
            "at": 39.38,
            "hot": "s3"
          }
        ],
        "ca:fb-michael": [
          {
            "at": 3.68,
            "line": "vision"
          },
          {
            "at": 10.58,
            "line": "matrix"
          },
          {
            "at": 15.7,
            "line": "instincts"
          },
          {
            "at": 17.22,
            "line": "stats"
          },
          {
            "at": 17.22,
            "hot": "n1971"
          },
          {
            "at": 18.6,
            "hot": "n90"
          },
          {
            "at": 22.94,
            "hot": "n10"
          },
          {
            "at": 28.12,
            "line": "interactive"
          },
          {
            "at": 37.26,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.36,
            "hot": "s2"
          },
          {
            "at": 39.38,
            "hot": "s3"
          }
        ],
        "neil": [
          {
            "at": 2.87,
            "line": "vision"
          },
          {
            "at": 9.45,
            "line": "matrix"
          },
          {
            "at": 14.57,
            "line": "instincts"
          },
          {
            "at": 15.99,
            "line": "stats"
          },
          {
            "at": 15.99,
            "hot": "n1971"
          },
          {
            "at": 17.15,
            "hot": "n90"
          },
          {
            "at": 21.33,
            "hot": "n10"
          },
          {
            "at": 26.53,
            "line": "interactive"
          },
          {
            "at": 35.71,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 36.93,
            "hot": "s2"
          },
          {
            "at": 38.07,
            "hot": "s3"
          }
        ],
        "ca:neil": [
          {
            "at": 2.87,
            "line": "vision"
          },
          {
            "at": 9.45,
            "line": "matrix"
          },
          {
            "at": 14.57,
            "line": "instincts"
          },
          {
            "at": 15.99,
            "line": "stats"
          },
          {
            "at": 15.99,
            "hot": "n1971"
          },
          {
            "at": 17.15,
            "hot": "n90"
          },
          {
            "at": 21.33,
            "hot": "n10"
          },
          {
            "at": 26.53,
            "line": "interactive"
          },
          {
            "at": 35.71,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 36.93,
            "hot": "s2"
          },
          {
            "at": 38.07,
            "hot": "s3"
          }
        ],
        "fb-neil": [
          {
            "at": 3.6,
            "line": "vision"
          },
          {
            "at": 10.17,
            "line": "matrix"
          },
          {
            "at": 15.3,
            "line": "instincts"
          },
          {
            "at": 16.72,
            "line": "stats"
          },
          {
            "at": 16.72,
            "hot": "n1971"
          },
          {
            "at": 17.88,
            "hot": "n90"
          },
          {
            "at": 22.06,
            "hot": "n10"
          },
          {
            "at": 27.26,
            "line": "interactive"
          },
          {
            "at": 36.44,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.66,
            "hot": "s2"
          },
          {
            "at": 38.8,
            "hot": "s3"
          }
        ],
        "ca:fb-neil": [
          {
            "at": 3.6,
            "line": "vision"
          },
          {
            "at": 10.17,
            "line": "matrix"
          },
          {
            "at": 15.3,
            "line": "instincts"
          },
          {
            "at": 16.72,
            "line": "stats"
          },
          {
            "at": 16.72,
            "hot": "n1971"
          },
          {
            "at": 17.88,
            "hot": "n90"
          },
          {
            "at": 22.06,
            "hot": "n10"
          },
          {
            "at": 27.26,
            "line": "interactive"
          },
          {
            "at": 36.44,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.66,
            "hot": "s2"
          },
          {
            "at": 38.8,
            "hot": "s3"
          }
        ],
        "nichelle": [
          {
            "at": 2.87,
            "line": "vision"
          },
          {
            "at": 9.59,
            "line": "matrix"
          },
          {
            "at": 14.87,
            "line": "instincts"
          },
          {
            "at": 16.03,
            "line": "stats"
          },
          {
            "at": 16.03,
            "hot": "n1971"
          },
          {
            "at": 17.13,
            "hot": "n90"
          },
          {
            "at": 21.21,
            "hot": "n10"
          },
          {
            "at": 26.39,
            "line": "interactive"
          },
          {
            "at": 35.25,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 36.41,
            "hot": "s2"
          },
          {
            "at": 37.43,
            "hot": "s3"
          }
        ],
        "ca:nichelle": [
          {
            "at": 2.87,
            "line": "vision"
          },
          {
            "at": 9.59,
            "line": "matrix"
          },
          {
            "at": 14.87,
            "line": "instincts"
          },
          {
            "at": 16.03,
            "line": "stats"
          },
          {
            "at": 16.03,
            "hot": "n1971"
          },
          {
            "at": 17.13,
            "hot": "n90"
          },
          {
            "at": 21.21,
            "hot": "n10"
          },
          {
            "at": 26.39,
            "line": "interactive"
          },
          {
            "at": 35.25,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 36.41,
            "hot": "s2"
          },
          {
            "at": 37.43,
            "hot": "s3"
          }
        ],
        "fb-nichelle": [
          {
            "at": 3.6,
            "line": "vision"
          },
          {
            "at": 10.32,
            "line": "matrix"
          },
          {
            "at": 15.59,
            "line": "instincts"
          },
          {
            "at": 16.76,
            "line": "stats"
          },
          {
            "at": 16.76,
            "hot": "n1971"
          },
          {
            "at": 17.86,
            "hot": "n90"
          },
          {
            "at": 21.94,
            "hot": "n10"
          },
          {
            "at": 27.12,
            "line": "interactive"
          },
          {
            "at": 35.98,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.14,
            "hot": "s2"
          },
          {
            "at": 38.16,
            "hot": "s3"
          }
        ],
        "ca:fb-nichelle": [
          {
            "at": 3.6,
            "line": "vision"
          },
          {
            "at": 10.32,
            "line": "matrix"
          },
          {
            "at": 15.59,
            "line": "instincts"
          },
          {
            "at": 16.76,
            "line": "stats"
          },
          {
            "at": 16.76,
            "hot": "n1971"
          },
          {
            "at": 17.86,
            "hot": "n90"
          },
          {
            "at": 21.94,
            "hot": "n10"
          },
          {
            "at": 27.12,
            "line": "interactive"
          },
          {
            "at": 35.98,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.14,
            "hot": "s2"
          },
          {
            "at": 38.16,
            "hot": "s3"
          }
        ],
        "paul": [
          {
            "at": 2.87,
            "line": "vision"
          },
          {
            "at": 9.73,
            "line": "matrix"
          },
          {
            "at": 15.17,
            "line": "instincts"
          },
          {
            "at": 16.53,
            "line": "stats"
          },
          {
            "at": 16.53,
            "hot": "n1971"
          },
          {
            "at": 17.85,
            "hot": "n90"
          },
          {
            "at": 22.25,
            "hot": "n10"
          },
          {
            "at": 27.45,
            "line": "interactive"
          },
          {
            "at": 36.51,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.73,
            "hot": "s2"
          },
          {
            "at": 38.87,
            "hot": "s3"
          }
        ],
        "ca:paul": [
          {
            "at": 2.87,
            "line": "vision"
          },
          {
            "at": 9.73,
            "line": "matrix"
          },
          {
            "at": 15.17,
            "line": "instincts"
          },
          {
            "at": 16.53,
            "line": "stats"
          },
          {
            "at": 16.53,
            "hot": "n1971"
          },
          {
            "at": 17.85,
            "hot": "n90"
          },
          {
            "at": 22.25,
            "hot": "n10"
          },
          {
            "at": 27.45,
            "line": "interactive"
          },
          {
            "at": 36.51,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.73,
            "hot": "s2"
          },
          {
            "at": 38.87,
            "hot": "s3"
          }
        ],
        "fb-paul": [
          {
            "at": 3.6,
            "line": "vision"
          },
          {
            "at": 10.46,
            "line": "matrix"
          },
          {
            "at": 15.9,
            "line": "instincts"
          },
          {
            "at": 17.26,
            "line": "stats"
          },
          {
            "at": 17.26,
            "hot": "n1971"
          },
          {
            "at": 18.58,
            "hot": "n90"
          },
          {
            "at": 22.98,
            "hot": "n10"
          },
          {
            "at": 28.18,
            "line": "interactive"
          },
          {
            "at": 37.24,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.46,
            "hot": "s2"
          },
          {
            "at": 39.6,
            "hot": "s3"
          }
        ],
        "ca:fb-paul": [
          {
            "at": 3.6,
            "line": "vision"
          },
          {
            "at": 10.46,
            "line": "matrix"
          },
          {
            "at": 15.9,
            "line": "instincts"
          },
          {
            "at": 17.26,
            "line": "stats"
          },
          {
            "at": 17.26,
            "hot": "n1971"
          },
          {
            "at": 18.58,
            "hot": "n90"
          },
          {
            "at": 22.98,
            "hot": "n10"
          },
          {
            "at": 28.18,
            "line": "interactive"
          },
          {
            "at": 37.24,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.46,
            "hot": "s2"
          },
          {
            "at": 39.6,
            "hot": "s3"
          }
        ],
        "randy": [
          {
            "at": 2.89,
            "line": "vision"
          },
          {
            "at": 9.43,
            "line": "matrix"
          },
          {
            "at": 14.55,
            "line": "instincts"
          },
          {
            "at": 15.69,
            "line": "stats"
          },
          {
            "at": 15.69,
            "hot": "n1971"
          },
          {
            "at": 17.03,
            "hot": "n90"
          },
          {
            "at": 21.01,
            "hot": "n10"
          },
          {
            "at": 25.95,
            "line": "interactive"
          },
          {
            "at": 35.09,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 36.27,
            "hot": "s2"
          },
          {
            "at": 37.37,
            "hot": "s3"
          }
        ],
        "ca:randy": [
          {
            "at": 2.89,
            "line": "vision"
          },
          {
            "at": 9.43,
            "line": "matrix"
          },
          {
            "at": 14.55,
            "line": "instincts"
          },
          {
            "at": 15.69,
            "line": "stats"
          },
          {
            "at": 15.69,
            "hot": "n1971"
          },
          {
            "at": 17.03,
            "hot": "n90"
          },
          {
            "at": 21.01,
            "hot": "n10"
          },
          {
            "at": 25.95,
            "line": "interactive"
          },
          {
            "at": 35.09,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 36.27,
            "hot": "s2"
          },
          {
            "at": 37.37,
            "hot": "s3"
          }
        ],
        "fb-randy": [
          {
            "at": 3.62,
            "line": "vision"
          },
          {
            "at": 10.16,
            "line": "matrix"
          },
          {
            "at": 15.28,
            "line": "instincts"
          },
          {
            "at": 16.42,
            "line": "stats"
          },
          {
            "at": 16.42,
            "hot": "n1971"
          },
          {
            "at": 17.76,
            "hot": "n90"
          },
          {
            "at": 21.74,
            "hot": "n10"
          },
          {
            "at": 26.68,
            "line": "interactive"
          },
          {
            "at": 35.82,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.0,
            "hot": "s2"
          },
          {
            "at": 38.1,
            "hot": "s3"
          }
        ],
        "ca:fb-randy": [
          {
            "at": 3.62,
            "line": "vision"
          },
          {
            "at": 10.16,
            "line": "matrix"
          },
          {
            "at": 15.28,
            "line": "instincts"
          },
          {
            "at": 16.42,
            "line": "stats"
          },
          {
            "at": 16.42,
            "hot": "n1971"
          },
          {
            "at": 17.76,
            "hot": "n90"
          },
          {
            "at": 21.74,
            "hot": "n10"
          },
          {
            "at": 26.68,
            "line": "interactive"
          },
          {
            "at": 35.82,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.0,
            "hot": "s2"
          },
          {
            "at": 38.1,
            "hot": "s3"
          }
        ],
        "rob": [
          {
            "at": 2.63,
            "line": "vision"
          },
          {
            "at": 9.43,
            "line": "matrix"
          },
          {
            "at": 14.49,
            "line": "instincts"
          },
          {
            "at": 15.77,
            "line": "stats"
          },
          {
            "at": 15.77,
            "hot": "n1971"
          },
          {
            "at": 17.01,
            "hot": "n90"
          },
          {
            "at": 21.17,
            "hot": "n10"
          },
          {
            "at": 26.19,
            "line": "interactive"
          },
          {
            "at": 35.13,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 36.47,
            "hot": "s2"
          },
          {
            "at": 37.61,
            "hot": "s3"
          }
        ],
        "ca:rob": [
          {
            "at": 2.63,
            "line": "vision"
          },
          {
            "at": 9.43,
            "line": "matrix"
          },
          {
            "at": 14.49,
            "line": "instincts"
          },
          {
            "at": 15.77,
            "line": "stats"
          },
          {
            "at": 15.77,
            "hot": "n1971"
          },
          {
            "at": 17.01,
            "hot": "n90"
          },
          {
            "at": 21.17,
            "hot": "n10"
          },
          {
            "at": 26.19,
            "line": "interactive"
          },
          {
            "at": 35.13,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 36.47,
            "hot": "s2"
          },
          {
            "at": 37.61,
            "hot": "s3"
          }
        ],
        "fb-rob": [
          {
            "at": 3.36,
            "line": "vision"
          },
          {
            "at": 10.16,
            "line": "matrix"
          },
          {
            "at": 15.22,
            "line": "instincts"
          },
          {
            "at": 16.5,
            "line": "stats"
          },
          {
            "at": 16.5,
            "hot": "n1971"
          },
          {
            "at": 17.74,
            "hot": "n90"
          },
          {
            "at": 21.9,
            "hot": "n10"
          },
          {
            "at": 26.92,
            "line": "interactive"
          },
          {
            "at": 35.86,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.2,
            "hot": "s2"
          },
          {
            "at": 38.34,
            "hot": "s3"
          }
        ],
        "ca:fb-rob": [
          {
            "at": 3.36,
            "line": "vision"
          },
          {
            "at": 10.16,
            "line": "matrix"
          },
          {
            "at": 15.22,
            "line": "instincts"
          },
          {
            "at": 16.5,
            "line": "stats"
          },
          {
            "at": 16.5,
            "hot": "n1971"
          },
          {
            "at": 17.74,
            "hot": "n90"
          },
          {
            "at": 21.9,
            "hot": "n10"
          },
          {
            "at": 26.92,
            "line": "interactive"
          },
          {
            "at": 35.86,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.2,
            "hot": "s2"
          },
          {
            "at": 38.34,
            "hot": "s3"
          }
        ],
        "ron": [
          {
            "at": 2.81,
            "line": "vision"
          },
          {
            "at": 9.65,
            "line": "matrix"
          },
          {
            "at": 15.09,
            "line": "instincts"
          },
          {
            "at": 16.59,
            "line": "stats"
          },
          {
            "at": 16.59,
            "hot": "n1971"
          },
          {
            "at": 17.87,
            "hot": "n90"
          },
          {
            "at": 22.15,
            "hot": "n10"
          },
          {
            "at": 27.33,
            "line": "interactive"
          },
          {
            "at": 36.33,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.57,
            "hot": "s2"
          },
          {
            "at": 38.65,
            "hot": "s3"
          }
        ],
        "ca:ron": [
          {
            "at": 2.81,
            "line": "vision"
          },
          {
            "at": 9.65,
            "line": "matrix"
          },
          {
            "at": 15.09,
            "line": "instincts"
          },
          {
            "at": 16.59,
            "line": "stats"
          },
          {
            "at": 16.59,
            "hot": "n1971"
          },
          {
            "at": 17.87,
            "hot": "n90"
          },
          {
            "at": 22.15,
            "hot": "n10"
          },
          {
            "at": 27.33,
            "line": "interactive"
          },
          {
            "at": 36.33,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.57,
            "hot": "s2"
          },
          {
            "at": 38.65,
            "hot": "s3"
          }
        ],
        "fb-ron": [
          {
            "at": 3.54,
            "line": "vision"
          },
          {
            "at": 10.38,
            "line": "matrix"
          },
          {
            "at": 15.82,
            "line": "instincts"
          },
          {
            "at": 17.32,
            "line": "stats"
          },
          {
            "at": 17.32,
            "hot": "n1971"
          },
          {
            "at": 18.6,
            "hot": "n90"
          },
          {
            "at": 22.88,
            "hot": "n10"
          },
          {
            "at": 28.06,
            "line": "interactive"
          },
          {
            "at": 37.06,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.3,
            "hot": "s2"
          },
          {
            "at": 39.38,
            "hot": "s3"
          }
        ],
        "ca:fb-ron": [
          {
            "at": 3.54,
            "line": "vision"
          },
          {
            "at": 10.38,
            "line": "matrix"
          },
          {
            "at": 15.82,
            "line": "instincts"
          },
          {
            "at": 17.32,
            "line": "stats"
          },
          {
            "at": 17.32,
            "hot": "n1971"
          },
          {
            "at": 18.6,
            "hot": "n90"
          },
          {
            "at": 22.88,
            "hot": "n10"
          },
          {
            "at": 28.06,
            "line": "interactive"
          },
          {
            "at": 37.06,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.3,
            "hot": "s2"
          },
          {
            "at": 39.38,
            "hot": "s3"
          }
        ],
        "shane": [
          {
            "at": 2.87,
            "line": "vision"
          },
          {
            "at": 10.09,
            "line": "matrix"
          },
          {
            "at": 15.47,
            "line": "instincts"
          },
          {
            "at": 16.99,
            "line": "stats"
          },
          {
            "at": 16.99,
            "hot": "n1971"
          },
          {
            "at": 18.27,
            "hot": "n90"
          },
          {
            "at": 23.15,
            "hot": "n10"
          },
          {
            "at": 27.97,
            "line": "interactive"
          },
          {
            "at": 37.27,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.61,
            "hot": "s2"
          },
          {
            "at": 39.67,
            "hot": "s3"
          }
        ],
        "ca:shane": [
          {
            "at": 2.87,
            "line": "vision"
          },
          {
            "at": 10.09,
            "line": "matrix"
          },
          {
            "at": 15.47,
            "line": "instincts"
          },
          {
            "at": 16.99,
            "line": "stats"
          },
          {
            "at": 16.99,
            "hot": "n1971"
          },
          {
            "at": 18.27,
            "hot": "n90"
          },
          {
            "at": 23.15,
            "hot": "n10"
          },
          {
            "at": 27.97,
            "line": "interactive"
          },
          {
            "at": 37.27,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.61,
            "hot": "s2"
          },
          {
            "at": 39.67,
            "hot": "s3"
          }
        ],
        "fb-shane": [
          {
            "at": 3.6,
            "line": "vision"
          },
          {
            "at": 10.82,
            "line": "matrix"
          },
          {
            "at": 16.2,
            "line": "instincts"
          },
          {
            "at": 17.72,
            "line": "stats"
          },
          {
            "at": 17.72,
            "hot": "n1971"
          },
          {
            "at": 19.0,
            "hot": "n90"
          },
          {
            "at": 23.88,
            "hot": "n10"
          },
          {
            "at": 28.7,
            "line": "interactive"
          },
          {
            "at": 38.0,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 39.34,
            "hot": "s2"
          },
          {
            "at": 40.4,
            "hot": "s3"
          }
        ],
        "ca:fb-shane": [
          {
            "at": 3.6,
            "line": "vision"
          },
          {
            "at": 10.82,
            "line": "matrix"
          },
          {
            "at": 16.2,
            "line": "instincts"
          },
          {
            "at": 17.72,
            "line": "stats"
          },
          {
            "at": 17.72,
            "hot": "n1971"
          },
          {
            "at": 19.0,
            "hot": "n90"
          },
          {
            "at": 23.88,
            "hot": "n10"
          },
          {
            "at": 28.7,
            "line": "interactive"
          },
          {
            "at": 38.0,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 39.34,
            "hot": "s2"
          },
          {
            "at": 40.4,
            "hot": "s3"
          }
        ],
        "suzanne": [
          {
            "at": 3.03,
            "line": "vision"
          },
          {
            "at": 9.69,
            "line": "matrix"
          },
          {
            "at": 14.93,
            "line": "instincts"
          },
          {
            "at": 16.53,
            "line": "stats"
          },
          {
            "at": 16.53,
            "hot": "n1971"
          },
          {
            "at": 17.81,
            "hot": "n90"
          },
          {
            "at": 22.41,
            "hot": "n10"
          },
          {
            "at": 27.31,
            "line": "interactive"
          },
          {
            "at": 37.03,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.17,
            "hot": "s2"
          },
          {
            "at": 39.31,
            "hot": "s3"
          }
        ],
        "ca:suzanne": [
          {
            "at": 3.03,
            "line": "vision"
          },
          {
            "at": 9.69,
            "line": "matrix"
          },
          {
            "at": 14.93,
            "line": "instincts"
          },
          {
            "at": 16.53,
            "line": "stats"
          },
          {
            "at": 16.53,
            "hot": "n1971"
          },
          {
            "at": 17.81,
            "hot": "n90"
          },
          {
            "at": 22.41,
            "hot": "n10"
          },
          {
            "at": 27.31,
            "line": "interactive"
          },
          {
            "at": 37.03,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.17,
            "hot": "s2"
          },
          {
            "at": 39.31,
            "hot": "s3"
          }
        ],
        "fb-suzanne": [
          {
            "at": 3.76,
            "line": "vision"
          },
          {
            "at": 10.42,
            "line": "matrix"
          },
          {
            "at": 15.66,
            "line": "instincts"
          },
          {
            "at": 17.26,
            "line": "stats"
          },
          {
            "at": 17.26,
            "hot": "n1971"
          },
          {
            "at": 18.54,
            "hot": "n90"
          },
          {
            "at": 23.14,
            "hot": "n10"
          },
          {
            "at": 28.04,
            "line": "interactive"
          },
          {
            "at": 37.76,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.9,
            "hot": "s2"
          },
          {
            "at": 40.04,
            "hot": "s3"
          }
        ],
        "ca:fb-suzanne": [
          {
            "at": 3.76,
            "line": "vision"
          },
          {
            "at": 10.42,
            "line": "matrix"
          },
          {
            "at": 15.66,
            "line": "instincts"
          },
          {
            "at": 17.26,
            "line": "stats"
          },
          {
            "at": 17.26,
            "hot": "n1971"
          },
          {
            "at": 18.54,
            "hot": "n90"
          },
          {
            "at": 23.14,
            "hot": "n10"
          },
          {
            "at": 28.04,
            "line": "interactive"
          },
          {
            "at": 37.76,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.9,
            "hot": "s2"
          },
          {
            "at": 40.04,
            "hot": "s3"
          }
        ],
        "taylor": [
          {
            "at": 2.79,
            "line": "vision"
          },
          {
            "at": 9.71,
            "line": "matrix"
          },
          {
            "at": 15.27,
            "line": "instincts"
          },
          {
            "at": 16.73,
            "line": "stats"
          },
          {
            "at": 16.73,
            "hot": "n1971"
          },
          {
            "at": 18.09,
            "hot": "n90"
          },
          {
            "at": 22.69,
            "hot": "n10"
          },
          {
            "at": 27.81,
            "line": "interactive"
          },
          {
            "at": 37.05,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.19,
            "hot": "s2"
          },
          {
            "at": 39.27,
            "hot": "s3"
          }
        ],
        "ca:taylor": [
          {
            "at": 2.79,
            "line": "vision"
          },
          {
            "at": 9.71,
            "line": "matrix"
          },
          {
            "at": 15.27,
            "line": "instincts"
          },
          {
            "at": 16.73,
            "line": "stats"
          },
          {
            "at": 16.73,
            "hot": "n1971"
          },
          {
            "at": 18.09,
            "hot": "n90"
          },
          {
            "at": 22.69,
            "hot": "n10"
          },
          {
            "at": 27.81,
            "line": "interactive"
          },
          {
            "at": 37.05,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.19,
            "hot": "s2"
          },
          {
            "at": 39.27,
            "hot": "s3"
          }
        ],
        "fb-taylor": [
          {
            "at": 3.52,
            "line": "vision"
          },
          {
            "at": 10.44,
            "line": "matrix"
          },
          {
            "at": 16.0,
            "line": "instincts"
          },
          {
            "at": 17.46,
            "line": "stats"
          },
          {
            "at": 17.46,
            "hot": "n1971"
          },
          {
            "at": 18.82,
            "hot": "n90"
          },
          {
            "at": 23.42,
            "hot": "n10"
          },
          {
            "at": 28.54,
            "line": "interactive"
          },
          {
            "at": 37.78,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.92,
            "hot": "s2"
          },
          {
            "at": 40.0,
            "hot": "s3"
          }
        ],
        "ca:fb-taylor": [
          {
            "at": 3.52,
            "line": "vision"
          },
          {
            "at": 10.44,
            "line": "matrix"
          },
          {
            "at": 16.0,
            "line": "instincts"
          },
          {
            "at": 17.46,
            "line": "stats"
          },
          {
            "at": 17.46,
            "hot": "n1971"
          },
          {
            "at": 18.82,
            "hot": "n90"
          },
          {
            "at": 23.42,
            "hot": "n10"
          },
          {
            "at": 28.54,
            "line": "interactive"
          },
          {
            "at": 37.78,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.92,
            "hot": "s2"
          },
          {
            "at": 40.0,
            "hot": "s3"
          }
        ],
        "troy": [
          {
            "at": 2.93,
            "line": "vision"
          },
          {
            "at": 9.89,
            "line": "matrix"
          },
          {
            "at": 15.35,
            "line": "instincts"
          },
          {
            "at": 16.91,
            "line": "stats"
          },
          {
            "at": 16.91,
            "hot": "n1971"
          },
          {
            "at": 18.09,
            "hot": "n90"
          },
          {
            "at": 22.73,
            "hot": "n10"
          },
          {
            "at": 27.87,
            "line": "interactive"
          },
          {
            "at": 37.35,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.59,
            "hot": "s2"
          },
          {
            "at": 39.91,
            "hot": "s3"
          }
        ],
        "ca:troy": [
          {
            "at": 2.93,
            "line": "vision"
          },
          {
            "at": 9.89,
            "line": "matrix"
          },
          {
            "at": 15.35,
            "line": "instincts"
          },
          {
            "at": 16.91,
            "line": "stats"
          },
          {
            "at": 16.91,
            "hot": "n1971"
          },
          {
            "at": 18.09,
            "hot": "n90"
          },
          {
            "at": 22.73,
            "hot": "n10"
          },
          {
            "at": 27.87,
            "line": "interactive"
          },
          {
            "at": 37.35,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 38.59,
            "hot": "s2"
          },
          {
            "at": 39.91,
            "hot": "s3"
          }
        ],
        "fb-troy": [
          {
            "at": 3.66,
            "line": "vision"
          },
          {
            "at": 10.62,
            "line": "matrix"
          },
          {
            "at": 16.08,
            "line": "instincts"
          },
          {
            "at": 17.64,
            "line": "stats"
          },
          {
            "at": 17.64,
            "hot": "n1971"
          },
          {
            "at": 18.82,
            "hot": "n90"
          },
          {
            "at": 23.46,
            "hot": "n10"
          },
          {
            "at": 28.6,
            "line": "interactive"
          },
          {
            "at": 38.08,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 39.32,
            "hot": "s2"
          },
          {
            "at": 40.64,
            "hot": "s3"
          }
        ],
        "ca:fb-troy": [
          {
            "at": 3.66,
            "line": "vision"
          },
          {
            "at": 10.62,
            "line": "matrix"
          },
          {
            "at": 16.08,
            "line": "instincts"
          },
          {
            "at": 17.64,
            "line": "stats"
          },
          {
            "at": 17.64,
            "hot": "n1971"
          },
          {
            "at": 18.82,
            "hot": "n90"
          },
          {
            "at": 23.46,
            "hot": "n10"
          },
          {
            "at": 28.6,
            "line": "interactive"
          },
          {
            "at": 38.08,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 39.32,
            "hot": "s2"
          },
          {
            "at": 40.64,
            "hot": "s3"
          }
        ],
        "veronica": [
          {
            "at": 3.11,
            "line": "vision"
          },
          {
            "at": 10.55,
            "line": "matrix"
          },
          {
            "at": 16.21,
            "line": "instincts"
          },
          {
            "at": 17.77,
            "line": "stats"
          },
          {
            "at": 17.77,
            "hot": "n1971"
          },
          {
            "at": 18.95,
            "hot": "n90"
          },
          {
            "at": 23.91,
            "hot": "n10"
          },
          {
            "at": 29.25,
            "line": "interactive"
          },
          {
            "at": 38.79,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 39.99,
            "hot": "s2"
          },
          {
            "at": 41.09,
            "hot": "s3"
          }
        ],
        "ca:veronica": [
          {
            "at": 3.11,
            "line": "vision"
          },
          {
            "at": 10.55,
            "line": "matrix"
          },
          {
            "at": 16.21,
            "line": "instincts"
          },
          {
            "at": 17.77,
            "line": "stats"
          },
          {
            "at": 17.77,
            "hot": "n1971"
          },
          {
            "at": 18.95,
            "hot": "n90"
          },
          {
            "at": 23.91,
            "hot": "n10"
          },
          {
            "at": 29.25,
            "line": "interactive"
          },
          {
            "at": 38.79,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 39.99,
            "hot": "s2"
          },
          {
            "at": 41.09,
            "hot": "s3"
          }
        ],
        "fb-veronica": [
          {
            "at": 3.84,
            "line": "vision"
          },
          {
            "at": 11.28,
            "line": "matrix"
          },
          {
            "at": 16.94,
            "line": "instincts"
          },
          {
            "at": 18.5,
            "line": "stats"
          },
          {
            "at": 18.5,
            "hot": "n1971"
          },
          {
            "at": 19.68,
            "hot": "n90"
          },
          {
            "at": 24.64,
            "hot": "n10"
          },
          {
            "at": 29.98,
            "line": "interactive"
          },
          {
            "at": 39.52,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 40.72,
            "hot": "s2"
          },
          {
            "at": 41.82,
            "hot": "s3"
          }
        ],
        "ca:fb-veronica": [
          {
            "at": 3.84,
            "line": "vision"
          },
          {
            "at": 11.28,
            "line": "matrix"
          },
          {
            "at": 16.94,
            "line": "instincts"
          },
          {
            "at": 18.5,
            "line": "stats"
          },
          {
            "at": 18.5,
            "hot": "n1971"
          },
          {
            "at": 19.68,
            "hot": "n90"
          },
          {
            "at": 24.64,
            "hot": "n10"
          },
          {
            "at": 29.98,
            "line": "interactive"
          },
          {
            "at": 39.52,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 40.72,
            "hot": "s2"
          },
          {
            "at": 41.82,
            "hot": "s3"
          }
        ],
        "generic": [
          {
            "at": 2.77,
            "line": "vision"
          },
          {
            "at": 9.41,
            "line": "matrix"
          },
          {
            "at": 14.59,
            "line": "instincts"
          },
          {
            "at": 15.71,
            "line": "stats"
          },
          {
            "at": 15.71,
            "hot": "n1971"
          },
          {
            "at": 16.89,
            "hot": "n90"
          },
          {
            "at": 21.45,
            "hot": "n10"
          },
          {
            "at": 26.21,
            "line": "interactive"
          },
          {
            "at": 35.29,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 36.37,
            "hot": "s2"
          },
          {
            "at": 37.33,
            "hot": "s3"
          }
        ],
        "ca:generic": [
          {
            "at": 2.77,
            "line": "vision"
          },
          {
            "at": 9.41,
            "line": "matrix"
          },
          {
            "at": 14.59,
            "line": "instincts"
          },
          {
            "at": 15.71,
            "line": "stats"
          },
          {
            "at": 15.71,
            "hot": "n1971"
          },
          {
            "at": 16.89,
            "hot": "n90"
          },
          {
            "at": 21.45,
            "hot": "n10"
          },
          {
            "at": 26.21,
            "line": "interactive"
          },
          {
            "at": 35.29,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 36.37,
            "hot": "s2"
          },
          {
            "at": 37.33,
            "hot": "s3"
          }
        ],
        "fb-generic": [
          {
            "at": 3.5,
            "line": "vision"
          },
          {
            "at": 10.14,
            "line": "matrix"
          },
          {
            "at": 15.32,
            "line": "instincts"
          },
          {
            "at": 16.44,
            "line": "stats"
          },
          {
            "at": 16.44,
            "hot": "n1971"
          },
          {
            "at": 17.62,
            "hot": "n90"
          },
          {
            "at": 22.18,
            "hot": "n10"
          },
          {
            "at": 26.94,
            "line": "interactive"
          },
          {
            "at": 36.02,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.1,
            "hot": "s2"
          },
          {
            "at": 38.06,
            "hot": "s3"
          }
        ],
        "ca:fb-generic": [
          {
            "at": 3.5,
            "line": "vision"
          },
          {
            "at": 10.14,
            "line": "matrix"
          },
          {
            "at": 15.32,
            "line": "instincts"
          },
          {
            "at": 16.44,
            "line": "stats"
          },
          {
            "at": 16.44,
            "hot": "n1971"
          },
          {
            "at": 17.62,
            "hot": "n90"
          },
          {
            "at": 22.18,
            "hot": "n10"
          },
          {
            "at": 26.94,
            "line": "interactive"
          },
          {
            "at": 36.02,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 37.1,
            "hot": "s2"
          },
          {
            "at": 38.06,
            "hot": "s3"
          }
        ],
        "es:fb-amy": [
          {
            "at": 3.45,
            "line": "vision"
          },
          {
            "at": 11.21,
            "line": "matrix"
          },
          {
            "at": 16.09,
            "line": "instincts"
          },
          {
            "at": 17.79,
            "line": "stats"
          },
          {
            "at": 17.79,
            "hot": "n1971"
          },
          {
            "at": 19.33,
            "hot": "n90"
          },
          {
            "at": 24.33,
            "hot": "n10"
          },
          {
            "at": 30.37,
            "line": "interactive"
          },
          {
            "at": 40.13,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 41.67,
            "hot": "s2"
          },
          {
            "at": 43.25,
            "hot": "s3"
          }
        ],
        "es:fb-andrew": [
          {
            "at": 3.65,
            "line": "vision"
          },
          {
            "at": 11.77,
            "line": "matrix"
          },
          {
            "at": 16.95,
            "line": "instincts"
          },
          {
            "at": 18.95,
            "line": "stats"
          },
          {
            "at": 18.95,
            "hot": "n1971"
          },
          {
            "at": 20.57,
            "hot": "n90"
          },
          {
            "at": 25.55,
            "hot": "n10"
          },
          {
            "at": 31.73,
            "line": "interactive"
          },
          {
            "at": 41.85,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 43.45,
            "hot": "s2"
          },
          {
            "at": 45.09,
            "hot": "s3"
          }
        ],
        "es:fb-charlotte": [
          {
            "at": 3.91,
            "line": "vision"
          },
          {
            "at": 12.11,
            "line": "matrix"
          },
          {
            "at": 17.07,
            "line": "instincts"
          },
          {
            "at": 19.07,
            "line": "stats"
          },
          {
            "at": 19.07,
            "hot": "n1971"
          },
          {
            "at": 20.73,
            "hot": "n90"
          },
          {
            "at": 25.57,
            "hot": "n10"
          },
          {
            "at": 31.95,
            "line": "interactive"
          },
          {
            "at": 42.19,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 43.81,
            "hot": "s2"
          },
          {
            "at": 45.53,
            "hot": "s3"
          }
        ],
        "es:fb-cordell": [
          {
            "at": 3.33,
            "line": "vision"
          },
          {
            "at": 11.61,
            "line": "matrix"
          },
          {
            "at": 16.37,
            "line": "instincts"
          },
          {
            "at": 18.21,
            "line": "stats"
          },
          {
            "at": 18.21,
            "hot": "n1971"
          },
          {
            "at": 19.81,
            "hot": "n90"
          },
          {
            "at": 24.73,
            "hot": "n10"
          },
          {
            "at": 31.27,
            "line": "interactive"
          },
          {
            "at": 41.27,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 42.89,
            "hot": "s2"
          },
          {
            "at": 44.53,
            "hot": "s3"
          }
        ],
        "es:fb-dave": [
          {
            "at": 3.49,
            "line": "vision"
          },
          {
            "at": 12.01,
            "line": "matrix"
          },
          {
            "at": 16.93,
            "line": "instincts"
          },
          {
            "at": 18.95,
            "line": "stats"
          },
          {
            "at": 18.95,
            "hot": "n1971"
          },
          {
            "at": 20.51,
            "hot": "n90"
          },
          {
            "at": 25.37,
            "hot": "n10"
          },
          {
            "at": 31.65,
            "line": "interactive"
          },
          {
            "at": 41.93,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 43.73,
            "hot": "s2"
          },
          {
            "at": 45.55,
            "hot": "s3"
          }
        ],
        "es:fb-desica": [
          {
            "at": 3.45,
            "line": "vision"
          },
          {
            "at": 11.59,
            "line": "matrix"
          },
          {
            "at": 16.61,
            "line": "instincts"
          },
          {
            "at": 18.61,
            "line": "stats"
          },
          {
            "at": 18.61,
            "hot": "n1971"
          },
          {
            "at": 20.23,
            "hot": "n90"
          },
          {
            "at": 25.45,
            "hot": "n10"
          },
          {
            "at": 31.69,
            "line": "interactive"
          },
          {
            "at": 41.73,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 43.31,
            "hot": "s2"
          },
          {
            "at": 44.91,
            "hot": "s3"
          }
        ],
        "es:fb-evan": [
          {
            "at": 3.59,
            "line": "vision"
          },
          {
            "at": 11.73,
            "line": "matrix"
          },
          {
            "at": 16.83,
            "line": "instincts"
          },
          {
            "at": 18.93,
            "line": "stats"
          },
          {
            "at": 18.93,
            "hot": "n1971"
          },
          {
            "at": 20.43,
            "hot": "n90"
          },
          {
            "at": 25.55,
            "hot": "n10"
          },
          {
            "at": 31.43,
            "line": "interactive"
          },
          {
            "at": 41.31,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 42.91,
            "hot": "s2"
          },
          {
            "at": 44.61,
            "hot": "s3"
          }
        ],
        "es:fb-janelle": [
          {
            "at": 3.49,
            "line": "vision"
          },
          {
            "at": 11.73,
            "line": "matrix"
          },
          {
            "at": 16.73,
            "line": "instincts"
          },
          {
            "at": 18.81,
            "line": "stats"
          },
          {
            "at": 18.81,
            "hot": "n1971"
          },
          {
            "at": 20.29,
            "hot": "n90"
          },
          {
            "at": 25.35,
            "hot": "n10"
          },
          {
            "at": 31.35,
            "line": "interactive"
          },
          {
            "at": 41.05,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 42.57,
            "hot": "s2"
          },
          {
            "at": 44.29,
            "hot": "s3"
          }
        ],
        "es:fb-jeremy": [
          {
            "at": 3.49,
            "line": "vision"
          },
          {
            "at": 11.81,
            "line": "matrix"
          },
          {
            "at": 17.15,
            "line": "instincts"
          },
          {
            "at": 19.09,
            "line": "stats"
          },
          {
            "at": 19.09,
            "hot": "n1971"
          },
          {
            "at": 20.59,
            "hot": "n90"
          },
          {
            "at": 26.01,
            "hot": "n10"
          },
          {
            "at": 32.47,
            "line": "interactive"
          },
          {
            "at": 42.95,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 44.57,
            "hot": "s2"
          },
          {
            "at": 46.23,
            "hot": "s3"
          }
        ],
        "es:fb-kevin": [
          {
            "at": 3.59,
            "line": "vision"
          },
          {
            "at": 12.37,
            "line": "matrix"
          },
          {
            "at": 17.45,
            "line": "instincts"
          },
          {
            "at": 19.19,
            "line": "stats"
          },
          {
            "at": 19.19,
            "hot": "n1971"
          },
          {
            "at": 20.65,
            "hot": "n90"
          },
          {
            "at": 25.45,
            "hot": "n10"
          },
          {
            "at": 31.77,
            "line": "interactive"
          },
          {
            "at": 42.13,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 43.77,
            "hot": "s2"
          },
          {
            "at": 45.53,
            "hot": "s3"
          }
        ],
        "es:fb-laska": [
          {
            "at": 3.55,
            "line": "vision"
          },
          {
            "at": 12.47,
            "line": "matrix"
          },
          {
            "at": 17.61,
            "line": "instincts"
          },
          {
            "at": 19.43,
            "line": "stats"
          },
          {
            "at": 19.43,
            "hot": "n1971"
          },
          {
            "at": 20.95,
            "hot": "n90"
          },
          {
            "at": 25.97,
            "hot": "n10"
          },
          {
            "at": 32.61,
            "line": "interactive"
          },
          {
            "at": 43.03,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 44.65,
            "hot": "s2"
          },
          {
            "at": 46.23,
            "hot": "s3"
          }
        ],
        "es:fb-london": [
          {
            "at": 3.59,
            "line": "vision"
          },
          {
            "at": 12.39,
            "line": "matrix"
          },
          {
            "at": 17.45,
            "line": "instincts"
          },
          {
            "at": 19.27,
            "line": "stats"
          },
          {
            "at": 19.27,
            "hot": "n1971"
          },
          {
            "at": 20.73,
            "hot": "n90"
          },
          {
            "at": 26.05,
            "hot": "n10"
          },
          {
            "at": 32.47,
            "line": "interactive"
          },
          {
            "at": 42.45,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 44.19,
            "hot": "s2"
          },
          {
            "at": 45.91,
            "hot": "s3"
          }
        ],
        "es:fb-michael": [
          {
            "at": 3.85,
            "line": "vision"
          },
          {
            "at": 12.71,
            "line": "matrix"
          },
          {
            "at": 17.73,
            "line": "instincts"
          },
          {
            "at": 20.01,
            "line": "stats"
          },
          {
            "at": 20.01,
            "hot": "n1971"
          },
          {
            "at": 21.69,
            "hot": "n90"
          },
          {
            "at": 26.73,
            "hot": "n10"
          },
          {
            "at": 33.09,
            "line": "interactive"
          },
          {
            "at": 43.45,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 45.11,
            "hot": "s2"
          },
          {
            "at": 46.83,
            "hot": "s3"
          }
        ],
        "es:fb-neil": [
          {
            "at": 3.89,
            "line": "vision"
          },
          {
            "at": 12.71,
            "line": "matrix"
          },
          {
            "at": 18.15,
            "line": "instincts"
          },
          {
            "at": 20.11,
            "line": "stats"
          },
          {
            "at": 20.11,
            "hot": "n1971"
          },
          {
            "at": 21.91,
            "hot": "n90"
          },
          {
            "at": 27.37,
            "hot": "n10"
          },
          {
            "at": 33.89,
            "line": "interactive"
          },
          {
            "at": 44.53,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 46.17,
            "hot": "s2"
          },
          {
            "at": 47.97,
            "hot": "s3"
          }
        ],
        "es:fb-nichelle": [
          {
            "at": 3.67,
            "line": "vision"
          },
          {
            "at": 11.97,
            "line": "matrix"
          },
          {
            "at": 16.93,
            "line": "instincts"
          },
          {
            "at": 18.97,
            "line": "stats"
          },
          {
            "at": 18.97,
            "hot": "n1971"
          },
          {
            "at": 20.57,
            "hot": "n90"
          },
          {
            "at": 26.03,
            "hot": "n10"
          },
          {
            "at": 32.21,
            "line": "interactive"
          },
          {
            "at": 42.45,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 44.09,
            "hot": "s2"
          },
          {
            "at": 45.79,
            "hot": "s3"
          }
        ],
        "es:fb-paul": [
          {
            "at": 3.43,
            "line": "vision"
          },
          {
            "at": 12.43,
            "line": "matrix"
          },
          {
            "at": 17.53,
            "line": "instincts"
          },
          {
            "at": 19.33,
            "line": "stats"
          },
          {
            "at": 19.33,
            "hot": "n1971"
          },
          {
            "at": 20.75,
            "hot": "n90"
          },
          {
            "at": 26.05,
            "hot": "n10"
          },
          {
            "at": 32.49,
            "line": "interactive"
          },
          {
            "at": 42.59,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 44.23,
            "hot": "s2"
          },
          {
            "at": 45.95,
            "hot": "s3"
          }
        ],
        "es:fb-randy": [
          {
            "at": 3.45,
            "line": "vision"
          },
          {
            "at": 11.99,
            "line": "matrix"
          },
          {
            "at": 16.99,
            "line": "instincts"
          },
          {
            "at": 18.87,
            "line": "stats"
          },
          {
            "at": 18.87,
            "hot": "n1971"
          },
          {
            "at": 20.41,
            "hot": "n90"
          },
          {
            "at": 25.39,
            "hot": "n10"
          },
          {
            "at": 31.61,
            "line": "interactive"
          },
          {
            "at": 41.35,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 42.97,
            "hot": "s2"
          },
          {
            "at": 44.59,
            "hot": "s3"
          }
        ],
        "es:fb-rob": [
          {
            "at": 3.25,
            "line": "vision"
          },
          {
            "at": 11.09,
            "line": "matrix"
          },
          {
            "at": 16.07,
            "line": "instincts"
          },
          {
            "at": 17.75,
            "line": "stats"
          },
          {
            "at": 17.75,
            "hot": "n1971"
          },
          {
            "at": 19.49,
            "hot": "n90"
          },
          {
            "at": 24.19,
            "hot": "n10"
          },
          {
            "at": 30.13,
            "line": "interactive"
          },
          {
            "at": 39.75,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 41.35,
            "hot": "s2"
          },
          {
            "at": 43.09,
            "hot": "s3"
          }
        ],
        "es:fb-ron": [
          {
            "at": 3.39,
            "line": "vision"
          },
          {
            "at": 11.89,
            "line": "matrix"
          },
          {
            "at": 17.05,
            "line": "instincts"
          },
          {
            "at": 19.17,
            "line": "stats"
          },
          {
            "at": 19.17,
            "hot": "n1971"
          },
          {
            "at": 20.77,
            "hot": "n90"
          },
          {
            "at": 26.17,
            "hot": "n10"
          },
          {
            "at": 32.53,
            "line": "interactive"
          },
          {
            "at": 43.05,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 44.61,
            "hot": "s2"
          },
          {
            "at": 46.23,
            "hot": "s3"
          }
        ],
        "es:fb-shane": [
          {
            "at": 3.51,
            "line": "vision"
          },
          {
            "at": 11.93,
            "line": "matrix"
          },
          {
            "at": 16.77,
            "line": "instincts"
          },
          {
            "at": 18.93,
            "line": "stats"
          },
          {
            "at": 18.93,
            "hot": "n1971"
          },
          {
            "at": 20.43,
            "hot": "n90"
          },
          {
            "at": 25.25,
            "hot": "n10"
          },
          {
            "at": 31.57,
            "line": "interactive"
          },
          {
            "at": 41.21,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 42.89,
            "hot": "s2"
          },
          {
            "at": 44.53,
            "hot": "s3"
          }
        ],
        "es:fb-suzanne": [
          {
            "at": 3.87,
            "line": "vision"
          },
          {
            "at": 12.51,
            "line": "matrix"
          },
          {
            "at": 17.49,
            "line": "instincts"
          },
          {
            "at": 19.21,
            "line": "stats"
          },
          {
            "at": 19.21,
            "hot": "n1971"
          },
          {
            "at": 20.77,
            "hot": "n90"
          },
          {
            "at": 25.99,
            "hot": "n10"
          },
          {
            "at": 31.99,
            "line": "interactive"
          },
          {
            "at": 41.79,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 43.41,
            "hot": "s2"
          },
          {
            "at": 44.89,
            "hot": "s3"
          }
        ],
        "es:fb-taylor": [
          {
            "at": 3.47,
            "line": "vision"
          },
          {
            "at": 11.95,
            "line": "matrix"
          },
          {
            "at": 16.89,
            "line": "instincts"
          },
          {
            "at": 18.93,
            "line": "stats"
          },
          {
            "at": 18.93,
            "hot": "n1971"
          },
          {
            "at": 20.65,
            "hot": "n90"
          },
          {
            "at": 25.97,
            "hot": "n10"
          },
          {
            "at": 32.47,
            "line": "interactive"
          },
          {
            "at": 43.03,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 44.65,
            "hot": "s2"
          },
          {
            "at": 46.19,
            "hot": "s3"
          }
        ],
        "es:fb-troy": [
          {
            "at": 3.61,
            "line": "vision"
          },
          {
            "at": 12.71,
            "line": "matrix"
          },
          {
            "at": 17.87,
            "line": "instincts"
          },
          {
            "at": 19.87,
            "line": "stats"
          },
          {
            "at": 19.87,
            "hot": "n1971"
          },
          {
            "at": 21.63,
            "hot": "n90"
          },
          {
            "at": 27.37,
            "hot": "n10"
          },
          {
            "at": 34.19,
            "line": "interactive"
          },
          {
            "at": 44.77,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 46.61,
            "hot": "s2"
          },
          {
            "at": 48.39,
            "hot": "s3"
          }
        ],
        "es:fb-veronica": [
          {
            "at": 3.79,
            "line": "vision"
          },
          {
            "at": 12.49,
            "line": "matrix"
          },
          {
            "at": 17.51,
            "line": "instincts"
          },
          {
            "at": 19.25,
            "line": "stats"
          },
          {
            "at": 19.25,
            "hot": "n1971"
          },
          {
            "at": 20.73,
            "hot": "n90"
          },
          {
            "at": 26.21,
            "hot": "n10"
          },
          {
            "at": 32.51,
            "line": "interactive"
          },
          {
            "at": 42.53,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 44.19,
            "hot": "s2"
          },
          {
            "at": 45.81,
            "hot": "s3"
          }
        ],
        "es:fb-generic": [
          {
            "at": 3.83,
            "line": "vision"
          },
          {
            "at": 12.63,
            "line": "matrix"
          },
          {
            "at": 17.89,
            "line": "instincts"
          },
          {
            "at": 19.93,
            "line": "stats"
          },
          {
            "at": 19.93,
            "hot": "n1971"
          },
          {
            "at": 21.65,
            "hot": "n90"
          },
          {
            "at": 26.93,
            "hot": "n10"
          },
          {
            "at": 33.53,
            "line": "interactive"
          },
          {
            "at": 43.77,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 45.43,
            "hot": "s2"
          },
          {
            "at": 47.15,
            "hot": "s3"
          }
        ],
        "es:full-amy": [
          {
            "at": 2.69,
            "line": "vision"
          },
          {
            "at": 10.45,
            "line": "matrix"
          },
          {
            "at": 15.33,
            "line": "instincts"
          },
          {
            "at": 17.03,
            "line": "stats"
          },
          {
            "at": 17.03,
            "hot": "n1971"
          },
          {
            "at": 18.57,
            "hot": "n90"
          },
          {
            "at": 23.57,
            "hot": "n10"
          },
          {
            "at": 29.61,
            "line": "interactive"
          },
          {
            "at": 39.37,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 40.91,
            "hot": "s2"
          },
          {
            "at": 42.49,
            "hot": "s3"
          }
        ],
        "es:full-andrew": [
          {
            "at": 2.89,
            "line": "vision"
          },
          {
            "at": 11.01,
            "line": "matrix"
          },
          {
            "at": 16.19,
            "line": "instincts"
          },
          {
            "at": 18.19,
            "line": "stats"
          },
          {
            "at": 18.19,
            "hot": "n1971"
          },
          {
            "at": 19.81,
            "hot": "n90"
          },
          {
            "at": 24.79,
            "hot": "n10"
          },
          {
            "at": 30.97,
            "line": "interactive"
          },
          {
            "at": 41.09,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 42.69,
            "hot": "s2"
          },
          {
            "at": 44.33,
            "hot": "s3"
          }
        ],
        "es:full-charlotte": [
          {
            "at": 3.15,
            "line": "vision"
          },
          {
            "at": 11.35,
            "line": "matrix"
          },
          {
            "at": 16.31,
            "line": "instincts"
          },
          {
            "at": 18.31,
            "line": "stats"
          },
          {
            "at": 18.31,
            "hot": "n1971"
          },
          {
            "at": 19.97,
            "hot": "n90"
          },
          {
            "at": 24.81,
            "hot": "n10"
          },
          {
            "at": 31.19,
            "line": "interactive"
          },
          {
            "at": 41.43,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 43.05,
            "hot": "s2"
          },
          {
            "at": 44.77,
            "hot": "s3"
          }
        ],
        "es:full-cordell": [
          {
            "at": 2.57,
            "line": "vision"
          },
          {
            "at": 10.85,
            "line": "matrix"
          },
          {
            "at": 15.61,
            "line": "instincts"
          },
          {
            "at": 17.45,
            "line": "stats"
          },
          {
            "at": 17.45,
            "hot": "n1971"
          },
          {
            "at": 19.05,
            "hot": "n90"
          },
          {
            "at": 23.97,
            "hot": "n10"
          },
          {
            "at": 30.51,
            "line": "interactive"
          },
          {
            "at": 40.51,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 42.13,
            "hot": "s2"
          },
          {
            "at": 43.77,
            "hot": "s3"
          }
        ],
        "es:full-dave": [
          {
            "at": 2.73,
            "line": "vision"
          },
          {
            "at": 11.25,
            "line": "matrix"
          },
          {
            "at": 16.17,
            "line": "instincts"
          },
          {
            "at": 18.19,
            "line": "stats"
          },
          {
            "at": 18.19,
            "hot": "n1971"
          },
          {
            "at": 19.75,
            "hot": "n90"
          },
          {
            "at": 24.61,
            "hot": "n10"
          },
          {
            "at": 30.89,
            "line": "interactive"
          },
          {
            "at": 41.17,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 42.97,
            "hot": "s2"
          },
          {
            "at": 44.79,
            "hot": "s3"
          }
        ],
        "es:full-desica": [
          {
            "at": 2.69,
            "line": "vision"
          },
          {
            "at": 10.83,
            "line": "matrix"
          },
          {
            "at": 15.85,
            "line": "instincts"
          },
          {
            "at": 17.85,
            "line": "stats"
          },
          {
            "at": 17.85,
            "hot": "n1971"
          },
          {
            "at": 19.47,
            "hot": "n90"
          },
          {
            "at": 24.69,
            "hot": "n10"
          },
          {
            "at": 30.93,
            "line": "interactive"
          },
          {
            "at": 40.97,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 42.55,
            "hot": "s2"
          },
          {
            "at": 44.15,
            "hot": "s3"
          }
        ],
        "es:full-evan": [
          {
            "at": 2.83,
            "line": "vision"
          },
          {
            "at": 10.97,
            "line": "matrix"
          },
          {
            "at": 16.07,
            "line": "instincts"
          },
          {
            "at": 18.17,
            "line": "stats"
          },
          {
            "at": 18.17,
            "hot": "n1971"
          },
          {
            "at": 19.67,
            "hot": "n90"
          },
          {
            "at": 24.79,
            "hot": "n10"
          },
          {
            "at": 30.67,
            "line": "interactive"
          },
          {
            "at": 40.55,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 42.15,
            "hot": "s2"
          },
          {
            "at": 43.85,
            "hot": "s3"
          }
        ],
        "es:full-generic": [
          {
            "at": 3.07,
            "line": "vision"
          },
          {
            "at": 11.87,
            "line": "matrix"
          },
          {
            "at": 17.13,
            "line": "instincts"
          },
          {
            "at": 19.17,
            "line": "stats"
          },
          {
            "at": 19.17,
            "hot": "n1971"
          },
          {
            "at": 20.89,
            "hot": "n90"
          },
          {
            "at": 26.17,
            "hot": "n10"
          },
          {
            "at": 32.77,
            "line": "interactive"
          },
          {
            "at": 43.01,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 44.67,
            "hot": "s2"
          },
          {
            "at": 46.39,
            "hot": "s3"
          }
        ],
        "es:full-janelle": [
          {
            "at": 2.73,
            "line": "vision"
          },
          {
            "at": 10.97,
            "line": "matrix"
          },
          {
            "at": 15.97,
            "line": "instincts"
          },
          {
            "at": 18.05,
            "line": "stats"
          },
          {
            "at": 18.05,
            "hot": "n1971"
          },
          {
            "at": 19.53,
            "hot": "n90"
          },
          {
            "at": 24.59,
            "hot": "n10"
          },
          {
            "at": 30.59,
            "line": "interactive"
          },
          {
            "at": 40.29,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 41.81,
            "hot": "s2"
          },
          {
            "at": 43.53,
            "hot": "s3"
          }
        ],
        "es:full-jeremy": [
          {
            "at": 2.73,
            "line": "vision"
          },
          {
            "at": 11.05,
            "line": "matrix"
          },
          {
            "at": 16.39,
            "line": "instincts"
          },
          {
            "at": 18.33,
            "line": "stats"
          },
          {
            "at": 18.33,
            "hot": "n1971"
          },
          {
            "at": 19.83,
            "hot": "n90"
          },
          {
            "at": 25.25,
            "hot": "n10"
          },
          {
            "at": 31.71,
            "line": "interactive"
          },
          {
            "at": 42.19,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 43.81,
            "hot": "s2"
          },
          {
            "at": 45.47,
            "hot": "s3"
          }
        ],
        "es:full-kevin": [
          {
            "at": 2.83,
            "line": "vision"
          },
          {
            "at": 11.61,
            "line": "matrix"
          },
          {
            "at": 16.69,
            "line": "instincts"
          },
          {
            "at": 18.43,
            "line": "stats"
          },
          {
            "at": 18.43,
            "hot": "n1971"
          },
          {
            "at": 19.89,
            "hot": "n90"
          },
          {
            "at": 24.69,
            "hot": "n10"
          },
          {
            "at": 31.01,
            "line": "interactive"
          },
          {
            "at": 41.37,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 43.01,
            "hot": "s2"
          },
          {
            "at": 44.77,
            "hot": "s3"
          }
        ],
        "es:full-london": [
          {
            "at": 2.83,
            "line": "vision"
          },
          {
            "at": 11.63,
            "line": "matrix"
          },
          {
            "at": 16.69,
            "line": "instincts"
          },
          {
            "at": 18.51,
            "line": "stats"
          },
          {
            "at": 18.51,
            "hot": "n1971"
          },
          {
            "at": 19.97,
            "hot": "n90"
          },
          {
            "at": 25.29,
            "hot": "n10"
          },
          {
            "at": 31.71,
            "line": "interactive"
          },
          {
            "at": 41.69,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 43.43,
            "hot": "s2"
          },
          {
            "at": 45.15,
            "hot": "s3"
          }
        ],
        "es:full-michael": [
          {
            "at": 3.09,
            "line": "vision"
          },
          {
            "at": 11.95,
            "line": "matrix"
          },
          {
            "at": 16.97,
            "line": "instincts"
          },
          {
            "at": 19.25,
            "line": "stats"
          },
          {
            "at": 19.25,
            "hot": "n1971"
          },
          {
            "at": 20.93,
            "hot": "n90"
          },
          {
            "at": 25.97,
            "hot": "n10"
          },
          {
            "at": 32.33,
            "line": "interactive"
          },
          {
            "at": 42.69,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 44.35,
            "hot": "s2"
          },
          {
            "at": 46.07,
            "hot": "s3"
          }
        ],
        "es:full-neil": [
          {
            "at": 3.13,
            "line": "vision"
          },
          {
            "at": 11.95,
            "line": "matrix"
          },
          {
            "at": 17.39,
            "line": "instincts"
          },
          {
            "at": 19.35,
            "line": "stats"
          },
          {
            "at": 19.35,
            "hot": "n1971"
          },
          {
            "at": 21.15,
            "hot": "n90"
          },
          {
            "at": 26.61,
            "hot": "n10"
          },
          {
            "at": 33.13,
            "line": "interactive"
          },
          {
            "at": 43.77,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 45.41,
            "hot": "s2"
          },
          {
            "at": 47.21,
            "hot": "s3"
          }
        ],
        "es:full-nichelle": [
          {
            "at": 2.91,
            "line": "vision"
          },
          {
            "at": 11.21,
            "line": "matrix"
          },
          {
            "at": 16.17,
            "line": "instincts"
          },
          {
            "at": 18.21,
            "line": "stats"
          },
          {
            "at": 18.21,
            "hot": "n1971"
          },
          {
            "at": 19.81,
            "hot": "n90"
          },
          {
            "at": 25.27,
            "hot": "n10"
          },
          {
            "at": 31.45,
            "line": "interactive"
          },
          {
            "at": 41.69,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 43.33,
            "hot": "s2"
          },
          {
            "at": 45.03,
            "hot": "s3"
          }
        ],
        "es:full-paul": [
          {
            "at": 2.67,
            "line": "vision"
          },
          {
            "at": 11.67,
            "line": "matrix"
          },
          {
            "at": 16.77,
            "line": "instincts"
          },
          {
            "at": 18.57,
            "line": "stats"
          },
          {
            "at": 18.57,
            "hot": "n1971"
          },
          {
            "at": 19.99,
            "hot": "n90"
          },
          {
            "at": 25.29,
            "hot": "n10"
          },
          {
            "at": 31.73,
            "line": "interactive"
          },
          {
            "at": 41.83,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 43.47,
            "hot": "s2"
          },
          {
            "at": 45.19,
            "hot": "s3"
          }
        ],
        "es:full-randy": [
          {
            "at": 2.69,
            "line": "vision"
          },
          {
            "at": 11.23,
            "line": "matrix"
          },
          {
            "at": 16.23,
            "line": "instincts"
          },
          {
            "at": 18.11,
            "line": "stats"
          },
          {
            "at": 18.11,
            "hot": "n1971"
          },
          {
            "at": 19.65,
            "hot": "n90"
          },
          {
            "at": 24.63,
            "hot": "n10"
          },
          {
            "at": 30.85,
            "line": "interactive"
          },
          {
            "at": 40.59,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 42.21,
            "hot": "s2"
          },
          {
            "at": 43.83,
            "hot": "s3"
          }
        ],
        "es:full-rob": [
          {
            "at": 2.49,
            "line": "vision"
          },
          {
            "at": 10.33,
            "line": "matrix"
          },
          {
            "at": 15.31,
            "line": "instincts"
          },
          {
            "at": 16.99,
            "line": "stats"
          },
          {
            "at": 16.99,
            "hot": "n1971"
          },
          {
            "at": 18.73,
            "hot": "n90"
          },
          {
            "at": 23.43,
            "hot": "n10"
          },
          {
            "at": 29.37,
            "line": "interactive"
          },
          {
            "at": 38.99,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 40.59,
            "hot": "s2"
          },
          {
            "at": 42.33,
            "hot": "s3"
          }
        ],
        "es:full-ron": [
          {
            "at": 2.63,
            "line": "vision"
          },
          {
            "at": 11.13,
            "line": "matrix"
          },
          {
            "at": 16.29,
            "line": "instincts"
          },
          {
            "at": 18.41,
            "line": "stats"
          },
          {
            "at": 18.41,
            "hot": "n1971"
          },
          {
            "at": 20.01,
            "hot": "n90"
          },
          {
            "at": 25.41,
            "hot": "n10"
          },
          {
            "at": 31.77,
            "line": "interactive"
          },
          {
            "at": 42.29,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 43.85,
            "hot": "s2"
          },
          {
            "at": 45.47,
            "hot": "s3"
          }
        ],
        "es:full-shane": [
          {
            "at": 2.75,
            "line": "vision"
          },
          {
            "at": 11.17,
            "line": "matrix"
          },
          {
            "at": 16.01,
            "line": "instincts"
          },
          {
            "at": 18.17,
            "line": "stats"
          },
          {
            "at": 18.17,
            "hot": "n1971"
          },
          {
            "at": 19.67,
            "hot": "n90"
          },
          {
            "at": 24.49,
            "hot": "n10"
          },
          {
            "at": 30.81,
            "line": "interactive"
          },
          {
            "at": 40.45,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 42.13,
            "hot": "s2"
          },
          {
            "at": 43.77,
            "hot": "s3"
          }
        ],
        "es:full-suzanne": [
          {
            "at": 3.11,
            "line": "vision"
          },
          {
            "at": 11.75,
            "line": "matrix"
          },
          {
            "at": 16.73,
            "line": "instincts"
          },
          {
            "at": 18.45,
            "line": "stats"
          },
          {
            "at": 18.45,
            "hot": "n1971"
          },
          {
            "at": 20.01,
            "hot": "n90"
          },
          {
            "at": 25.23,
            "hot": "n10"
          },
          {
            "at": 31.23,
            "line": "interactive"
          },
          {
            "at": 41.03,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 42.65,
            "hot": "s2"
          },
          {
            "at": 44.13,
            "hot": "s3"
          }
        ],
        "es:full-taylor": [
          {
            "at": 2.71,
            "line": "vision"
          },
          {
            "at": 11.19,
            "line": "matrix"
          },
          {
            "at": 16.13,
            "line": "instincts"
          },
          {
            "at": 18.17,
            "line": "stats"
          },
          {
            "at": 18.17,
            "hot": "n1971"
          },
          {
            "at": 19.89,
            "hot": "n90"
          },
          {
            "at": 25.21,
            "hot": "n10"
          },
          {
            "at": 31.71,
            "line": "interactive"
          },
          {
            "at": 42.27,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 43.89,
            "hot": "s2"
          },
          {
            "at": 45.43,
            "hot": "s3"
          }
        ],
        "es:full-troy": [
          {
            "at": 2.85,
            "line": "vision"
          },
          {
            "at": 11.95,
            "line": "matrix"
          },
          {
            "at": 17.11,
            "line": "instincts"
          },
          {
            "at": 19.11,
            "line": "stats"
          },
          {
            "at": 19.11,
            "hot": "n1971"
          },
          {
            "at": 20.87,
            "hot": "n90"
          },
          {
            "at": 26.61,
            "hot": "n10"
          },
          {
            "at": 33.43,
            "line": "interactive"
          },
          {
            "at": 44.01,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 45.85,
            "hot": "s2"
          },
          {
            "at": 47.63,
            "hot": "s3"
          }
        ],
        "es:full-veronica": [
          {
            "at": 3.03,
            "line": "vision"
          },
          {
            "at": 11.73,
            "line": "matrix"
          },
          {
            "at": 16.75,
            "line": "instincts"
          },
          {
            "at": 18.49,
            "line": "stats"
          },
          {
            "at": 18.49,
            "hot": "n1971"
          },
          {
            "at": 19.97,
            "hot": "n90"
          },
          {
            "at": 25.45,
            "hot": "n10"
          },
          {
            "at": 31.75,
            "line": "interactive"
          },
          {
            "at": 41.77,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 43.43,
            "hot": "s2"
          },
          {
            "at": 45.05,
            "hot": "s3"
          }
        ],
        "es:full-laska": [
          {
            "at": 2.79,
            "line": "vision"
          },
          {
            "at": 11.71,
            "line": "matrix"
          },
          {
            "at": 16.85,
            "line": "instincts"
          },
          {
            "at": 18.67,
            "line": "stats"
          },
          {
            "at": 18.67,
            "hot": "n1971"
          },
          {
            "at": 20.19,
            "hot": "n90"
          },
          {
            "at": 25.21,
            "hot": "n10"
          },
          {
            "at": 31.85,
            "line": "interactive"
          },
          {
            "at": 42.27,
            "line": "steps",
            "hot": "s1"
          },
          {
            "at": 43.89,
            "hot": "s2"
          },
          {
            "at": 45.47,
            "hot": "s3"
          }
        ]
      },
      "linesES": [
        {
          "id": "vision",
          "parts": [
            {
              "t": "UNA "
            },
            {
              "t": "VISIÓN",
              "blue": true
            },
            {
              "t": " MÁS GRANDE E IDEALES MÁS ALTOS"
            }
          ]
        },
        {
          "id": "matrix",
          "parts": [
            {
              "t": "LA "
            },
            {
              "t": "MATRIZ",
              "blue": true
            },
            {
              "t": " FINANCIERA"
            }
          ]
        },
        {
          "id": "instincts",
          "parts": [
            {
              "t": "TU INSTINTO TIENE "
            },
            {
              "t": "RAZÓN",
              "blue": true
            }
          ]
        },
        {
          "id": "stats",
          "parts": [
            {
              "t": "90%",
              "hot": "n90"
            },
            {
              "t": " → "
            },
            {
              "t": "10%",
              "hot": "n10"
            },
            {
              "t": "DESDE ",
              "block": true
            },
            {
              "t": "1971",
              "hot": "n1971"
            }
          ]
        },
        {
          "id": "interactive",
          "parts": [
            {
              "t": "INTERACTIVA Y "
            },
            {
              "t": "PERSONALIZADA",
              "blue": true
            }
          ]
        },
        {
          "id": "steps",
          "parts": [
            {
              "t": "AHORRO DE ",
              "hot": "s1",
              "block": true
            },
            {
              "t": "RIQUEZA",
              "blue": true,
              "hot": "s1"
            },
            {
              "t": "PENSAMIENTO DE ",
              "hot": "s2",
              "block": true
            },
            {
              "t": "RIQUEZA",
              "blue": true,
              "hot": "s2"
            },
            {
              "t": "CONSTRUCCIÓN DE ",
              "hot": "s3",
              "block": true
            },
            {
              "t": "RIQUEZA",
              "blue": true,
              "hot": "s3"
            }
          ]
        }
      ]
    },
    "questionES": "¿Qué parte de la salida te atrae primero?",
    "optionsES": [
      {
        "id": "savings",
        "label": "Recuperar nuestro dinero de la matriz financiera",
        "step": "Ahorro de Riqueza"
      },
      {
        "id": "thinking",
        "label": "Programar intencionalmente nuestra mente para el éxito a través de la educación de liderazgo autodirigida",
        "step": "Pensamiento de Riqueza"
      },
      {
        "id": "building",
        "label": "Asegurar nuestro ingreso para el futuro antes de que cambien los roles",
        "step": "Construcción de Riqueza"
      }
    ],
    "validationsES": {
      "savings": "Detener primero esa fuga hacia arriba le pega a la matriz justo donde vive, y espera a ver lo simple que lo hace la nueva tecnología. Corramos la cortina y veamos cómo cambiaron los números.",
      "thinking": "Tomar el control de lo que nos programa y despertar a otros para liderar es donde empieza el cambio verdadero. Corramos la cortina.",
      "building": "Proteger tu ingreso antes de que la tecnología y los mercados cambiantes lo aprieten ya no es opcional. Corramos la cortina y veamos cómo cambiaron los números."
    },
    "audioES": {
      "question": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/hook-es/i00-question.mp3",
      "responses": {
        "savings": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/hook-es/i00-savings.mp3",
        "thinking": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/hook-es/i00-thinking.mp3",
        "building": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/hook-es/i00-building.mp3"
      }
    }
  },
  "cta": {
    "buttonLabel": "ENROLL & LOCK IN MY SPOT",
    "comment": "Close CTA is built from the ?ref= URL param. urlTemplate is Kevin's CRM enrollment redirect (confirmed 27 Nov 2026): {ref} is replaced with the referring member's slug (e.g. Rob-Robson). The CRM sends the viewer straight to the member's pasted Starfish enrollment link while it is fresh (under 48 hours); otherwise it serves the personalized holding page naming the member by first name. fallbackUrl (Rob's own share link) is used only when the link carries no ref.",
    "fallbackUrl": "https://share.starfishperks.com/rbhT5X",
    "noteGeneric": "Text the person who invited you — and hold your spot.",
    "noteWithRef": "Your link comes from {ref} — the person who invited you.",
    "urlTemplate": "https://www.lifeguardswayout.com/enroll/{ref}"
  },
  "endScreen": {
    "beliefCallback": "At the very beginning, I asked if you still believe the dream is possible for your family. Now you've seen the way out.",
    "recapBeats": {
      "note": "Conditional recap, restructured to the close recap's THREE beats 22 Nov 2026 (war-room follow-up; PLAYER layer only — the film is unchanged). Each beat composes independently: the standard line renders when its state exists; Rob's APPROVED alternate (approved verbatim 22 Nov 2026; recorded TTS avocado_v2:MAI_03 as approved audio) renders when it doesn't. Beat 1 (belief callback, #belief-callback): I-01 answer 'not_anymore' -> beat1_belief.notAnymore; no I-01 answer at all -> beat1_belief.noAnswerFallback (the fix pass's generic fallback, retained as the beat-1 safety net; still DRAFT-flagged); any other answer -> endScreen.beliefCallback, unchanged, no audio. Beat 2 (rewards number, #recap-rewards): a calculator result (floor result above $0) -> beat2_rewards.standardTemplate with the viewer's own figures substituted (displayed yearly = displayed monthly x 12, per the 22 Nov display-rounding rule); no result -> beat2_rewards.noResult. Beat 3 (picture/pivot, #recap-pivot): a Dream Board picture selected (a photo or an upload in any category) -> beat3_picture.standard (the film's locked pivot sentence); no picture -> beat3_picture.noPicture. The same beat-3 alternate also serves the enrollment screen's dream line when no picture exists (RED path). Alternate-beat audio chains in beat order (playNarrationChain); standard beats are text-only, as before. SUPERSESSION: the fix pass's DRAFT 'not anymore' line and audio (assets/audio/i01-callback-not-anymore-DRAFT.mp3) are replaced by Rob's approved line/audio below and removed from the live path; the DRAFT file remains on disk, unreferenced.",
      "beat1_belief": {
        "notAnymore": {
          "text": "At the very beginning, I asked if you still believe the dream is possible for your family—and you were honest that right now, it feels out of reach. I respect that. And after what you've just seen, you know there's a real way back.",
          "audio": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i01-callback-not-anymore.mp3",
          "approved": true,
          "audioES": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i01-callback-not-anymore.mp3"
        },
        "noAnswerFallback": {
          "text": "At the very beginning, I asked if you still believe the dream is possible for your family. Whatever your answer was, you're still here — and that says something. Now you've seen the way out. And seeing it is where it starts.",
          "audio": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i01-callback-fallback-DRAFT.mp3",
          "draft": true,
          "audioES": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i01-callback-fallback-DRAFT.mp3"
        }
      },
      "beat2_rewards": {
        "standardTemplate": "You saw your personalized rewards number — {monthly} a month, {yearly} a year. That's real money back on what you're already spending—but the savings are just the floor.",
        "noResult": {
          "text": "Whether your everyday spending puts fifty dollars a month back in your pocket or well over a hundred, those rewards are real money back on what you're already spending—but the savings are just the floor.",
          "audio": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i09-recap-no-result.mp3",
          "approved": true,
          "audioES": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i09-recap-no-result.mp3"
        }
      },
      "beat3_picture": {
        "standard": "That picture on your screen? You don't build that from cash back. You build it by owning assets that pay ongoing income — and this business can be one of the most valuable assets a person ever owns.",
        "noPicture": {
          "text": "Whatever picture you're holding in your mind for your family's future — you don't build that from cash back. You build it by owning assets that pay ongoing income — and this business can be one of the most valuable assets a person ever owns.",
          "audio": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i10-recap-no-picture.mp3",
          "approved": true,
          "audioES": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i10-recap-no-picture.mp3"
        }
      }
    },
    "jonesesLine": "The Joneses are in the jar too.",
    "motto": [
      "HAVE FUN",
      "MAKE MONEY",
      "MAKE A DIFFERENCE"
    ],
    "recapPattern": "We asked you {question} — you said {answer}.",
    "recapTitle": "Here's what you said",
    "todo": "Module 8 (Step 3) and Module 9 (close + Income Disclosure) sections append to the manifest when their media lands; the v32 film files exist but are not yet cut into interaction-delimited sections. The Income Disclosure must become a dwell-until-dismissed screen in the layer (compliance surface) — not part of this v1 end screen.",
    "bestCase": {
      "note": "Three-branch Best Case readback (player wording of record: close redraft Addendum 4, 25 Nov 2026; Best Case = Option B per Addendum 3). Branch keyed to the calculator result using the branch flag computed at I-09 (threshold in force: the I-09 readback's smallBelowMonthly, $30/mo on the top-rate result - Rob re-sets at markup). STANDARD assembles per Addendum 4's director's reconciliation: the Option B number line flows INTO the standard branch paragraph - the viewer's number appears ONCE, in the Option B line, with the $52.80 average pivot in the same breath; the paragraph's 'saving $[Y]' clause yields, and the paragraph's asset tail joins at 'underneath you - building a real business asset...' (the one composed seam, flagged [COMPOSED] for Rob's markup; same assembly as the Section 6 film build). LOW and SKIPPED are Addendum 4 verbatim. {yearly} = the viewer's displayed yearly figure (displayed monthly x 12, per the 22 Nov display-rounding rule).",
      "standard": "And that {yearly} a year? That's just the spending you counted today — it's where you start, not where you finish. The average member gets back $52.80 a month in Perks. But nobody joins for the cash back alone — they join for the way out. Now run the Best Case: your spot holds, you start sharing your personalized link, and the people you bring in—and the people your team brings in—start stacking underneath you — building a real business asset generating ongoing income as you work toward the goals you pictured.",
      "standardCA": "And that {yearly} a year? That's just the spending you counted today — it's where you start, not where you finish. Members who use it regularly average $54.20 Canadian a month in perks. But nobody joins for the cash back alone — they join for the way out. Now run the Best Case: your spot holds, you start sharing your personalized link, and the people you bring in—and the people your team brings in—start stacking underneath you — building a real business asset generating ongoing income as you work toward the goals you pictured.",
      "low": "Now run the Best Case: your spot holds, you start sharing your personalized link, and the people in your network bring their own spending with them—stacking underneath you, not over you. You go from a modest starting point on your own spending, to building a real business asset generating ongoing income as you work toward the goals you pictured.",
      "skipped": "Now run the Best Case: your spot holds, you start sharing your personalized link, and the people you bring in—and the people your team brings in—start stacking underneath you—building a real business asset generating ongoing income as you work toward the goals you pictured."
    },
    "recapPatternES": "Te preguntamos {question} — dijiste {answer}.",
    "recapTitleES": "Esto es lo que dijiste"
  },
  "closeCover": {
    "note": "B52 (2 Dec 2026): display strings for the Section 7 play-over Dream Board cover (the B31/B40 picture swap that covers the dream passage, s07-local 38.2-82.7, while the film plays underneath). They lived on the I-13 closeBoard card until Rob ruled the Section 7 recap stop-cards out (2 Dec 2026: the recap must play straight through like a video — no pause, no KEEP GOING). The cover is not an interaction; these strings are its only manifest data.",
    "kicker": "YOUR DREAM BOARD",
    "headingNamed": "{name} — your board.",
    "headingAnon": "Your board.",
    "textES": {
      "kicker": "TU TABLERO DE SUEÑOS",
      "headingNamed": "{name} — tu tablero.",
      "headingAnon": "Tu tablero."
    }
  },
  "enrollmentScreen": {
    "note": "RED-branch destination (locked close design): the film persuades, this screen informs. Personalized with the viewer's Dream Board picture + calculator estimate. Full literal detail lives here, not in the film.",
    "heading": "Take your power back — here's everything, in writing, before you pay a thing.",
    "headingNote": "Structural heading drafted for this pass — Rob to mark up.",
    "dreamLine": "That's your picture — the life you pictured. Dreams like that aren't built from cash back. They're built by owning assets that pay ongoing income — and this business can be one of the most valuable assets a person ever owns.",
    "calcLineTemplate": "Your number: {monthly} a month back — {yearly} a year — figured at the top rate in each category on the spending you entered.",
    "dueTodayTitle": "Due today — $139.00",
    "dueToday": [
      "LIFE Accelerator — $52.00 (buy once, own forever)",
      "Enrollment — $24.60 (one time)",
      "Royal Starfish, first month — $62.40"
    ],
    "renewalsTitle": "What renews",
    "renewals": [
      "Royal Starfish — $62.40/mo, or $59.28 paid by e-wallet"
    ],
    "refund": "30-day refund policy on your initial registration and all Starfish subscription products — not just your first 30 days; that's on any 30 days.",
    "programsNote": "Royal Starfish Orientation Month: in your first 30 days, you get $1 back for every audio you listen to — up to $30 back.",
    "programsNoteFlag": "Updated 27 Nov 2026 at Rob's direction: the Marketing System / Wealth Building Challenge half was removed — the Marketing System is a post-enrollment upgrade and must not appear on the enrollment screen; the note is now Orientation-only. Supersedes the 22 Nov 2026 approval note, which covered the previous two-program text. Rendered on the enrollment screen directly under 'What renews'.",
    "idsNote": "Before you pay anything, you can read the full Income Disclosure Statement.",
    "idsLabel": "Read the full Income Disclosure Statement",
    "idsUrl": "#",
    "idsFlag": "PLACEHOLDER: the hosted IDS document URL is not on file — supply it before launch. (IDS averages are never quoted in the player, per the locked comp-numbers rule.)",
    "moreInfoLabel": "Not ready yet? Get more information",
    "moreInfoFlag": "Added 6 Dec 2026 at Rob's direction: a small, quiet bailout link on the enrollment screen, same treatment as the IDS link, sitting right under it above the enroll button. Wording is Muse's draft — FLAGGED for Rob's markup. Destination is the player's own FAQ library (openFaq) — the same screen the blue fork branch and the FAQ door open; the library's Get Started returns to this enrollment screen, so the round trip works.",
    "buttonLabel": "Enroll as a LIFE Member Business Owner",
    "buttonNote": "The button uses the same per-member link as the CTA (cta.urlTemplate with {ref}) — Kevin's CRM enrollment redirect, https://www.lifeguardswayout.com/enroll/{ref} (confirmed 27 Nov 2026)."
  },
  "sections": [
    {
      "id": "s01",
      "n": 1,
      "title": "Segment 1 — The American Dream",
      "titleCA": "Segment 1 — The North American Dream",
      "titleES": "Segmento 1 — El sueño norteamericano",
      "file": "s01-counter-20261215.mp4",
      "fileCA": "s01-ca-counter-20261215.mp4",
      "fileES": "es/s01-es-counter-nopoint-20261229.mp4",
      "filePortrait": "portrait/s01-portrait-counter-20261215.mp4",
      "filmRange": "0:00.0-1:38.3",
      "interactions": [
        {
          "capture": "belief",
          "id": "I-01",
          "options": [
            {
              "id": "not_anymore",
              "label": "Honestly… not anymore",
              "side": "left"
            },
            {
              "accent": "green",
              "id": "yes_i_do",
              "label": "Yes, I do",
              "side": "right"
            }
          ],
          "question": "Do you still believe the Dream is possible for your family?",
          "recap": {
            "questionShort": "do you still believe the Dream is possible for your family"
          },
          "remembered": true,
          "timing": {
            "mode": "endMinus",
            "secondsBeforeEnd": 0.1
          },
          "type": "binary",
          "validationSource": "interaction-response-lines-drafts-20261118.md — APPROVED, locked by Rob 19 Nov 2026.",
          "validations": {
            "not_anymore": "I understand why you'd feel that way — but you're here for a reason, and there is a way out. Stay with me.",
            "yes_i_do": "That's good — hold on to that. Because everything you're about to see starts right there, with believing it's still possible."
          },
          "audio": {
            "question": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i01-question.mp3",
            "responses": {
              "not_anymore": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i01-not_anymore.mp3",
              "yes_i_do": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i01-yes_i_do.mp3"
            },
            "audioNote": "Re-recorded 24 Nov 2026 (item 23): the question clip now speaks the QUESTION ONLY — answer options are never read aloud and appear together on screen. Response clips unchanged (approved locked lines)."
          },
          "autoContinue": true,
          "autoContinueNote": "Item 25 (Rob, 23 Nov 2026): no Continue button — flow auto-continues when the validation narration finishes.",
          "audioES": {
            "question": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i01-question.mp3",
            "responses": {
              "not_anymore": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i01-not_anymore.mp3",
              "yes_i_do": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i01-yes_i_do.mp3"
            }
          },
          "textES": {
            "question": "Antes de seguir — el sueño: la casa, los viajes, el tiempo con la familia. ¿Todavía crees que es posible para ti?",
            "options": {
              "yes_i_do": "Sí, todavía creo",
              "not_anymore": "Honestamente… ya no"
            },
            "validations": {
              "yes_i_do": "Exacto. Creer es el primer paso. Esto es lo que es posible cuando tienes el sistema correcto.",
              "not_anymore": "Es honesto. Y es exactamente para eso que existe esto. Quédate hasta el final y decides con la imagen completa."
            },
            "recapQuestionShort": "si todavía crees que el sueño es posible para tu familia"
          }
        }
      ],
      "duration": 98.317
    },
    {
      "id": "s02",
      "n": 2,
      "title": "The Jar",
      "titleES": "El frasco",
      "file": "s02-brollpass-20261220.mp4",
      "fileES": "es/s02-v6-20261213.mp4",
      "filePortrait": "portrait/s02-portrait-brollpass-20261220.mp4",
      "filmRange": "1:38.3-4:52.2",
      "interactions": [
        {
          "audio": {
            "audioNote": "Split 19 Nov 2026 from the approved master interaction-audio-I04-jar-revised-20261119.mp3 (narrator voice avocado_v2:MAI_03) at the recorded line gaps; every clip transcribe-checked against the approved lines. The question clip plays when the card opens; the matching response clip plays the moment the viewer taps Done — on screen and aloud BEFORE Continue, so the response lands before the three-steps beat that opens s05 (Rob's ordering rule). B12 (27 Nov 2026): the 'golden' response clip (assets/audio/i04-golden.mp3) was rendered fresh with the same house voice (avocado_v2:MAI_03) for the fourth lid category, processed to the sibling clips' format (MP3 24 kHz mono CBR 64k, −27.8 LUFS integrated against the siblings' −27.0…−28.9), and ASR-verified word-for-word against the approved line in files/golden-lid-merged-spec-20261127.md (second take shipped — the first take's final phrase transcribed ambiguously and was rejected). B13 (27 Nov 2026): single-pick — the tapped lid's response clip now plays the moment the lid is tapped (there is no Done tap); the 'multiple' and 'none' clips are retained in place but unreachable and unreferenced by the flow.",
            "question": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i04-question.mp3",
            "responses": {
              "ability": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i04-ability.mp3",
              "golden": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i04-golden.mp3",
              "money": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i04-money.mp3",
              "multiple": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i04-multiple.mp3",
              "none": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i04-none.mp3",
              "opportunity": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i04-opportunity.mp3"
            }
          },
          "capture": "scarcities",
          "id": "I-04",
          "instruction": "Pick the one that fits you most.",
          "options": [
            {
              "id": "money",
              "bullets": [
                "Check to check. Ready to make my everyday spending work for me."
              ],
              "step": "Step 1 — Wealth Savings",
              "title": "THE MONEY LID"
            },
            {
              "id": "ability",
              "bullets": [
                "No one's ever shown me how. Ready to learn from proven mentors."
              ],
              "step": "Step 2 — Wealth Thinking",
              "title": "THE ABILITY LID"
            },
            {
              "id": "opportunity",
              "bullets": [
                "I'm not sure where to start. Ready to plug into a simple system."
              ],
              "step": "Step 3 — Wealth Building",
              "title": "THE OPPORTUNITY LID"
            },
            {
              "id": "golden",
              "bullets": [
                "My income stops when I stop. Ready to multiply my time and influence."
              ],
              "title": "THE GOLDEN LID"
            }
          ],
          "question": "What lids have been trapping you inside your jar?",
          "recap": {
            "questionShort": "what lids have been trapping you inside your jar",
            "goldenLine": "You've already built real success — but you named the trap yourself: trading time for money. You're after leverage that frees your time, and a way to help the people around you win.",
            "goldenLineNote": "B12 (27 Nov 2026): appended to this interaction's recap item (its own recap line, after the standard readback) whenever the viewer's picks include the Golden Lid — the recap's lids beat is dynamic text composed in renderEndScreen, never voiced, so the branch is text-only. Line approved via files/golden-lid-merged-spec-20261127.md."
          },
          "remembered": true,
          "timing": {
            "mode": "endMinus",
            "secondsBeforeEnd": 0.1
          },
          "type": "multiselect",
          "validationNote": "Per-answer lines APPROVED by Rob, 19 Nov 2026 (revised set, sincerity rule applied) — interaction-response-lines-drafts-20261118.md, I-04. Response key: exactly one pick -> that lid's line; two or three picks -> 'multiple'; no picks -> 'none' (Done is always available, so the none path is reachable). B12 (27 Nov 2026): fourth category THE GOLDEN LID added per files/golden-lid-merged-spec-20261127.md (approved by Rob 27 Nov 2026) — a lone Golden Lid pick routes to the 'golden' line under the same key rule; two or more picks of any mix still route to 'multiple', unchanged. B13 (27 Nov 2026): SUPERSEDED in part by the owner's single-pick ruling — the card no longer multi-selects and has no Done button; one tap records the single pick and routes to that lid's line, then auto-continues. The 'multiple' and 'none' lines (text + audio) are retained in place but unreachable.",
          "validations": {
            "ability": "You're not alone — most of us were never taught how to win the money game. And who would we have learned it from? Most of us never had a mentor with fruit on the tree — true financial freedom — who was willing to teach us. That's Step 2 — Wealth Thinking. Nobody is born knowing this. It's learned, and it can be learned at any age.",
            "golden": "That's the lid nobody talks about — the golden one. Everything looks like winning except the thing money was supposed to buy: your time. What you're about to see turns income into freedom — and hands the people you love a way out of their own.",
            "money": "Almost everyone feels that way. And it's exactly what Step 1 — Wealth Savings — goes after: the same spending you already do, working for you instead of against you.",
            "multiple": "Look at that — more than one lid. That's most people, honestly. And it's why the way out comes in three steps, in order. Stay with me.",
            "none": "Then you're ahead of most — hold that thought. What you're about to see is how people who've learned the principles of success, like you, can create even bigger success for themselves — and a legacy of service, by showing other people the way out.",
            "opportunity": "Most people say they've just never been shown a real way out. That's Step 3 — Wealth Building: a simple system, and a team that builds with you. And they say luck is when preparation meets opportunity — your life has prepared you, and this really is a way out. You're in the right place at the right time."
          },
          "autoContinue": true,
          "autoContinueNote": "Item 25 (Rob, 23 Nov 2026): no Continue button — flow auto-continues when the validation narration finishes.",
          "bulletsNote": "R-06 (Rob, 24 Nov 2026): each lid's explanation paragraph is replaced with three short bullets in Rob's exact words (verbatim, punctuation as given; only 'Check to check.' carries a period). Category headings and 'Pick all that apply' unchanged. Source: files/v41-review-notes-20261124.md R-06. B49 (Rob, 1 Dec 2026): SUPERSEDED — the SCARCITY titles and bullet sets are replaced by Rob's LID titles with a single two-sentence descriptor per lid (admission + 'Ready to…' beat) as the cards' complete visible copy; spec files/i04-lid-copy-and-order-change-20261201.md.",
          "audioES": {
            "question": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i04-question.mp3",
            "responses": {
              "ability": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i04-ability.mp3",
              "golden": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i04-golden.mp3",
              "money": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i04-money.mp3",
              "multiple": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i04-multiple.mp3",
              "none": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i04-none.mp3",
              "opportunity": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i04-opportunity.mp3"
            }
          },
          "textES": {
            "question": "¿Qué tapas te han estado atrapando dentro de tu frasco?",
            "instruction": "Elige la que más se parezca a ti.",
            "options": {
              "money": {
                "title": "LA TAPA DEL DINERO",
                "step": "Paso 1 — Ahorro de Riqueza",
                "bullets": [
                  "De cheque en cheque. Quiero que mis gastos diarios trabajen para mí."
                ]
              },
              "ability": {
                "title": "LA TAPA DE LA HABILIDAD",
                "step": "Paso 2 — Pensamiento de Riqueza",
                "bullets": [
                  "Nadie me ha enseñado cómo. Quiero aprender de mentores con resultados."
                ]
              },
              "opportunity": {
                "title": "LA TAPA DE LA OPORTUNIDAD",
                "step": "Paso 3 — Construcción de Riqueza",
                "bullets": [
                  "No sé por dónde empezar. Quiero sumarme a un sistema sencillo."
                ]
              },
              "golden": {
                "title": "LA TAPA DORADA",
                "bullets": [
                  "Si yo paro, mis ingresos paran. Quiero multiplicar mi tiempo y mi influencia."
                ]
              }
            },
            "validations": {
              "money": "Esa es la primera tapa que la mayoría quitamos. Mira el Paso 1 — cómo tus gastos diarios pueden pagarte.",
              "ability": "Nadie nace sabiendo esto. Mira el Paso 2 — la mentalidad y los mentores que lo hacen posible.",
              "opportunity": "No tienes que inventar el camino. Mira el Paso 3 — la palanca que convierte la acción en ingreso.",
              "golden": "El dueño es el negocio. Mira cómo tu ingreso deja de depender de tus horas."
            },
            "recapQuestionShort": "qué tapas te han estado atrapando dentro de tu frasco",
            "recapGoldenLine": "Dijiste que tu tapa más pesada es la Tapa Dorada: si tú paras, tu ingreso para. Este plan multiplica tu tiempo y tu influencia."
          }
        }
      ],
      "duration": 193.917
    },
    {
      "id": "s03",
      "n": 3,
      "title": "Step 1 — Wealth Savings",
      "titleES": "Paso 1 — Ahorro de Riqueza",
      "file": "s03-b88-20261214.mp4",
      "fileCA": "s03-v8-ca.mp4",
      "fileES": "es/s03-v6-20261214.mp4",
      "filmRange": "4:52.2-8:13.2",
      "interactions": [
        {
          "audio": {
            "audioNote": "B55 (2 Dec 2026): the narrator explains the calculator while the card is open — the pre-filled typicals, the 2.5% floor, top-rate figuring, and the 'That's my number' tap. Rob's approved text, rendered in the narrator voice (Helio) and ASR-verified word-for-word before wiring. The spoken explanation replaces the old written resultNote paragraph, which this build removed from the result box (the field is gone from this entry).",
            "question": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i09-explanation.mp3"
          },
          "capture": "calculator_spend",
          "categories": [
            {
              "id": "groceries",
              "label": "Groceries",
              "default": 900,
              "rateNote": "Cash back 2.5% to 4% — typical 3%",
              "rateData": {
                "merchantsClassified": 9,
                "maxPct": 4.0,
                "medianPct": 3.0
              },
              "reminders": "Safeway · Albertsons · ACME · Jewel-Osco · Vons · Instacart"
            },
            {
              "id": "gas",
              "label": "Gas",
              "default": 300,
              "rateNote": "Cash back 2.5% to 4% — typical 4%",
              "rateData": {
                "merchantsClassified": 1,
                "maxPct": 4.0,
                "medianPct": 4.0
              },
              "reminders": "Pilot Flying J · Shell · Chevron · BP · Costco"
            },
            {
              "id": "utilities",
              "label": "Utilities",
              "default": 350,
              "rateNote": "Cash back at the 2.5% floor — the minimum, everywhere",
              "rateData": {
                "merchantsClassified": 0,
                "maxPct": null,
                "medianPct": null
              },
              "reminders": "Electric bill · Natural gas · Water & sewer · Trash service · Internet"
            },
            {
              "id": "cell_phone",
              "label": "Cell phone",
              "default": 180,
              "rateNote": "Cash back 2.5% to 8% — typical 8%",
              "rateData": {
                "merchantsClassified": 1,
                "maxPct": 8.0,
                "medianPct": 8.0
              },
              "reminders": "U.S. Cellular · Verizon · AT&T · T-Mobile · Mint Mobile"
            },
            {
              "id": "dining",
              "label": "Dining",
              "default": 300,
              "rateNote": "Cash back 2.5% to 12% — typical 8%",
              "rateData": {
                "merchantsClassified": 146,
                "maxPct": 12.0,
                "medianPct": 8.0
              },
              "reminders": "Applebee's · Chili's · Buffalo Wild Wings · Cracker Barrel · Bob Evans · California Pizza Kitchen"
            },
            {
              "id": "fast_food",
              "label": "Fast food",
              "default": 190,
              "rateNote": "Cash back 2.5% to 10% — typical 7%",
              "rateData": {
                "merchantsClassified": 40,
                "maxPct": 10.0,
                "medianPct": 7.0
              },
              "reminders": "Burger King · Taco Bell · Subway · Domino's · Chipotle · Dunkin' · Five Guys"
            },
            {
              "id": "apparel",
              "label": "Apparel",
              "default": 150,
              "rateNote": "Cash back 2.5% to 22% — typical 7.5%",
              "rateData": {
                "merchantsClassified": 58,
                "maxPct": 22.0,
                "medianPct": 7.5
              },
              "reminders": "Nike · Adidas · Gap · American Eagle · Foot Locker · Callaway"
            },
            {
              "id": "entertainment",
              "label": "Entertainment",
              "default": 150,
              "rateNote": "Cash back 2.5% to 13.8% — typical 7%",
              "rateData": {
                "merchantsClassified": 31,
                "maxPct": 13.8,
                "medianPct": 7.0
              },
              "reminders": "Hulu · Paramount+ · Sling TV · SiriusXM · AMC Theatres · PlayStation · ChatGPT"
            }
          ],
          "floorRate": 0.025,
          "id": "I-09",
          "instruction": "Typical household spending — adjust for your home.",
          "question": "How much do you spend in a month?",
          "recap": {
            "questionShort": "how much you spend in a month"
          },
          "resultFloorLabel": "At the 2.5% floor — the minimum — that's back in your pocket:",
          "illustrativeExample": "Labeled example, aligned to the film 1:1 (22 Nov 2026 war-room fix pass): $2,520/mo spend × 2.5% floor = $63.00/mo = $756/yr — the exact figures the film uses (four mentions, all in the close; the film contains no $62.50, $750, or $2,500 anywhere). Supersedes the earlier $2,500/mo → $62.50/mo → $750/yr example, which matched nothing in the film.",
          "timing": {
            "mode": "endMinus",
            "secondsBeforeEnd": 0.1
          },
          "title": "THE ROYAL CALCULATOR",
          "todo": "Full line-item calculator (Bills → insurance, utilities, cell phone, internet, streaming…; pre-filled sourced typical values; payability rule for mortgage/rent/car payment) is the app-side build per Rob's 18 Nov design — v1 collects the film's eight categories only.",
          "type": "calculator",
          "resultReadback": {
            "source": "Batch 3 DRAFT lines, interaction-response-lines-drafts-20261118.md — Claude-drafted, awaiting Rob's markup.",
            "opener": "That's your number.",
            "openerAudio": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i09-opener.mp3",
            "thresholds": {
              "smallBelowMonthly": 30,
              "midUpToMonthly": 75
            },
            "thresholdsNote": "Variant thresholds are Muse's suggestion in the draft (small under ~$30/mo floor result; mid ~$30–75; large over ~$75) — Rob to set.",
            "variants": {
              "small": "Your {monthly} a month — {yearly} a year — is real money that's currently leaving your account and never coming back. The typical member averages $52.80 a month in Perks.",
              "mid": "That's real money — money that's currently leaving your account every month and never coming back. That's {monthly} a month — {yearly} a year — back in your pocket instead of the banks'. The typical member averages $52.80 a month in Perks.",
              "large": "Look at that. That's not pocket change — that's {yearly} a year the system has been quietly taking from you, that starts coming back. The typical member averages $52.80 a month in Perks."
            },
            "variantsCA": {
              "large": "Look at that. That's not pocket change — that's {yearly} a year the system has been quietly taking from you, that starts coming back. Members who use it regularly average $54.20 Canadian a month in perks.",
              "mid": "That's real money — money that's currently leaving your account every month and never coming back. That's {monthly} a month — {yearly} a year — back in your pocket instead of the banks'. Members who use it regularly average $54.20 Canadian a month in perks.",
              "small": "Your {monthly} a month — {yearly} a year — is real money that's currently leaving your account and never coming back. Members who use it regularly average $54.20 Canadian a month in perks."
            },
            "bridge": "Now — hold that number in your head. In a minute, I'm going to show you what that money is FOR. Because cash back by itself doesn't change a life. What you DO with it can.",
            "audioNote": "Pre-recorded audio cannot speak the viewer's own figures, so in the player the variant + bridge are personalized TEXT and only the figure-free opener is audio. The full variant readbacks with labeled example figures are recorded in the flow-test recording for the branching audit. If the viewer enters nothing ($0), the variant paragraph is skipped (opener + bridge only) — the draft lines do not cover a zero entry; flagged in the pass log. TRIMMED 6 Dec 2026: see trimNote6Dec — the variant audios now speak the brief figure-free forms of the trimmed texts.",
            "variantsNote25Nov": "Variants minimally re-worded 25 Nov 2026 so they no longer describe the result as figured at the 2.5% floor (the math changed to per-category top rates). Still Batch 3 DRAFT lines — Rob's markup pass should re-approve the wording and re-set the thresholds, which were calibrated against floor-sized results.",
            "variantAudio": {
              "small": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i09-variant-small.mp3",
              "mid": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i09-variant-mid.mp3",
              "large": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i09-variant-large.mp3"
            },
            "variantAudioCA": {
              "large": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i09-variant-large-ca.mp3",
              "mid": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i09-variant-mid-ca.mp3",
              "small": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i09-variant-small-ca.mp3"
            },
            "bridgeAudio": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i09-readback-bridge.mp3",
            "trimNote6Dec": "READBACK TRIM (Rob, 6 Dec 2026, late): the methodology sentences (top-rate figuring, the 2.5% floor underneath it all) are OUT of all three variants, text and audio — the calculator's spoken intro/explanation now teaches the method up front, so the readback stays brief: the opener, the viewer's figures, one short closer, and one transparency sentence in every variant ('The typical member averages $52.80 a month in Perks.' — Rob: keep the average there for everyone, for transparency). Variant audios re-rendered in Aria (avocado_v2:MAI_01, speed 105, house finish at the i09 chain's 0.0901 speech RMS), ASR-verified word-for-word. Thresholds and variant selection unchanged. The old written resultNote paragraph stays out (removed in B55; verified absent from the result screen in this build).",
            "openerAudioES": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i09-opener.mp3",
            "bridgeAudioES": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i09-readback-bridge.mp3",
            "variantAudioES": {
              "small": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i09-variant-small.mp3",
              "mid": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i09-variant-mid.mp3",
              "large": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i09-variant-large.mp3"
            },
            "esNote": "ES ship: no Spanish variant clips exist (the variants are personalized readbacks); on a Spanish link the variant step of the readback chain is silent and the opener + bridge play in Spanish. The calculator's written layer stays English (see buildNote).",
            "variantAudioCAES": {
              "small": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i09-variant-small-ca.mp3",
              "mid": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i09-variant-mid-ca.mp3",
              "large": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i09-variant-large-ca.mp3"
            }
          },
          "ratesSource": "Item 29 (Rob, 24 Nov 2026): range = the 2.5% floor to the highest classified merchant rate; typical = the median classified merchant rate. Source: ~/workspace/social-audit/starfish-vendors-2.5pct-floor-2026-11-10.csv (490 merchants, classified by name; full audit in v41 work/checks/calculator-category-rates.json). FLAGS: Utilities has NO classified merchants (floor line only, no typical claimed); Gas (Pilot Flying J 4%) and Cell phone (U.S. Cellular 8%) typicals rest on a single merchant each; Apparel's 22% top is Callaway — real, but above the film's 20% Perks ceiling (specific merchants do pay up to 22%). STALE SENTENCE REMOVED 5 Dec 2026: an earlier draft of this note said the result math stayed at the 2.5% floor — superseded 25 Nov 2026 (see mathNote); the design of record is per-category TOP-rate math. | 25 Nov 2026: result math moved to the per-category top rates per Rob's re-confirmed design (see mathNote). Utilities stays at the 2.5% floor in the math — no classified merchant rate exists for it; flagged, not invented.",
          "prefillNote": "Item 28 (Rob, 24 Nov 2026) + final-pass audit (5 Dec 2026): defaults sum to $2,520/mo of typical household spending. Categories stay separate lines. The result is figured per category at that category's TOP rate (see mathNote), so the pre-filled result opens at $179.85/mo ($2,158.20/yr); the 2.5%-floor figure on the same spending is $63.00/mo ($756/yr) and is kept only as the labeled floor reference / no-viewer-number fallback example. (Supersedes the earlier wording of this note, which described the opening result as the floor result.)",
          "resultLabel": "That's money the financial matrix is taking from you every month. Here's what you take back:",
          "mathNote": "CHANGED 25 Nov 2026 (Rob re-confirmed the locked 24 Nov design): the result math is per-category — each category's amount x that category's highest classified merchant rate (rateData.maxPct), summed. This supersedes the v41 item-29 note that the result stayed at the 2.5% floor; pairing display typicals only is no longer the design. The answer record now carries backMonthly (the top-rate result, used by the recap and enrollment screens) alongside floorBackMonthly (the same spending at the 2.5% floor, kept for reference). At the pre-filled defaults ($2,520/mo) the top-rate result is $179.85/mo ($2,158.20/yr); the floor result remains $63.00/mo ($756/yr).",
          "takeBackLine": "That number is money the financial matrix is currently taking from you. This is how you take it back — back in your pocket, instead of the banks'.",
          "noResultFallback": {
            "monthly": 63,
            "yearly": 756,
            "note": "Design of record (5 Dec 2026): $63/mo / $756/yr are the film's 2.5%-floor EXAMPLE on the pre-filled typicals. They may appear ONLY where no viewer number exists (e.g. the film's baked s07 number card when the viewer never ran the calculator — the player's dynamic chips then stay dark and the baked example stands). Wherever a viewer number exists, screens show the viewer's ACTUAL computed number, never the example."
          },
          "audioES": {
            "question": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i09-explanation.mp3"
          },
          "textES": {
            "title": "LA CALCULADORA ROYAL",
            "question": "¿Cuánto gastas en un mes?",
            "instruction": "Gasto típico de un hogar — ajústalo a tu casa.",
            "resultLabel": "Eso es dinero que la matriz financiera te está quitando cada mes. Esto es lo que recuperas:",
            "resultFloorLabel": "Con el mínimo del 2.5% — el piso — esto vuelve a tu bolsillo:",
            "takeBackLine": "Ese número es dinero que la matriz financiera te está quitando ahora mismo. Así es como lo recuperas: de vuelta a tu bolsillo, en lugar de a los bancos.",
            "categories": {
              "groceries": {
                "label": "Supermercado",
                "rateNote": "Recompensas del 2.5% al 4% — típico: 3%"
              },
              "gas": {
                "label": "Gasolina",
                "rateNote": "Recompensas del 2.5% al 4% — típico: 4%"
              },
              "utilities": {
                "label": "Servicios",
                "rateNote": "Recompensa mínima del 2.5% — el piso, en todas partes",
                "reminders": "Recibo de luz · Gas natural · Agua y drenaje · Servicio de basura · Internet"
              },
              "cell_phone": {
                "label": "Teléfono celular",
                "rateNote": "Recompensas del 2.5% al 8% — típico: 8%"
              },
              "dining": {
                "label": "Restaurantes",
                "rateNote": "Recompensas del 2.5% al 12% — típico: 8%"
              },
              "fast_food": {
                "label": "Comida rápida",
                "rateNote": "Recompensas del 2.5% al 10% — típico: 7%"
              },
              "apparel": {
                "label": "Ropa",
                "rateNote": "Recompensas del 2.5% al 22% — típico: 7.5%"
              },
              "entertainment": {
                "label": "Entretenimiento",
                "rateNote": "Recompensas del 2.5% al 13.8% — típico: 7%"
              }
            },
            "readback": {
              "opener": "Ese es tu número.",
              "bridge": "Y esa cifra solo cuenta tus compras diarias — el Paso 1. Todo lo que vas a ver se suma a eso: la mentalidad, los mentores y el apalancamiento.",
              "variants": {
                "small": "Tus {monthly} al mes, {yearly} al año, son dinero real que hoy sale de tu cuenta y nunca regresa. El miembro típico promedia $52.80 al mes en Perks.",
                "mid": "Eso es dinero real: dinero que hoy sale de tu cuenta cada mes y nunca regresa. Son {monthly} al mes, {yearly} al año, de vuelta a tu bolsillo en lugar de a los bancos. El miembro típico promedia $52.80 al mes en Perks.",
                "large": "Mira eso. Eso no es poca cosa: son {yearly} al año que el sistema te ha estado quitando en silencio, y que empiezan a regresar. El miembro típico promedia $52.80 al mes en Perks."
              },
              "variantsCA": {
                "small": "Tus {monthly} al mes, {yearly} al año, son dinero real que hoy sale de tu cuenta y nunca regresa. Los miembros que lo usan regularmente promedian $54.20 canadienses al mes en Perks.",
                "mid": "Eso es dinero real: dinero que hoy sale de tu cuenta cada mes y nunca regresa. Son {monthly} al mes, {yearly} al año, de vuelta a tu bolsillo en lugar de a los bancos. Los miembros que lo usan regularmente promedian $54.20 canadienses al mes en Perks.",
                "large": "Mira eso. Eso no es poca cosa: son {yearly} al año que el sistema te ha estado quitando en silencio, y que empiezan a regresar. Los miembros que lo usan regularmente promedian $54.20 canadienses al mes en Perks."
              }
            },
            "recapQuestionShort": "cuánto gastas en un mes"
          }
        }
      ],
      "duration": 200.961,
      "filePortrait": "portrait/s03-portrait-v5-capped-20261220.mp4"
    },
    {
      "id": "s04",
      "n": 4,
      "title": "Step 2 — Wealth Thinking",
      "titleES": "Paso 2 — Pensamiento de Riqueza",
      "file": "s04-listeningfix-20261219.mp4",
      "fileES": "es/s04-v7-20261229.mp4",
      "filmRange": "8:13.2-10:44.4",
      "interactions": [
        {
          "canvaBenchmarkNote": "Board modeled on Canva's vision boards (Rob, 19 Nov 2026): collage with mixed photo sizes and words on the board, 'more like this' after a pick, own-photo upload per category, and image exports including a phone wallpaper size.",
          "capture": "dream_board",
          "categories": [
            {
              "descriptor": "How your days look",
              "gallery": [
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/never-miss-a-game.jpg",
                  "label": "Never miss a game again",
                  "description": "Front row at every game, every recital, every school play — not the highlights on someone else's phone.",
                  "clip": "calendar-never-miss-a-game-4s.mp4",
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "poster extracted from the wired clip (frame at 0.5s)"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/first-one-there.jpg",
                  "label": "First one there when family calls",
                  "description": "When your kids or your parents need you, you're there within the hour — not after you beg for the day off.",
                  "clip": "calendar-first-one-there-4s.mp4",
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "poster extracted from the wired clip (frame at 0.5s)"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/draft-school-pickup-every-single-day.jpg",
                  "label": "School pickup, every single day",
                  "description": "Yours is the face your kids look for when the bell rings — every day, not just the days you could get away.",
                  "clip": null,
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "APPROXIMATE poster: nearest existing gallery photo — this draft choice has no clip/poster of its own yet Poster stored as its own copy (assets/dreamboard/calendar/draft-school-pickup-every-single-day.jpg) of the matched photo so board-link encoding stays unambiguous."
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/draft-coach-the-team-yourself.jpg",
                  "label": "Coach the team yourself",
                  "description": "Your name on the roster as head coach — every practice, every game, season after season.",
                  "clip": null,
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "APPROXIMATE poster: nearest existing gallery photo — this draft choice has no clip/poster of its own yet Poster stored as its own copy (assets/dreamboard/calendar/draft-coach-the-team-yourself.jpg) of the matched photo so board-link encoding stays unambiguous."
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/draft-there-for-every-birthday.jpg",
                  "label": "There for every birthday",
                  "description": "Every candle, every party, every milestone — in the room in person, not on a video call from a job site.",
                  "clip": null,
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "APPROXIMATE poster: nearest existing gallery photo — this draft choice has no clip/poster of its own yet Poster stored as its own copy (assets/dreamboard/calendar/draft-there-for-every-birthday.jpg) of the matched photo so board-link encoding stays unambiguous."
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/draft-grandkids-get-you-any-day-they-ask.jpg",
                  "label": "Grandkids get you any day they ask",
                  "description": "No twice-a-year scheduled visit — they get Grandpa and Grandma on an ordinary Tuesday, just because.",
                  "clip": null,
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "APPROXIMATE poster: nearest existing gallery photo — this draft choice has no clip/poster of its own yet Poster stored as its own copy (assets/dreamboard/calendar/draft-grandkids-get-you-any-day-they-ask.jpg) of the matched photo so board-link encoding stays unambiguous."
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/date-night-wednesday.jpg",
                  "label": "Date night on a Wednesday",
                  "description": "Middle of the week, middle of the day if you want — because the calendar answers to you now.",
                  "clip": "calendar-wednesday-at-the-lake-4s.mp4",
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "poster extracted from the wired clip (frame at 0.5s)"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/slow-mornings.jpg",
                  "label": "Slow mornings, coffee on the porch",
                  "description": "The sun comes up, nobody is rushing, and breakfast takes exactly as long as it takes.",
                  "clip": "calendar-no-alarm-morning-4s.mp4",
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "poster extracted from the wired clip (frame at 0.5s)"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/tuesday-feels-like-saturday.jpg",
                  "label": "A Tuesday that feels like Saturday",
                  "description": "No alarm, no commute, no permission slip — a weekday morning that belongs to you and your family.",
                  "clip": "calendar-tuesday-feels-like-saturday-4s.mp4",
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "poster extracted from the wired clip (frame at 0.5s)"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/draft-four-day-weekends-all-year-long.jpg",
                  "label": "Four-day weekends, all year long",
                  "description": "A long weekend isn't a holiday exception anymore; it's just how your weeks are built.",
                  "clip": null,
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "APPROXIMATE poster: nearest existing gallery photo — this draft choice has no clip/poster of its own yet Poster stored as its own copy (assets/dreamboard/calendar/draft-four-day-weekends-all-year-long.jpg) of the matched photo so board-link encoding stays unambiguous."
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/draft-retire-to-your-purpose-not-from-your-job.jpg",
                  "label": "Retire to your purpose, not from your job",
                  "description": "Your strongest years spent on what you were made for — mentoring, serving, building — not just cashing a check until you can't.",
                  "clip": null,
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "APPROXIMATE poster: nearest existing gallery photo — this draft choice has no clip/poster of its own yet Poster stored as its own copy (assets/dreamboard/calendar/draft-retire-to-your-purpose-not-from-your-job.jpg) of the matched photo so board-link encoding stays unambiguous."
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/draft-work-because-you-want-to-not-because-you.jpg",
                  "label": "Work because you want to, not because you have to",
                  "description": "Projects you choose, hours you set — work that feels like a calling instead of a cage.",
                  "clip": null,
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "APPROXIMATE poster: nearest existing gallery photo — this draft choice has no clip/poster of its own yet Poster stored as its own copy (assets/dreamboard/calendar/draft-work-because-you-want-to-not-because-you.jpg) of the matched photo so board-link encoding stays unambiguous."
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-01.jpg",
                  "label": "Slow family breakfast",
                  "source": "https://www.cookist.com/10-foods-you-should-never-eat-in-the-morning/",
                  "tags": [
                    "family",
                    "morning",
                    "breakfast"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-02.jpg",
                  "label": "Dad coaching soccer",
                  "source": "https://jobs4football.com/tag/roles/",
                  "tags": [
                    "kids",
                    "sports",
                    "outdoors"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-03.jpg",
                  "label": "Date night laughter",
                  "source": "https://www.highriskmerchantaccountprovider.com/dating-merchant-account/",
                  "tags": [
                    "couple",
                    "evening",
                    "date"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-04.jpg",
                  "label": "Dinner for two",
                  "source": "http://meetpositives.com",
                  "tags": [
                    "couple",
                    "evening",
                    "date"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-05.jpg",
                  "label": "Coffee and laptop mornings",
                  "source": "https://nazran.amberrussia.ru/blog/obzory/yantarnaya-kislota-dlya-chego-nuzhna-kak-prinimat-i-primenyat-dlya-rasteniy/",
                  "tags": [
                    "work",
                    "home",
                    "coffee"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-06.jpg",
                  "label": "Relaxed home office",
                  "source": "https://it-one.es/",
                  "tags": [
                    "work",
                    "home",
                    "coffee"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-07.jpg",
                  "label": "Family game night",
                  "source": "https://herway.net/ways-to-cope-when-your-adult-children-never-really-grow-up/",
                  "tags": [
                    "family",
                    "evening",
                    "games"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-08.jpg",
                  "label": "Board games together",
                  "source": "https://randylemmon.com/fun-things-to-do-on-a-new-years-eve/",
                  "tags": [
                    "family",
                    "evening",
                    "games"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-09.jpg",
                  "label": "Gardening in the backyard",
                  "source": "https://www.epicgardening.com/basics/gardening-tips/page/10/",
                  "tags": [
                    "garden",
                    "outdoors",
                    "family"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-10.jpg",
                  "label": "Hands in the garden",
                  "source": "http://hollandgreenhouse.ca/about",
                  "tags": [
                    "garden",
                    "outdoors",
                    "family"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-11.jpg",
                  "label": "Porch reading and coffee",
                  "source": "https://nestara55.com/",
                  "tags": [
                    "reading",
                    "morning",
                    "porch"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-12.jpg",
                  "label": "Sunrise coffee on the deck",
                  "source": "https://bizravana.com/portfolio/luxury-villa",
                  "tags": [
                    "coffee",
                    "morning",
                    "sunrise"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-13.jpg",
                  "label": "Picnic in the park",
                  "source": "https://cowboyslifeblog.com/family-park-days/",
                  "tags": [
                    "family",
                    "outdoors",
                    "picnic"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-14.jpg",
                  "label": "Blanket picnic lunch",
                  "source": "https://blogs.growoons.com/pl/madre-pakowanie-na-wyjazdy-z-dziecmi-po-polsce/",
                  "tags": [
                    "family",
                    "outdoors",
                    "picnic"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-15.jpg",
                  "label": "Serving at community events",
                  "source": "https://thehungreeapp.com/rotaryd5450cares",
                  "tags": [
                    "volunteering",
                    "community",
                    "service"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-16.jpg",
                  "label": "Volunteering together",
                  "source": "http://bedfordpentecostal.church",
                  "tags": [
                    "volunteering",
                    "community",
                    "service"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-17.jpg",
                  "label": "Hiking the trail together",
                  "source": "https://thecampusresident.ca/",
                  "tags": [
                    "hiking",
                    "family",
                    "outdoors"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-18.jpg",
                  "label": "Cooking together in the kitchen",
                  "source": "https://www.articlesfactory.com/articles/food/finding-the-inspiration-for-cooking.html",
                  "tags": [
                    "cooking",
                    "family",
                    "kitchen"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-19.jpg",
                  "label": "Morning workout at home",
                  "source": "https://lovelifebefit.com/morning-workouts/",
                  "tags": [
                    "fitness",
                    "morning",
                    "home"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-20.jpg",
                  "label": "Home workout energy",
                  "source": "https://selfcarego.com/blog",
                  "tags": [
                    "fitness",
                    "morning",
                    "home"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-21.jpg",
                  "label": "Guitar time at home",
                  "source": "https://vancouverfamilymagazine.com/tag/dads/",
                  "tags": [
                    "music",
                    "home",
                    "hobby"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-22.jpg",
                  "label": "Music in the living room",
                  "source": "https://mullingarctc.ie",
                  "tags": [
                    "music",
                    "home",
                    "hobby"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-23.jpg",
                  "label": "Sprinkler fun in the backyard",
                  "source": "https://naturesafemosquito.com/",
                  "tags": [
                    "kids",
                    "summer",
                    "backyard"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-24.jpg",
                  "label": "Family bike ride",
                  "source": "https://amygblog.com/2022/05/03/how-to-get-more-active-this-spring/",
                  "tags": [
                    "biking",
                    "family",
                    "outdoors"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-25.jpg",
                  "label": "Camping morning breakfast",
                  "source": "https://www.loirebybike.co.uk/tsft/camping-eco-loire-mauges-sur-loire-en/",
                  "tags": [
                    "camping",
                    "family",
                    "morning"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-26.jpg",
                  "label": "Breakfast at the campsite",
                  "source": "https://storagequest.com.au/make-a-comfortable-campsite-self-storage-caroline-springs/",
                  "tags": [
                    "camping",
                    "family",
                    "morning"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-27.jpg",
                  "label": "Painting for the joy of it",
                  "source": "https://www.ahealthyliving.com/mythbusting/is-fruit-sugar-bad-for-you-the-truth-about-fructose",
                  "tags": [
                    "art",
                    "hobby",
                    "creative"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-28.jpg",
                  "label": "Bike ride in the park",
                  "source": "https://www.giftory.com/blogs/things-to-do/top-fun-things-to-do-with-families",
                  "tags": [
                    "biking",
                    "family",
                    "outdoors"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-29.jpg",
                  "label": "Golden hour dog walk",
                  "source": "https://piwigo.1mediainvest.ru/index.php?/tags/972-собаки/3641-питомец/6642-домашние_животные/9620-домашний_любимец&display=large",
                  "tags": [
                    "dog",
                    "evening",
                    "walk"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/calendar-30.jpg",
                  "label": "Fishing with the kids",
                  "source": "https://blog.joneslakemanagement.com/fish-stocking-for-community-ponds-bring-families-together-outdoors",
                  "tags": [
                    "fishing",
                    "kids",
                    "lake"
                  ]
                }
              ],
              "galleryNote": "30 photos in this build; Rob's target is ~50–60 per category — gallery depth grows in the licensing/curation pass.",
              "id": "calendar",
              "title": "THE CALENDAR",
              "validation": "How your days look — this one might be the biggest dream of all. Time is the one thing money can't buy back. Picture a week that belongs to you.",
              "validationSource": "Batch 3 draft lines, interaction-response-lines-drafts-20261118.md (Rob's markup pending; spoken audio not yet recorded)",
              "draftChoicesNote": "Final-pass wiring (5 Dec 2026): the 12 expanded draft choices from dream-choices-calendar-vacation-legacy-draft-20261203.md lead this gallery, each with its sayable label + one-line present-tense scene (description). Choices with a produced clip carry it in the clip field (poster = a frame of that clip); choices without one reuse the nearest existing gallery photo as an APPROXIMATE poster (see posterNote) until their own imagery is produced."
            },
            {
              "descriptor": "The trips you take",
              "gallery": [
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/beach-week-grandkids.jpg",
                  "label": "A beach week with the grandkids",
                  "description": "A whole week in the sand with every grandkid — you footing the bill and loving every minute of it.",
                  "clip": "escape-beach-week-grandkids-4s.mp4",
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "poster extracted from the wired clip (frame at 0.5s)"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/parents-trip-never-took.jpg",
                  "label": "Take your parents on the trip they never took",
                  "description": "The vacation Mom and Dad always put off — given back to them by you, while there's still time.",
                  "clip": "escape-parents-trip-never-took-4s.mp4",
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "poster extracted from the wired clip (frame at 0.5s)"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/missions-trip.jpg",
                  "label": "A missions trip that changes you",
                  "description": "Building, serving, and feeding people on the other side of the world — and coming home a different person.",
                  "clip": "escape-missions-trip-4s.mp4",
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "poster extracted from the wired clip (frame at 0.5s)"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/say-yes-when-friends-call.jpg",
                  "label": "Say yes when friends say \"come with us\"",
                  "description": "No checking the budget, no begging for vacation days — just yes, bags packed, you're in.",
                  "clip": "escape-say-yes-when-friends-call-4s.mp4",
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "poster extracted from the wired clip (frame at 0.5s)"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/christmas-somewhere-warm.jpg",
                  "label": "Christmas somewhere warm",
                  "description": "Sand instead of snow, the whole family together — a holiday nobody has to recover from.",
                  "clip": "escape-whole-family-one-house-4s.mp4",
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "poster extracted from the wired clip (frame at 0.5s)"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/paris-with-the-one-you-love.jpg",
                  "label": "Paris with the one you love",
                  "description": "Coffee under the Eiffel Tower with the person you've been promising it to for twenty years.",
                  "clip": "escape-paris-with-the-one-you-love-4s.mp4",
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "poster extracted from the wired clip (frame at 0.5s)"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/road-trip-no-return-date.jpg",
                  "label": "A road trip with no return date",
                  "description": "The RV packed, the map open, and nowhere you have to be by Monday.",
                  "clip": "escape-road-trip-no-return-date-4s.mp4",
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "poster extracted from the wired clip (frame at 0.5s)"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/safari-at-sunrise.jpg",
                  "label": "Safari at sunrise",
                  "description": "Elephants on the horizon and your family right beside you — seeing the world the way it was made.",
                  "clip": "escape-safari-at-sunrise-4s.mp4",
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "poster extracted from the wired clip (frame at 0.5s)"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/see-it-while-you-can-climb-it.jpg",
                  "label": "See it while you're young enough to climb it",
                  "description": "The canyon hiked, the reef swum, the ruins climbed — now, while your knees still say yes.",
                  "clip": "escape-cappadocia-balloons-4s.mp4",
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "poster extracted from the wired clip (frame at 0.5s)"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/cruise-you-always-talked-about.jpg",
                  "label": "The cruise you always talked about",
                  "description": "You and your spouse on deck at sunset — the trip that was always \"someday\" is finally on the calendar.",
                  "clip": "escape-cruise-you-always-talked-about-4s.mp4",
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "poster extracted from the wired clip (frame at 0.5s)"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/ancestral-homeland.jpg",
                  "label": "Back to where your family came from",
                  "description": "Walking the streets of the ancestral homeland, showing your kids the ground your family's story started on.",
                  "clip": "escape-ancestral-homeland-4s.mp4",
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "poster extracted from the wired clip (frame at 0.5s)"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/cabin-in-the-mountains.jpg",
                  "label": "A cabin in the mountains, phone off",
                  "description": "A week where the loudest sound is the lake, and nobody can reach you but family.",
                  "clip": "escape-cabin-in-the-mountains-4s.mp4",
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "poster extracted from the wired clip (frame at 0.5s)"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-01.jpg",
                  "label": "Tropical beach escape",
                  "source": "https://clicktraveltips.com/",
                  "tags": [
                    "beach",
                    "tropical"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-02.jpg",
                  "label": "Hawaii coastline",
                  "source": "https://pxpuzzles.com/featured/waimanalo-beach-todd-quam.html?product=puzzle",
                  "tags": [
                    "hawaii",
                    "beach",
                    "coast"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-03.jpg",
                  "label": "Caribbean island beach",
                  "source": "https://www.pinterest.es/1virgochk/",
                  "tags": [
                    "caribbean",
                    "beach",
                    "island"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-04.jpg",
                  "label": "Paris, Eiffel Tower",
                  "source": "https://samequizy.pl/czy-kiedykolwiek-byles-w-stolice-panstw/",
                  "tags": [
                    "paris",
                    "city",
                    "europe"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-05.jpg",
                  "label": "Amalfi Coast, Italy",
                  "source": "https://thenaplesexplorer.com/favourites/tours/page/8/",
                  "tags": [
                    "italy",
                    "coast",
                    "europe"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-06.jpg",
                  "label": "Mountain ski resort",
                  "source": "https://www.vrbo.com/en-gb/holiday-homes/holiday-lettings/ski-chalet/ski-chalets-france",
                  "tags": [
                    "ski",
                    "mountains",
                    "snow"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-07.jpg",
                  "label": "RV road trip",
                  "source": "https://pisgahforestrv.com/author/stephanieadmin/page/3/",
                  "tags": [
                    "roadtrip",
                    "rv",
                    "mountains"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-08.jpg",
                  "label": "African safari elephants",
                  "source": "https://www.tapeteos.pl/tapeta/64656/slon-023",
                  "tags": [
                    "safari",
                    "africa",
                    "wildlife"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-09.jpg",
                  "label": "Grand Canyon vista",
                  "source": "https://beyondthejourney.net/best-grand-canyon-viewpoints/",
                  "tags": [
                    "canyon",
                    "nationalpark",
                    "usa"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-10.jpg",
                  "label": "Santorini, Greece",
                  "source": "https://www.musement.com/uk/santorini/",
                  "tags": [
                    "greece",
                    "island",
                    "europe"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-11.jpg",
                  "label": "Balloons over Cappadocia",
                  "source": "https://btt.tn",
                  "tags": [
                    "balloons",
                    "sunrise",
                    "adventure"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-12.jpg",
                  "label": "Northern lights",
                  "source": "https://newartstore.com/shop/?product_count=40&product_view=grid&product_order=asc&product_orderby=default",
                  "tags": [
                    "aurora",
                    "night",
                    "arctic"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-13.jpg",
                  "label": "Japan cherry blossoms",
                  "source": "https://theworldliving.com/countries-in-asia-for-first-time-solo-travelers/",
                  "tags": [
                    "japan",
                    "cherryblossom",
                    "temple"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-14.jpg",
                  "label": "Swiss Alps by train",
                  "source": "https://www.tiket.com/",
                  "tags": [
                    "switzerland",
                    "alps",
                    "train"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-15.jpg",
                  "label": "Desert dunes at sunset",
                  "source": "https://wallpapercave.com/4k-sand-wallpapers",
                  "tags": [
                    "desert",
                    "dunes",
                    "sunset"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-16.jpg",
                  "label": "New York City trip",
                  "source": "https://clubtravelscape.com/2024/06/03/the-worlds-top-10-instagrammable-places/",
                  "tags": [
                    "newyork",
                    "city",
                    "usa"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-17.jpg",
                  "label": "Ireland green coast",
                  "source": "https://www.comptoirdesvoyages.fr/voyage-tag/kerry/432",
                  "tags": [
                    "ireland",
                    "countryside",
                    "coast"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-18.jpg",
                  "label": "Bali temple jungle",
                  "source": "https://edenhookah.com/media/tpost/zd8acol0k1-exploring-bali-sacred-locations-alone-a",
                  "tags": [
                    "bali",
                    "temple",
                    "jungle"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-19.jpg",
                  "label": "Rome, Colosseum",
                  "source": "http://visitrome.com/rome/travel-guides/tours-and-attractions/the-colosseum-in-rome-complete-visitor-guide",
                  "tags": [
                    "rome",
                    "italy",
                    "europe"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-20.jpg",
                  "label": "Lake boating at sunset",
                  "source": "https://teentruth.net/guide-wrapping-up-school-year/",
                  "tags": [
                    "lake",
                    "boating",
                    "sunset"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-21.jpg",
                  "label": "Beach resort escape",
                  "source": "https://www.endless-view.gr/el/hotel-beach/",
                  "tags": [
                    "resort",
                    "beach",
                    "pool"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-22.jpg",
                  "label": "Mountain cabin lake",
                  "source": "https://www.pinvibe.com/media/827536500318194200",
                  "tags": [
                    "cabin",
                    "lake",
                    "mountains"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-23.jpg",
                  "label": "Hawaii waterfall",
                  "source": "https://theplanetd.com/best-hikes-in-hawaii/",
                  "tags": [
                    "hawaii",
                    "waterfall",
                    "jungle"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-24.jpg",
                  "label": "Cruise ship aerial",
                  "source": "https://www.foxworldtravel.com/vacation-type/ocean-cruising/",
                  "tags": [
                    "cruise",
                    "ocean",
                    "ship"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-25.jpg",
                  "label": "Tropical island paradise",
                  "source": "https://www.tammystraveladventures.com/",
                  "tags": [
                    "tropical",
                    "beach",
                    "island"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-26.jpg",
                  "label": "Boating in Montana",
                  "source": "https://roamingmontana.com/boating-in-montana/",
                  "tags": [
                    "lake",
                    "boating",
                    "mountains"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-27.jpg",
                  "label": "Balloons over valley",
                  "source": "https://www.pinterest.co.uk/ideas/autumn-hot-air-balloon-ride/937804264467/",
                  "tags": [
                    "balloons",
                    "valley",
                    "sunrise"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-28.jpg",
                  "label": "Grand Canyon panorama",
                  "source": "https://www.earthtrekkers.com/best-south-rim-viewpoints-grand-canyon/",
                  "tags": [
                    "canyon",
                    "nationalpark",
                    "panorama"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-29.jpg",
                  "label": "Safari elephants herd",
                  "source": "https://pixelsmerch.com/featured/three-elephants-walking-in-kenya-africa-good-focused.html?product=pouch",
                  "tags": [
                    "safari",
                    "elephants",
                    "wildlife"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-30.jpg",
                  "label": "Ireland lighthouse coast",
                  "source": "https://fineartamerica.com/featured/valentia-lighthouse-ireland-alida-thorpe.html?product=pouch",
                  "tags": [
                    "ireland",
                    "coast",
                    "lighthouse"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-31.jpg",
                  "label": "Cappadocia balloons sunrise",
                  "source": "https://th.oooh.com/contents/plan/129/",
                  "tags": [
                    "balloons",
                    "cappadocia",
                    "sunrise"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/escape-32.jpg",
                  "label": "Cruise deck at sunset",
                  "source": "https://www.ncl.com/travel-blog/best-seasons-cruise",
                  "tags": [
                    "cruise",
                    "sunset",
                    "ocean"
                  ]
                }
              ],
              "galleryNote": "32 photos in this build; Rob's target is ~50–60 per category — gallery depth grows in the licensing/curation pass.",
              "id": "escape",
              "title": "THE ESCAPE",
              "validation": "The escape — the trips you take. Now picture who's sitting next to you on that one. Memories like that are the real wealth, aren't they?",
              "validationSource": "Batch 3 draft lines, interaction-response-lines-drafts-20261118.md (Rob's markup pending; spoken audio not yet recorded)",
              "draftChoicesNote": "Final-pass wiring (5 Dec 2026): the 12 expanded draft choices from dream-choices-calendar-vacation-legacy-draft-20261203.md lead this gallery, each with its sayable label + one-line present-tense scene (description). Choices with a produced clip carry it in the clip field (poster = a frame of that clip); choices without one reuse the nearest existing gallery photo as an APPROXIMATE poster (see posterNote) until their own imagery is produced."
            },
            {
              "descriptor": "Where you live",
              "gallery": [
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-01.jpg",
                  "label": "Mountain cabin",
                  "source": "https://www.garden.eco/mountain-home-exterior-ideas",
                  "tags": [
                    "mountains",
                    "cabin"
                  ],
                  "clip": "home-01-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-02.jpg",
                  "label": "Alpine mountain house",
                  "source": "https://www.livingidahohomes.com/",
                  "tags": [
                    "mountains",
                    "alpine"
                  ],
                  "clip": "home-02-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-03.jpg",
                  "label": "Lake house at sunset",
                  "source": "https://articles.drinkharmonia.com/I-Run-A-Vacation-Rental",
                  "tags": [
                    "lake",
                    "sunset"
                  ],
                  "clip": "home-03-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-04.jpg",
                  "label": "Luxury lakefront home",
                  "source": "https://www.builderleadconverter.com/blog/home-builder-profit-margins/",
                  "tags": [
                    "lake",
                    "luxury"
                  ],
                  "clip": "home-04-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-05.jpg",
                  "label": "Oceanfront beach house",
                  "source": "https://suite101.com/30-cedar-shake-curb-appeal-ideas/",
                  "tags": [
                    "beach",
                    "ocean"
                  ],
                  "clip": "home-05-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-06.jpg",
                  "label": "Coastal beach house",
                  "source": "https://hearthandpetals.com/beach-house-exterior-inspiration-we-keep-coming-back-to/",
                  "tags": [
                    "beach",
                    "ocean"
                  ],
                  "clip": "home-06-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-07.jpg",
                  "label": "Modern farmhouse",
                  "source": "https://familyhomeinspo.com/bright-white-farmhouse-exterior-ideas-that-feel-fresh-without-looking-cold/",
                  "tags": [
                    "farmhouse",
                    "modern"
                  ],
                  "clip": "home-07-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-08.jpg",
                  "label": "White farmhouse with porch",
                  "source": "https://suite101.com/30-country-house-exterior-ideas/",
                  "tags": [
                    "farmhouse",
                    "porch"
                  ],
                  "clip": "home-08-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-09.jpg",
                  "label": "Log home in the mountains",
                  "source": "https://www.garden.eco/mountain-home-exterior-ideas",
                  "tags": [
                    "log",
                    "mountains"
                  ],
                  "clip": "home-09-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-10.jpg",
                  "label": "Mediterranean villa",
                  "source": "https://www.archigpt.io/zh",
                  "tags": [
                    "villa",
                    "mediterranean"
                  ],
                  "clip": "home-10-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-11.jpg",
                  "label": "Luxury home at twilight",
                  "source": "https://tf20.thefoldline.com/physician-salary-actual-2025-projected-2026-velvetjobs/",
                  "tags": [
                    "luxury",
                    "twilight"
                  ],
                  "clip": "home-11-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-12.jpg",
                  "label": "Luxury home with pool",
                  "source": "https://www.houzz.com/photos/the-modern-desert-oasis-contemporary-pool-phoenix-phvw-vp~206550003",
                  "tags": [
                    "luxury",
                    "pool"
                  ],
                  "clip": "home-12-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-13.jpg",
                  "label": "Ski chalet in snow",
                  "source": "https://electricallogic.com/portfolio/",
                  "tags": [
                    "ski",
                    "chalet",
                    "snow"
                  ],
                  "clip": "home-13-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-14.jpg",
                  "label": "Ski chalet at dusk",
                  "source": "https://www.skiwhitecaviar.com/",
                  "tags": [
                    "ski",
                    "chalet",
                    "snow"
                  ],
                  "clip": "home-14-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-15.jpg",
                  "label": "Ranch house at sunset",
                  "source": "https://www.landsearch.com/agricultural/oran-tx",
                  "tags": [
                    "ranch",
                    "sunset"
                  ],
                  "clip": "home-15-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-16.jpg",
                  "label": "Ranch homestead at dusk",
                  "source": "https://ucranchesforsale.com/property/texas-homestead-for-sale-in-winnsboro/",
                  "tags": [
                    "ranch",
                    "land"
                  ],
                  "clip": "home-16-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-17.jpg",
                  "label": "Desert modern home",
                  "source": "https://shoes-web.ru/kastomniyy/dom/",
                  "tags": [
                    "desert",
                    "modern"
                  ],
                  "clip": "home-17-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-18.jpg",
                  "label": "Desert home at dusk",
                  "source": "https://houseplan.it.com/h/contemporary-desert-house-plans.html",
                  "tags": [
                    "desert",
                    "modern"
                  ],
                  "clip": "home-18-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-19.jpg",
                  "label": "Penthouse city view",
                  "source": "https://apartmentstreets.com/living-basics/apartment-types/",
                  "tags": [
                    "city",
                    "penthouse"
                  ],
                  "clip": "home-19-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-20.jpg",
                  "label": "Penthouse at dusk",
                  "source": "https://alacritys.in/blog/penthouse-design-solutions-and-trends/",
                  "tags": [
                    "city",
                    "penthouse"
                  ],
                  "clip": "home-20-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-21.jpg",
                  "label": "Country farmhouse retreat",
                  "source": "https://aplushomekeeping.com/areas-we-serve/green-pastures-73151",
                  "tags": [
                    "country",
                    "farmhouse"
                  ],
                  "clip": "home-21-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-22.jpg",
                  "label": "Colonial home in autumn",
                  "source": "https://hhomedesign.com/white-brick-house-with-black-trim/",
                  "tags": [
                    "colonial",
                    "classic"
                  ],
                  "clip": "home-22-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-23.jpg",
                  "label": "Classic colonial home",
                  "source": "https://sablesellshomes.com",
                  "tags": [
                    "colonial",
                    "classic"
                  ],
                  "clip": "home-23-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-24.jpg",
                  "label": "Tiny A-frame overlook",
                  "source": "https://homeg.org/tiny-a-frame-cabins-3050",
                  "tags": [
                    "a-frame",
                    "cabin"
                  ],
                  "clip": "home-24-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-25.jpg",
                  "label": "Rustic A-frame cabin",
                  "source": "https://homeg.org/tiny-a-frame-cabins-3050",
                  "tags": [
                    "a-frame",
                    "cabin"
                  ],
                  "clip": "home-25-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-26.jpg",
                  "label": "Craftsman home with porch",
                  "source": "https://suite101.com/30-porch-entry-ideas/",
                  "tags": [
                    "craftsman",
                    "porch"
                  ],
                  "clip": "home-26-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-27.jpg",
                  "label": "Craftsman bungalow",
                  "source": "https://hutchmarketing.com/portfolio/",
                  "tags": [
                    "craftsman",
                    "porch"
                  ],
                  "clip": "home-27-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-28.jpg",
                  "label": "Stone cottage garden",
                  "source": "https://wallpapercave.com/pretty-countryside-cottage-wallpapers",
                  "tags": [
                    "cottage",
                    "garden"
                  ],
                  "clip": "home-28-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-29.jpg",
                  "label": "Cotswold stone cottage",
                  "source": "https://airmail.news/issues/2025-6-21/the-prettiest-village-in-england",
                  "tags": [
                    "cottage",
                    "garden"
                  ],
                  "clip": "home-29-16s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-30.jpg",
                  "label": "Dream home at dusk",
                  "source": "https://window-depot.com/",
                  "tags": [
                    "suburban",
                    "twilight"
                  ],
                  "clip": "home-30-16s.mp4"
                }
              ],
              "galleryNote": "30 photos in this build; Rob's target is ~50–60 per category — gallery depth grows in the licensing/curation pass.",
              "id": "home",
              "title": "HOME BASE",
              "validation": "Home base — where your life actually happens. Picture the mornings there. Picture the people you love in those rooms. That is worth building toward.",
              "validationSource": "Batch 3 draft lines, interaction-response-lines-drafts-20261118.md (Rob's markup pending; spoken audio not yet recorded)"
            },
            {
              "descriptor": "The car in your driveway",
              "gallery": [
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-01.jpg",
                  "label": "Porsche 911",
                  "source": "",
                  "tags": [
                    "porsche",
                    "benchmark",
                    "icon"
                  ],
                  "clip": "ride-sports-01-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-02.jpg",
                  "label": "Corvette Stingray",
                  "source": "https://www.carthrottle.com/about-us/authors/70923?page=53",
                  "tags": [
                    "corvette",
                    "attainable",
                    "hero"
                  ],
                  "clip": "ride-sports-02-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-03.jpg",
                  "label": "Corvette Z06",
                  "source": "",
                  "tags": [
                    "corvette",
                    "track",
                    "v8"
                  ],
                  "clip": "ride-sports-03-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-04.jpg",
                  "label": "Cayman GT4 RS",
                  "source": "https://dailydriver.pl/nowosci/premiery/porsche-718-cayman-gt4-rs-to-niska-masa-wielka-moc-i-pakiet-weissach/",
                  "tags": [
                    "porsche",
                    "track",
                    "precision"
                  ],
                  "clip": "ride-sports-04-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-05.jpg",
                  "label": "BMW M2",
                  "source": "https://Www.motortrend.com/news/2020-bmw-m2-cs-specs-photos-details/photos",
                  "tags": [
                    "bmw",
                    "manual",
                    "compact"
                  ],
                  "clip": "ride-sports-05-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-06.jpg",
                  "label": "BMW M4 Competition",
                  "source": "https://jita.cvmusicstudio.com/specs-bmw-m4-competition.html",
                  "tags": [
                    "bmw",
                    "daily",
                    "pace"
                  ],
                  "clip": "ride-sports-06-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-07.jpg",
                  "label": "AMG GT 63",
                  "source": "https://sizka.ru/mercedes/benz/amg-gt-2024/",
                  "tags": [
                    "mercedes",
                    "amg",
                    "luxury"
                  ],
                  "clip": "ride-sports-07-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-08.jpg",
                  "label": "Aston Martin Vantage",
                  "source": "https://www.autouncle.de/pl/d/225203896-nowy-2025-aston-martin-vantage-663-km",
                  "tags": [
                    "aston martin",
                    "british",
                    "gentleman"
                  ],
                  "clip": "ride-sports-08-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-09.jpg",
                  "label": "Ferrari 296 GTB",
                  "source": "https://prestigeimports.aandemo.com/blog/key-highlights-of-the-ferrari-296-gtb/",
                  "tags": [
                    "ferrari",
                    "hybrid",
                    "v6"
                  ],
                  "clip": "ride-sports-09-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-10.jpg",
                  "label": "Lamborghini Huracán",
                  "source": "https://www.motortrend.com/news/2016-lamborghini-huracan-adds-cylinder-deactivation/",
                  "tags": [
                    "lamborghini",
                    "poster car",
                    "v10"
                  ],
                  "clip": "ride-sports-10-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-11.jpg",
                  "label": "Lamborghini Revuelto",
                  "source": "https://wallpapercave.com/lamborghini-and-ferrari-wallpapers",
                  "tags": [
                    "lamborghini",
                    "v12",
                    "flagship"
                  ],
                  "clip": "ride-sports-11-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-12.jpg",
                  "label": "McLaren 750S",
                  "source": "https://www.hdcarwallpapers.com/mclaren_750s_spider-wallpapers",
                  "tags": [
                    "mclaren",
                    "lightweight",
                    "supercar"
                  ],
                  "clip": "ride-sports-12-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-13.jpg",
                  "label": "Audi R8",
                  "source": "",
                  "tags": [
                    "audi",
                    "v10",
                    "everyday supercar"
                  ],
                  "clip": "ride-sports-13-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-14.jpg",
                  "label": "Nissan GT-R",
                  "source": "https://www.autoblog.com/tag/nissan/page/7",
                  "tags": [
                    "nissan",
                    "godzilla",
                    "awd"
                  ],
                  "clip": "ride-sports-14-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-15.jpg",
                  "label": "Toyota GR Supra",
                  "source": "https://www.hdcarwallpapers.com/toyota_gr_supra_2_0_fuji_speedway_edition_2021_5k_2-wallpapers",
                  "tags": [
                    "toyota",
                    "track",
                    "attainable"
                  ],
                  "clip": "ride-sports-15-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-16.jpg",
                  "label": "Nissan Z NISMO",
                  "source": "https://www.topspeed.sk/novinky/novy-nissan-z-nismo-ma-vyssi-vykon-prepracovany-podvozok-a-dve-zasadne-chyby/23560",
                  "tags": [
                    "nissan",
                    "retro",
                    "nismo"
                  ],
                  "clip": "ride-sports-16-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-17.jpg",
                  "label": "Lotus Emira",
                  "source": "https://www.thelotusforums.com/latest-news/lotus-cars-news/lotus-emira-first-edition-featuring-the-worlds-most-powerful-four-cylinder-engine/",
                  "tags": [
                    "lotus",
                    "analog",
                    "lightweight"
                  ],
                  "clip": "ride-sports-17-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-18.jpg",
                  "label": "Maserati MC20",
                  "source": "https://www.maseratiofpittsburgh.com/2024-maserati-mc20",
                  "tags": [
                    "maserati",
                    "italian",
                    "exotic"
                  ],
                  "clip": "ride-sports-18-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-19.jpg",
                  "label": "Lexus LC 500",
                  "source": "https://www.cargurus.com/research/articles/best-cheap-supercars-under-100000",
                  "tags": [
                    "lexus",
                    "v8",
                    "grand tourer"
                  ],
                  "clip": "ride-sports-19-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-20.jpg",
                  "label": "Dodge Viper",
                  "source": "https://my350z.com/forum/2003-2009-nissan-350z/240188-2007-nissan-350z-info-from-carscoop.html",
                  "tags": [
                    "dodge",
                    "raw",
                    "american"
                  ],
                  "clip": "ride-sports-20-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-03.jpg",
                  "label": "Mazda MX-5 Miata",
                  "source": "https://surasmi.web.app/2018-mazda-mx-5-miata-rf.html",
                  "tags": [
                    "mazda",
                    "roadster",
                    "lightweight"
                  ],
                  "clip": "ride-convertibles-03-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-22.jpg",
                  "label": "Toyota GR86",
                  "source": "https://www.cargurus.com/research/articles/2024-toyota-gr86-pricing-specs-release-date",
                  "tags": [
                    "toyota",
                    "value",
                    "fun"
                  ],
                  "clip": "ride-sports-22-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-23.jpg",
                  "label": "Acura NSX",
                  "source": "",
                  "tags": [
                    "acura",
                    "hybrid",
                    "supercar"
                  ],
                  "clip": "ride-sports-23-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-16.jpg",
                  "label": "Mustang Dark Horse",
                  "source": "https://www.motortrend.com/features/s650-mustang/",
                  "tags": [
                    "ford",
                    "mustang",
                    "manual"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-25.jpg",
                  "label": "Bugatti Tourbillon",
                  "source": "https://topgearmag.in/news/launches/bugatti-unleashes-v16-hybrid-tourbillon-producing-1800-hp",
                  "tags": [
                    "bugatti",
                    "halo",
                    "stretch"
                  ],
                  "clip": "ride-sports-25-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-01.jpg",
                  "label": "Range Rover",
                  "source": "https://www.motortrend.com/news/land-rover-reveals-new-2013-range-rover-details-photos-257499/photos",
                  "tags": [
                    "luxury",
                    "flagship",
                    "british"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-02.jpg",
                  "label": "Range Rover Sport",
                  "source": "https://tf20.thefoldline.com/18th-birthday-wishes-grandson/",
                  "tags": [
                    "luxury",
                    "sporty",
                    "british"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-03.jpg",
                  "label": "Cadillac Escalade",
                  "source": "https://www.autogespot.com/cadillac-escalade-v/2024/12/26",
                  "tags": [
                    "luxury",
                    "american",
                    "full-size"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-04.jpg",
                  "label": "Mercedes G-Class",
                  "source": "https://www.motortrend.com/reviews/2016-mercedes-benz-g550-review/photos",
                  "tags": [
                    "luxury",
                    "icon",
                    "off-road"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-05.jpg",
                  "label": "Porsche Cayenne Turbo GT",
                  "source": "https://response.jp/article/img/2023/07/08/373036/1907373.html",
                  "tags": [
                    "luxury",
                    "performance",
                    "porsche"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-06.jpg",
                  "label": "BMW X7 M60i",
                  "source": "https://www.overstockedcars.com/car/2023-bmw-x7-m60i/5UX33EM07P9R10759",
                  "tags": [
                    "luxury",
                    "three-row",
                    "v8"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-07.jpg",
                  "label": "BMW X5 M",
                  "source": "https://telegra.ph/Bmv-H5-Seryj-Foto-02-23",
                  "tags": [
                    "luxury",
                    "performance",
                    "driver"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-08.jpg",
                  "label": "Genesis GV80",
                  "source": "https://uae.yallamotor.com/new-cars/amp/genesis/gv80/2022",
                  "tags": [
                    "luxury",
                    "value",
                    "design"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-09.jpg",
                  "label": "Genesis GV70",
                  "source": "https://wwc.inf.biz.id/blg-immobilier-avis/",
                  "tags": [
                    "luxury",
                    "compact",
                    "value"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-10.jpg",
                  "label": "Lincoln Navigator",
                  "source": "",
                  "tags": [
                    "luxury",
                    "american",
                    "full-size"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-11.jpg",
                  "label": "Lexus GX 550",
                  "source": "https://money.smt.docomo.ne.jp/column-detail/1925438",
                  "tags": [
                    "luxury",
                    "off-road",
                    "lexus"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-12.jpg",
                  "label": "Lexus LX 600",
                  "source": "https://www.carexpert.com.au/car-news/2022-lexus-lx-range-detailed",
                  "tags": [
                    "luxury",
                    "flagship",
                    "lexus"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-13.jpg",
                  "label": "Lexus RX",
                  "source": "https://www.lexuscollection.com.br/modelos/rx-500h",
                  "tags": [
                    "luxury",
                    "hybrid",
                    "lexus"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-14.jpg",
                  "label": "Mercedes GLE",
                  "source": "https://www.driveninja.com/make/mfr-mercedes-benz/model/mdl-mercedes-benz-gle/trim-level/tl-mercedes-benz-gle-v167-2021-350-4matic/",
                  "tags": [
                    "luxury",
                    "three-row",
                    "german"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-15.jpg",
                  "label": "Mercedes GLS / Maybach",
                  "source": "https://telegra.ph/Novyj-Gls-2026-Foto-12-29",
                  "tags": [
                    "luxury",
                    "flagship",
                    "maybach"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-16.jpg",
                  "label": "Audi Q7",
                  "source": "https://www.autouncle.de/ro/outgoing_link/audi/222859516/411880880",
                  "tags": [
                    "luxury",
                    "seven-seat",
                    "tech"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-17.jpg",
                  "label": "Audi RS Q8",
                  "source": "https://www.motorsport24.nl/product-categorie/audi/",
                  "tags": [
                    "luxury",
                    "performance",
                    "audi"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-23.jpg",
                  "label": "Volvo XC90",
                  "source": "",
                  "tags": [
                    "luxury",
                    "family",
                    "safety"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-19.jpg",
                  "label": "Acura MDX Type S",
                  "source": "https://cardrav.com/2026-acura-mdx-type-s-overview/",
                  "tags": [
                    "luxury",
                    "three-row",
                    "attainable"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-20.jpg",
                  "label": "Porsche Macan",
                  "source": "",
                  "tags": [
                    "luxury",
                    "compact",
                    "porsche"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-03.jpg",
                  "label": "Land Rover Defender",
                  "source": "",
                  "tags": [
                    "luxury",
                    "off-road",
                    "adventure"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-22.jpg",
                  "label": "Aston Martin DBX707",
                  "source": "https://avitqahu.ru/avtonovosti/aston-martin/57218-aston-martin-dbx707-samyj-moschnyj-ljuksovyj-suv-v-mire-i-vozmozhno-samyj-bystryj-aston-martin.html",
                  "tags": [
                    "luxury",
                    "performance",
                    "british"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-23.jpg",
                  "label": "Lamborghini Urus SE",
                  "source": "https://www.thestreet.com/investing/stocks/lamborghini-revs-up-competition-with-brand-new-urus-super-suv-14494299",
                  "tags": [
                    "luxury",
                    "supercar",
                    "italian"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-24.jpg",
                  "label": "Bentley Bentayga",
                  "source": "https://www.autoexpress.co.uk/bentley/bentayga/352628/new-2020-bentley-bentayga-unites-line-radical-facelift-pictures",
                  "tags": [
                    "luxury",
                    "handcrafted",
                    "british"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-25.jpg",
                  "label": "Rolls-Royce Cullinan",
                  "source": "",
                  "tags": [
                    "luxury",
                    "ultra-luxury",
                    "flagship"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-01.jpg",
                  "label": "F-150 King Ranch",
                  "source": "",
                  "tags": [
                    "luxury",
                    "full-size",
                    "ford"
                  ],
                  "clip": "ride-trucks-01-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-02.jpg",
                  "label": "Ram 1500 Tungsten",
                  "source": "https://www.motoringnz.com/news/2024/10/25/ram-going-to-six-pot-turbo-bam",
                  "tags": [
                    "luxury",
                    "full-size",
                    "ram"
                  ],
                  "clip": "ride-trucks-02-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-03.jpg",
                  "label": "Sierra 1500 Denali Ultimate",
                  "source": "",
                  "tags": [
                    "luxury",
                    "full-size",
                    "gmc"
                  ],
                  "clip": "ride-trucks-03-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-04.jpg",
                  "label": "Silverado 1500 High Country",
                  "source": "https://www.motorbiscuit.com/gm-chevrolet-same-manufacturer/",
                  "tags": [
                    "luxury",
                    "full-size",
                    "chevrolet"
                  ],
                  "clip": "ride-trucks-04-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-05.jpg",
                  "label": "Tundra Capstone",
                  "source": "https://www.motorbiscuit.com/2023-toyota-tundra-review-comfortable-and-capable-yet-lacking/",
                  "tags": [
                    "luxury",
                    "full-size",
                    "toyota"
                  ],
                  "clip": "ride-trucks-05-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-06.jpg",
                  "label": "Tacoma TRD Pro",
                  "source": "",
                  "tags": [
                    "off-road",
                    "midsize",
                    "toyota"
                  ],
                  "clip": "ride-trucks-06-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-07.jpg",
                  "label": "Ranger Raptor",
                  "source": "",
                  "tags": [
                    "off-road",
                    "midsize",
                    "ford"
                  ],
                  "clip": "ride-trucks-07-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-08.jpg",
                  "label": "Colorado ZR2",
                  "source": "",
                  "tags": [
                    "off-road",
                    "midsize",
                    "chevrolet"
                  ],
                  "clip": "ride-trucks-08-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-09.jpg",
                  "label": "Canyon AT4X",
                  "source": "",
                  "tags": [
                    "off-road",
                    "midsize",
                    "gmc"
                  ],
                  "clip": "ride-trucks-09-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-10.jpg",
                  "label": "Maverick Lariat / Tremor",
                  "source": "",
                  "tags": [
                    "compact",
                    "attainable",
                    "ford"
                  ],
                  "clip": "ride-trucks-10-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-11.jpg",
                  "label": "Santa Cruz",
                  "source": "https://autonxt.net/2022-hyundai-santa-cruz-first-drive-review/",
                  "tags": [
                    "compact",
                    "unibody",
                    "hyundai"
                  ],
                  "clip": "ride-trucks-11-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-12.jpg",
                  "label": "Ridgeline Black Edition",
                  "source": "https://www.findit.lk/item/honda-ridgeline",
                  "tags": [
                    "unibody",
                    "comfortable",
                    "honda"
                  ],
                  "clip": "ride-trucks-12-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-13.jpg",
                  "label": "Frontier PRO-4X",
                  "source": "",
                  "tags": [
                    "off-road",
                    "midsize",
                    "nissan"
                  ],
                  "clip": "ride-trucks-13-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-14.jpg",
                  "label": "Gladiator Mojave / Rubicon",
                  "source": "",
                  "tags": [
                    "off-road",
                    "jeep",
                    "convertible-top"
                  ],
                  "clip": "ride-trucks-14-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-15.jpg",
                  "label": "Super Duty King Ranch",
                  "source": "https://gomotors.net/Ford/Ford-F_250-King-Ranch-Super-Duty-4x4/photos.html",
                  "tags": [
                    "heavy-duty",
                    "towing",
                    "ford"
                  ],
                  "clip": "ride-trucks-15-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-16.jpg",
                  "label": "Ram 2500 Power Wagon",
                  "source": "",
                  "tags": [
                    "off-road",
                    "heavy-duty",
                    "ram"
                  ],
                  "clip": "ride-trucks-16-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-17.jpg",
                  "label": "Sierra 2500HD Denali Ultimate",
                  "source": "https://www.autoinfluence.com/gmc-sierra-2500-hd-keeps-getting-better/",
                  "tags": [
                    "heavy-duty",
                    "luxury",
                    "gmc"
                  ],
                  "clip": "ride-trucks-17-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-18.jpg",
                  "label": "Silverado 2500HD ZR2",
                  "source": "https://www.motortrend.com/reviews/2024-chevy-2500-hd-zr2-bison-first-off-road-drive/photos",
                  "tags": [
                    "off-road",
                    "heavy-duty",
                    "chevrolet"
                  ],
                  "clip": "ride-trucks-18-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-19.jpg",
                  "label": "F-150 Raptor R",
                  "source": "",
                  "tags": [
                    "off-road",
                    "performance",
                    "ford"
                  ],
                  "clip": "ride-trucks-19-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-20.jpg",
                  "label": "Ram 1500 RHO",
                  "source": "https://www.autoweb.com.ar/2024/04/25/ram-presenta-la-1500-rho-heredera-de-la-trx/",
                  "tags": [
                    "off-road",
                    "performance",
                    "ram"
                  ],
                  "clip": "ride-trucks-20-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-21.jpg",
                  "label": "Rivian R1T",
                  "source": "",
                  "tags": [
                    "electric",
                    "off-road",
                    "rivian"
                  ],
                  "clip": "ride-trucks-21-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-22.jpg",
                  "label": "F-150 Lightning Platinum",
                  "source": "",
                  "tags": [
                    "electric",
                    "full-size",
                    "ford"
                  ],
                  "clip": "ride-trucks-22-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-23.jpg",
                  "label": "Sierra EV Denali",
                  "source": "",
                  "tags": [
                    "electric",
                    "luxury",
                    "gmc"
                  ],
                  "clip": "ride-trucks-23-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-24.jpg",
                  "label": "Silverado EV RST",
                  "source": "",
                  "tags": [
                    "electric",
                    "full-size",
                    "chevrolet"
                  ],
                  "clip": "ride-trucks-24-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-25.jpg",
                  "label": "Cybertruck Cyberbeast",
                  "source": "",
                  "tags": [
                    "electric",
                    "tesla",
                    "performance"
                  ],
                  "clip": "ride-trucks-25-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-01.jpg",
                  "label": "1965 Ford Mustang Fastback",
                  "source": "https://www.sportscarmarket.com/profile/1965-ford-mustang-fastback",
                  "tags": [
                    "pony car",
                    "american icon"
                  ],
                  "clip": "ride-classics-01-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-02.jpg",
                  "label": "1965 Corvette Sting Ray",
                  "source": "https://rmsothebys.com/auctions/dd13/lots/r113-1965-chevrolet-corvette-sting-ray-fuelinjected-coupe/",
                  "tags": [
                    "corvette",
                    "c2"
                  ],
                  "clip": "ride-classics-02-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-03.jpg",
                  "label": "1962 Jaguar E-Type",
                  "source": "https://www.carandclassic.com/car/C2019007",
                  "tags": [
                    "british",
                    "design icon"
                  ],
                  "clip": "ride-classics-03-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-04.jpg",
                  "label": "Porsche 911 (Air-Cooled)",
                  "source": "https://www.fcpeuro.com/blog/air-cooled-porsche-911-generations-explained",
                  "tags": [
                    "porsche",
                    "air-cooled"
                  ],
                  "clip": "ride-classics-04-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-05.jpg",
                  "label": "1957 Chevrolet Bel Air",
                  "source": "https://aclmotors.com/1957chevroletbelair-4569091",
                  "tags": [
                    "tri-five",
                    "fifties"
                  ],
                  "clip": "ride-classics-05-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-06.jpg",
                  "label": "1971 Datsun 240Z",
                  "source": "https://oldcarsdata.com/datsun/z/1971",
                  "tags": [
                    "jdm",
                    "attainable"
                  ],
                  "clip": "ride-classics-06-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-07.jpg",
                  "label": "1955 Mercedes 300SL Gullwing",
                  "source": "https://www.hotcars.com/classic-coupes-wed-remortgage-the-house-for/",
                  "tags": [
                    "gullwing",
                    "supercar"
                  ],
                  "clip": "ride-classics-07-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-08.jpg",
                  "label": "1964 Aston Martin DB5",
                  "source": "https://www.historics.co.uk/auction/lot/160-1964-aston-martin-db5/?lot=4146&sd=1",
                  "tags": [
                    "bond",
                    "british"
                  ],
                  "clip": "ride-classics-08-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-09.jpg",
                  "label": "1970 Ford Bronco",
                  "source": "https://www.hagerty.com/valuation-tools/past-sales/1970-ford-bronco/U15GLG80683/e87d15e0-5317-4f51-a386-65f6184cada1",
                  "tags": [
                    "4x4",
                    "adventure"
                  ],
                  "clip": "ride-classics-09-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-10.jpg",
                  "label": "Toyota Land Cruiser FJ40",
                  "source": "",
                  "tags": [
                    "4x4",
                    "toyota"
                  ],
                  "clip": "ride-classics-10-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-11.jpg",
                  "label": "1970 Chevrolet C10",
                  "source": "https://www.hagerty.com/valuation-tools/past-sales/1970-chevrolet-c10/CE140B160583/94c5f758-982f-4eff-8991-79e233fe7f2b",
                  "tags": [
                    "pickup",
                    "classic truck"
                  ],
                  "clip": "ride-classics-11-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-12.jpg",
                  "label": "1971 Lamborghini Miura",
                  "source": "https://www.supercars.net/blog/1971%e2%86%921973-lamborghini-miura-p400-sv/",
                  "tags": [
                    "supercar",
                    "italian"
                  ],
                  "clip": "ride-classics-12-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-13.jpg",
                  "label": "1962 Ferrari 250 GTO",
                  "source": "https://theferrari.netlify.app/ferrari-250-gto-new",
                  "tags": [
                    "ferrari",
                    "stretch"
                  ],
                  "clip": "ride-classics-13-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-14.jpg",
                  "label": "1989 Ferrari F40",
                  "source": "https://www.tomhartleyjnr.com/de/car/previously-sold/1989/ferrari/f40/ferrari-f40-17/",
                  "tags": [
                    "ferrari",
                    "supercar"
                  ],
                  "clip": "ride-classics-14-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-15.jpg",
                  "label": "Lamborghini Countach",
                  "source": "https://hdwallsbox.com/lamborghini-countach-quattrovalvole-auto-wallpaper-69851/",
                  "tags": [
                    "poster car",
                    "wedge"
                  ],
                  "clip": "ride-classics-15-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-16.jpg",
                  "label": "1997 Toyota Supra Turbo",
                  "source": "https://collectingcars.com/it/for-sale/1997-toyota-supra-mk4-rz-s-twin-turbo-2",
                  "tags": [
                    "jdm",
                    "turbo"
                  ],
                  "clip": "ride-classics-16-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-17.jpg",
                  "label": "Nissan Skyline GT-R R34",
                  "source": "https://www.garashe.com/nl/m/nissan/skyline-gt-r",
                  "tags": [
                    "jdm",
                    "gt-r"
                  ],
                  "clip": "ride-classics-17-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-18.jpg",
                  "label": "1995 Acura NSX",
                  "source": "https://www.mecum.com/lots/1161480/1995-acura-nsx-t/",
                  "tags": [
                    "supercar",
                    "senna"
                  ],
                  "clip": "ride-classics-18-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-19.jpg",
                  "label": "1989 BMW M3 (E30)",
                  "source": "https://www.enthusiastauto.com/inventory/1989-johnny-cecotto-e30-m3",
                  "tags": [
                    "touring car",
                    "attainable"
                  ],
                  "clip": "ride-classics-19-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-20.jpg",
                  "label": "1970 Alfa Romeo GTV",
                  "source": "https://www.carandclassic.com/car/C1656752",
                  "tags": [
                    "italian",
                    "coupe"
                  ],
                  "clip": "ride-classics-20-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-25.jpg",
                  "label": "Volkswagen Type 2 Bus",
                  "source": "https://canoo.ca/",
                  "tags": [
                    "camper",
                    "icon"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-22.jpg",
                  "label": "1959 Cadillac Eldorado Biarritz",
                  "source": "http://rmsothebys.com/auctions/hf26/lots/r0078-1959-cadillac-eldorado-biarritz/",
                  "tags": [
                    "fins",
                    "convertible"
                  ],
                  "clip": "ride-classics-22-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-23.jpg",
                  "label": "1965 Shelby Cobra 427",
                  "source": "https://rmsothebys.com/auctions/ca17/lots/r0139-1965-shelby-427-sc-cobra/",
                  "tags": [
                    "roadster",
                    "shelby"
                  ],
                  "clip": "ride-classics-23-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-24.jpg",
                  "label": "DeLorean DMC-12",
                  "source": "https://zephr.autocar.co.uk/car-news/used-cars-used-car-buying-guides/used-car-buying-guide-delorean-dmc-12",
                  "tags": [
                    "gullwing",
                    "stainless"
                  ],
                  "clip": "ride-classics-24-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-25.jpg",
                  "label": "1968 Mercedes 280SL Pagoda",
                  "source": "https://rmsothebys.com/auctions/am16/lots/r118-1968-mercedesbenz-280-sl-pagoda/",
                  "tags": [
                    "roadster",
                    "elegant"
                  ],
                  "clip": "ride-classics-25-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-01.jpg",
                  "label": "Porsche 911 Cabriolet",
                  "source": "https://joegucci.f1rstmotors.com/specs/Porsche/PORSCHE-911-Carrera-4-Cabriolet/PORSCHE-911-Carrera-4-Cabriolet-2012/2012/porsche-911-carrera-4-cabriolet",
                  "tags": [
                    "porsche",
                    "911",
                    "benchmark"
                  ],
                  "clip": "ride-convertibles-01-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-02.jpg",
                  "label": "Porsche 718 Boxster Spyder RS",
                  "source": "https://amp.guideautoweb.com/articles/71493/porsche-718-boxster-spyder-rs-le-meilleur-pour-la-fin/",
                  "tags": [
                    "porsche",
                    "boxster",
                    "mid-engine"
                  ],
                  "clip": "ride-convertibles-02-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-04.jpg",
                  "label": "Corvette Convertible",
                  "source": "https://motorweek.org/this_just_in/2020-chevrolet-corvette-looks-even-cooler-as-a-convertible/",
                  "tags": [
                    "chevrolet",
                    "corvette",
                    "american"
                  ],
                  "clip": "ride-convertibles-04-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-05.jpg",
                  "label": "Mercedes-AMG SL 63",
                  "source": "",
                  "tags": [
                    "mercedes",
                    "amg",
                    "roadster"
                  ],
                  "clip": "ride-convertibles-05-4s.mp4"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-06.jpg",
                  "label": "BMW Z4 M40i",
                  "source": "https://www.guideautoweb.com/en/galleries/49453/five-things-to-know-about-the-2019-bmw-z4/?im=2",
                  "tags": [
                    "bmw",
                    "z4",
                    "roadster"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-07.jpg",
                  "label": "BMW M4 Competition Convertible",
                  "source": "https://www.autoblog.com.uy/2021/05/y-con-esa-parrilla-que-ustedes-odian.html?m=1",
                  "tags": [
                    "bmw",
                    "m4",
                    "convertible"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-08.jpg",
                  "label": "BMW M8 Convertible",
                  "source": "https://www.autoexpress.co.uk/bmw/8-series/107041/new-2019-bmw-m8-competition-storms-in-with-616bhp-pictures",
                  "tags": [
                    "bmw",
                    "m8",
                    "grand tourer"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-09.jpg",
                  "label": "Lexus LC 500 Convertible",
                  "source": "https://qesot.com/cars/de/product/41595/",
                  "tags": [
                    "lexus",
                    "lc 500",
                    "convertible"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-10.jpg",
                  "label": "Ford Mustang GT Convertible",
                  "source": "https://hdqwalls.com/wallpaper/2560x1700/ford-mustang-gt-convertible-2019-4k",
                  "tags": [
                    "ford",
                    "mustang",
                    "american"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-11.jpg",
                  "label": "Ferrari Roma Spider",
                  "source": "https://www.dooddot.com/ferrari-roma-spider-2023/",
                  "tags": [
                    "ferrari",
                    "roma",
                    "spider"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-12.jpg",
                  "label": "Ferrari 296 GTS",
                  "source": "https://www.hdcarwallpapers.com/ferrari_296_gts_assetto_fiorano_2022_4k_3-wallpapers",
                  "tags": [
                    "ferrari",
                    "296",
                    "hybrid"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-13.jpg",
                  "label": "Lamborghini Huracán EVO Spyder",
                  "source": "",
                  "tags": [
                    "lamborghini",
                    "huracan",
                    "v10"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-14.jpg",
                  "label": "McLaren 750S Spider",
                  "source": "https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/mclaren/super-series/2generation/328667/",
                  "tags": [
                    "mclaren",
                    "750s",
                    "spider"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-15.jpg",
                  "label": "Aston Martin Vantage Roadster",
                  "source": "",
                  "tags": [
                    "aston martin",
                    "vantage",
                    "british"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-16.jpg",
                  "label": "Aston Martin DB12 Volante",
                  "source": "https://www.carsales.com.au/editorial/details/2024-aston-martin-db12-volante-debuts-early-142027/",
                  "tags": [
                    "aston martin",
                    "db12",
                    "volante"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-17.jpg",
                  "label": "Bentley Continental GTC",
                  "source": "https://www.motortrend.com/news/bentley-continental-gt-and-flying-spur-facelifts-heading-for-geneva/photos",
                  "tags": [
                    "bentley",
                    "continental",
                    "luxury"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-18.jpg",
                  "label": "Rolls-Royce Dawn",
                  "source": "https://www.topspeed.com/cars/rolls-royce/2016-rolls-royce-dawn-by-spofec/",
                  "tags": [
                    "rolls-royce",
                    "dawn",
                    "luxury"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-19.jpg",
                  "label": "Mercedes-AMG CLE 53 Cabriolet",
                  "source": "https://www.moniteurautomobile.be/essais-auto/premier-essai/mercedes-amg-cle-53-4matic-cabriolet-2025.html?utm_source=site-MA-3_1&utm_medium=testdrive_competitors&utm_content=competitor",
                  "tags": [
                    "mercedes",
                    "amg",
                    "cabriolet"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-01.jpg",
                  "label": "Jeep Wrangler Rubicon",
                  "source": "https://hdqwalls.com/download/1280x800/jeep-wrangler-offroading",
                  "tags": [
                    "jeep",
                    "wrangler",
                    "off-road"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-21.jpg",
                  "label": "MINI Cooper S Convertible",
                  "source": "https://www.topspeed.com/cars/mini/2016-mini-cooper-convertible-ar161100.html",
                  "tags": [
                    "mini",
                    "cooper",
                    "convertible"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-22.jpg",
                  "label": "Maserati GranCabrio",
                  "source": "",
                  "tags": [
                    "maserati",
                    "grancabrio",
                    "italian"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-23.jpg",
                  "label": "Honda S2000",
                  "source": "https://pictngamukjpodib.blogspot.com/2022/03/99-nissan-s-2000-719250-nissan-s2000.html",
                  "tags": [
                    "honda",
                    "s2000",
                    "roadster"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-24.jpg",
                  "label": "Fiat 124 Spider Abarth",
                  "source": "https://www.test.guideautoweb.com/en/makes/fiat/124-spider/2019/gallery/",
                  "tags": [
                    "fiat",
                    "abarth",
                    "spider"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-25.jpg",
                  "label": "Chevrolet Camaro Convertible",
                  "source": "https://allbizplan.ru/edet-ili-edet-po-doroge/",
                  "tags": [
                    "chevrolet",
                    "camaro",
                    "american"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-01.jpg",
                  "label": "Panigale V4 S",
                  "source": "https://www.topspeed.com/motorcycles/motorcycle-reviews/ducati/2021-ducati-panigale-v4s-ar191748.html",
                  "tags": [
                    "ducati",
                    "superbike",
                    "italian"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-02.jpg",
                  "label": "S 1000 RR",
                  "source": "https://wallpapercave.com/w/wp15532571",
                  "tags": [
                    "bmw",
                    "superbike",
                    "sport"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-03.jpg",
                  "label": "R 1300 GS Adventure",
                  "source": "https://www.cyclenews.com/2024/11/article/2025-bmw-r-1300-gs-adventure-review/",
                  "tags": [
                    "bmw",
                    "adventure",
                    "touring"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-04.jpg",
                  "label": "Street Glide",
                  "source": "https://wallpaperaccess.com/street-glide",
                  "tags": [
                    "harley-davidson",
                    "bagger",
                    "cruiser"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-05.jpg",
                  "label": "CVO Road Glide ST",
                  "source": "https://www.ergo-hdis.de/preisbeispiel/cvo-road-glide-st",
                  "tags": [
                    "harley-davidson",
                    "bagger",
                    "cvo"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-06.jpg",
                  "label": "101 Scout",
                  "source": "https://www.indianmotorcycle.co.uk/101-scout",
                  "tags": [
                    "indian",
                    "cruiser",
                    "american"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-07.jpg",
                  "label": "Chief Dark Horse",
                  "source": "https://telegra.ph/Indian-chief-dark-08-24",
                  "tags": [
                    "indian",
                    "cruiser",
                    "v-twin"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-08.jpg",
                  "label": "Bonneville T120",
                  "source": "https://www.cycleworld.com/2016/03/14/2016-triumph-bonneville-t120-black-standard-motorcycle-review-first-ride/",
                  "tags": [
                    "triumph",
                    "retro",
                    "classic"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-09.jpg",
                  "label": "Speed Triple 1200 RS",
                  "source": "https://www.motorcycledaily.com/2021/01/triumph-looks-for-super-naked-crown-with-new-speed-triple-1200-rs/",
                  "tags": [
                    "triumph",
                    "naked",
                    "sport"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-10.jpg",
                  "label": "YZF-R1",
                  "source": "https://autocart.biz/yamaha-yzf-r1/",
                  "tags": [
                    "yamaha",
                    "superbike",
                    "sport"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-11.jpg",
                  "label": "MT-09 SP",
                  "source": "https://yamahamotorsports.com/models/23_mt-09-sp/features",
                  "tags": [
                    "yamaha",
                    "naked",
                    "value"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-12.jpg",
                  "label": "Ninja H2",
                  "source": "https://www.autocarpro.in/news-national/india-kawasaki-launch-hot-ninja-h2-sportsbike-april-8007?amp=1",
                  "tags": [
                    "kawasaki",
                    "supercharged",
                    "superbike"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-13.jpg",
                  "label": "Z900RS",
                  "source": "https://seastarsuperbikes.co.uk/kawasaki/models/modern-classic/z900rs-2022/",
                  "tags": [
                    "kawasaki",
                    "retro",
                    "naked"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-14.jpg",
                  "label": "Gold Wing Tour",
                  "source": "https://www.powersports.com/Vehicle/2025-Honda-Gold+Wing+Automatic+DCT-642f5db6-7304-46a4-ba08-d658d0030d99",
                  "tags": [
                    "honda",
                    "touring",
                    "luxury"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-15.jpg",
                  "label": "CBR1000RR-R Fireblade SP",
                  "source": "https://doanhnhanplus.vn/honda-cbr1000rr-r-fireblade-2020-ra-mat-gia-tu-949-trieu-dong-520783.html",
                  "tags": [
                    "honda",
                    "superbike",
                    "sport"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-16.jpg",
                  "label": "Rebel 1100",
                  "source": "https://www.hondaws.com/majorunit/2026_HONDA_Rebel_1100T_DCT/263564",
                  "tags": [
                    "honda",
                    "cruiser",
                    "attainable"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-17.jpg",
                  "label": "Hayabusa",
                  "source": "https://www.globalsuzuki.com/motorcycle/smgs/products/specialsite/2022hayabusa/",
                  "tags": [
                    "suzuki",
                    "speed",
                    "sport"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-18.jpg",
                  "label": "GSX-8R",
                  "source": "https://www.venci.bg/suzuki/motorcycles/gsx8r/",
                  "tags": [
                    "suzuki",
                    "sportbike",
                    "middleweight"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-19.jpg",
                  "label": "RSV4 Factory",
                  "source": "https://sanatoriikavkaza.ru/top/apriliya",
                  "tags": [
                    "aprilia",
                    "superbike",
                    "italian"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-20.jpg",
                  "label": "Monster",
                  "source": "https://moto.zombdrive.com/ducati/2014-ducati-monster-796.html",
                  "tags": [
                    "ducati",
                    "naked",
                    "icon"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-21.jpg",
                  "label": "Multistrada V4 Pikes Peak",
                  "source": "https://www.motormillionaire.com/content/53242/%e0%b8%94%e0%b8%b9%e0%b8%84%e0%b8%b2%e0%b8%95%e0%b8%b4-%e0%b9%80%e0%b8%9b%e0%b8%b4%e0%b8%94%e0%b8%95%e0%b8%b1%e0%b8%a7%e0%b8%9a%e0%b8%b4%e0%b9%8a%e0%b8%81%e0%b9%84%e0%b8%9a%e0%b8%84%e0%b9%8c%e0%b8%a3%e0%b8%b8%e0%b9%88%e0%b8%99%e0%b9%83%e0%b8%ab%e0%b8%a1%e0%b9%88%e0%b8%a5%e0%b9%88%e0%b8%b2%e0%b8%aa%e0%b8%b8%e0%b8%94%e0%b8%9e%e0%b8%a3%e0%b9%89%e0%b8%ad%e0%b8%a1%e0%b8%81%e0%b8%b1%e0%b8%99%e0%b8%96%e0%b8%b6%e0%b8%87-10-%e0%b8%a3%e0%b8%b8%e0%b9%88%e0%b8%99-%e0%b9%80%e0%b8%aa%e0%b8%a3%e0%b8%b4%e0%b8%a1%e0%b9%81%e0%b8%81%e0%b8%a3%e0%b9%88%e0%b8%87%e0%b8%9a%e0%b8%a3%e0%b8%b4%e0%b8%81%e0%b8%b2%e0%b8%a3%e0%b8%ab%e0%b8%a5%e0%b8%b1%e0%b8%87%e0%b8%81%e0%b8%b2%e0%b8%a3%e0%b8%82%e0%b8%b2%e0%b8%a2-%e0%b9%80%e0%b8%9b%e0%b8%b4%e0%b8%94%e0%b8%a3%e0%b8%b1%e0%b8%9a%e0%b8%94%e0%b8%b5%e0%b8%a5%e0%b9%80%e0%b8%a5%e0%b8%ad%e0%b8%a3%e0%b9%8c%e0%b9%83%e0%b8%ab%e0%b8%a1%e0%b9%88%e0%b8%97%e0%b8%b1%e0%b9%88%e0%b8%a7%e0%b8%9b%e0%b8%a3%e0%b8%b0%e0%b9%80%e0%b8%97%e0%b8%a8-",
                  "tags": [
                    "ducati",
                    "adventure",
                    "touring"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-22.jpg",
                  "label": "1390 Super Adventure R",
                  "source": "https://www.cyclenews.com/2026/01/article/2026-ktm-1390-super-adventure-r-specs-and-price/",
                  "tags": [
                    "ktm",
                    "adventure",
                    "off-road"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-23.jpg",
                  "label": "R 12 G/S",
                  "source": "https://www.motorcycledaily.com/2025/03/bmw-introduces-r-12-g-s-beautiful-and-capable-retro-enduro/",
                  "tags": [
                    "bmw",
                    "retro",
                    "adventure"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-24.jpg",
                  "label": "Continental GT 650",
                  "source": "https://www.webbikeworld.com/2023-royal-enfield-continental-gt-650/",
                  "tags": [
                    "royal enfield",
                    "cafe racer",
                    "attainable"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-25.jpg",
                  "label": "S2 Del Mar",
                  "source": "https://pandulaju.com.my/motosikal-ev-livewire-s2-del-mar-2023-lancar-dengan-jarak-tunggang-165km-harga-rm70-4k/",
                  "tags": [
                    "livewire",
                    "electric",
                    "tracker"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-01.jpg",
                  "label": "Grand Highlander Hybrid",
                  "source": "",
                  "tags": [
                    "toyota",
                    "three-row",
                    "hybrid"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-02.jpg",
                  "label": "Palisade",
                  "source": "",
                  "tags": [
                    "hyundai",
                    "three-row",
                    "suv"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-03.jpg",
                  "label": "Telluride",
                  "source": "",
                  "tags": [
                    "kia",
                    "three-row",
                    "suv"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-04.jpg",
                  "label": "Sienna Platinum",
                  "source": "",
                  "tags": [
                    "toyota",
                    "minivan",
                    "hybrid"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-05.jpg",
                  "label": "Odyssey Elite",
                  "source": "",
                  "tags": [
                    "honda",
                    "minivan",
                    "family"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-06.jpg",
                  "label": "Carnival Hybrid",
                  "source": "",
                  "tags": [
                    "kia",
                    "minivan",
                    "hybrid"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-07.jpg",
                  "label": "Pacifica Pinnacle",
                  "source": "",
                  "tags": [
                    "chrysler",
                    "minivan",
                    "luxury"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-08.jpg",
                  "label": "Tahoe High Country",
                  "source": "",
                  "tags": [
                    "chevrolet",
                    "full-size",
                    "suv"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-09.jpg",
                  "label": "Suburban",
                  "source": "",
                  "tags": [
                    "chevrolet",
                    "full-size",
                    "suv"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-10.jpg",
                  "label": "Yukon Denali",
                  "source": "",
                  "tags": [
                    "gmc",
                    "full-size",
                    "luxury"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-11.jpg",
                  "label": "Expedition Platinum",
                  "source": "",
                  "tags": [
                    "ford",
                    "full-size",
                    "towing"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-12.jpg",
                  "label": "Sequoia Capstone",
                  "source": "",
                  "tags": [
                    "toyota",
                    "full-size",
                    "hybrid"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-13.jpg",
                  "label": "Pilot TrailSport",
                  "source": "",
                  "tags": [
                    "honda",
                    "three-row",
                    "adventure"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-14.jpg",
                  "label": "CX-90",
                  "source": "",
                  "tags": [
                    "mazda",
                    "three-row",
                    "suv"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-15.jpg",
                  "label": "Ascent",
                  "source": "https://www.valleysubaru.com/blog/new-2021-subaru-ascent-boulder-co-overview",
                  "tags": [
                    "subaru",
                    "three-row",
                    "adventure"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-16.jpg",
                  "label": "Atlas",
                  "source": "",
                  "tags": [
                    "volkswagen",
                    "three-row",
                    "suv"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-17.jpg",
                  "label": "Traverse RS",
                  "source": "",
                  "tags": [
                    "chevrolet",
                    "three-row",
                    "suv"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-18.jpg",
                  "label": "Grand Cherokee L",
                  "source": "",
                  "tags": [
                    "jeep",
                    "three-row",
                    "suv"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-19.jpg",
                  "label": "Grand Wagoneer",
                  "source": "",
                  "tags": [
                    "jeep",
                    "full-size",
                    "luxury"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-20.jpg",
                  "label": "RAV4 Hybrid",
                  "source": "",
                  "tags": [
                    "toyota",
                    "crossover",
                    "hybrid"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-21.jpg",
                  "label": "CR-V Hybrid",
                  "source": "",
                  "tags": [
                    "honda",
                    "crossover",
                    "hybrid"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-22.jpg",
                  "label": "Outback",
                  "source": "",
                  "tags": [
                    "subaru",
                    "wagon",
                    "adventure"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-24.jpg",
                  "label": "TX 500h",
                  "source": "",
                  "tags": [
                    "lexus",
                    "three-row",
                    "luxury"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-25.jpg",
                  "label": "ID. Buzz",
                  "source": "",
                  "tags": [
                    "volkswagen",
                    "electric",
                    "van"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-02.jpg",
                  "label": "Ford Bronco Raptor",
                  "source": "",
                  "tags": [
                    "ford",
                    "desert",
                    "raptor"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-04.jpg",
                  "label": "Toyota Land Cruiser",
                  "source": "https://motorsportmayhem.com/icon-2024-toyota-land-cruiser-250-series-lexus-gx550-0-3in-lift-rear-v-s-2-0-series-shock-absorber-56520/",
                  "tags": [
                    "toyota",
                    "legend",
                    "overland"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-05.jpg",
                  "label": "Toyota 4Runner TRD Pro",
                  "source": "",
                  "tags": [
                    "toyota",
                    "adventure",
                    "trd pro"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-07.jpg",
                  "label": "INEOS Grenadier",
                  "source": "https://www.autoexpress.co.uk/ineos/grenadier/355268/ineos-grenadier-prototype-2022-review",
                  "tags": [
                    "ineos",
                    "old-school",
                    "rugged"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-05.jpg",
                  "label": "Rivian R1S",
                  "source": "https://www.engadget.com/rivian-r1s-suv-ev-review-video-160029394.html?src=rss",
                  "tags": [
                    "rivian",
                    "electric",
                    "seven-seat"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-19.jpg",
                  "label": "Subaru Outback Wilderness",
                  "source": "https://rpmweb.ca/actualites-et-chroniques/chroniques/question-du-jour/les-declinaisons-wilderness-de-subaru-sont-elles-plus-gourmandes-en-carburant",
                  "tags": [
                    "subaru",
                    "wagon",
                    "attainable"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-20.jpg",
                  "label": "Subaru Crosstrek Wilderness",
                  "source": "https://www.dsf.my/2023/04/new-subaru-crosstrek-wilderness-for-us-market/",
                  "tags": [
                    "subaru",
                    "compact",
                    "capable"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-21.jpg",
                  "label": "Honda Passport TrailSport",
                  "source": "https://gearjunkie.com/motors/2025-ford-expedition-tremor-review",
                  "tags": [
                    "honda",
                    "trail",
                    "suv"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-22.jpg",
                  "label": "Nissan Armada PRO-4X",
                  "source": "https://www.autoblog.com/features/the-most-reliable-full-size-suvs-are-still-shockingly-unreliable",
                  "tags": [
                    "nissan",
                    "full-size",
                    "sleeper"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-23.jpg",
                  "label": "GMC Hummer EV",
                  "source": "",
                  "tags": [
                    "gmc",
                    "electric",
                    "hummer"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-24.jpg",
                  "label": "Porsche 911 Dakar",
                  "source": "https://www.autoblog.nl/nieuws/offroad-porsche-911-heet-dakar-3414894",
                  "tags": [
                    "porsche",
                    "rally",
                    "dakar"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-25.jpg",
                  "label": "Mercedes-Benz Unimog",
                  "source": "https://multevo.co.uk/products/unimog-extreme-off-roader/",
                  "tags": [
                    "mercedes",
                    "expedition",
                    "stretch"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-01.jpg",
                  "label": "1969 Dodge Charger R/T",
                  "source": "https://zabnalog.ru/charger-69/",
                  "tags": [
                    "dodge",
                    "mopar",
                    "classic"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-02.jpg",
                  "label": "1970 Chevelle SS 454",
                  "source": "https://gmauthority.com/blog/2019/06/perfect-1970-chevelle-ss-454-with-rare-ls6-engine-up-for-grabs/1970-chevrolet-chevelle-ss454-with-ls6-engine-exterior-002/",
                  "tags": [
                    "chevrolet",
                    "big-block",
                    "classic"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-03.jpg",
                  "label": "1969 Camaro SS",
                  "source": "https://www.hotrod.com/features/unrestored-day-two-1969-chevrolet-camaro-ss396-perfectly-preserved-1970s-glory",
                  "tags": [
                    "chevrolet",
                    "camaro",
                    "pony car"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-04.jpg",
                  "label": "1970 Plymouth Hemi 'Cuda",
                  "source": "https://www.hotcars.com/8-cool-classic-cars-you-should-never-buy-2-that-are-worth-every-dollar/",
                  "tags": [
                    "plymouth",
                    "hemi",
                    "mopar"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-05.jpg",
                  "label": "1969 Pontiac GTO",
                  "source": "https://listifyhub.com/list.php?page=499&ipp=10&",
                  "tags": [
                    "pontiac",
                    "gto",
                    "classic"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-06.jpg",
                  "label": "1969 Mustang Boss 429",
                  "source": "https://motor-junkie.com/10-classic-muscle-cars-with-the-highest-torque-figures/76979/",
                  "tags": [
                    "ford",
                    "mustang",
                    "boss"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-07.jpg",
                  "label": "1970 Dodge Challenger R/T",
                  "source": "https://wallpapercave.com/modern-muscle-cars-wallpapers",
                  "tags": [
                    "dodge",
                    "mopar",
                    "restomod"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-08.jpg",
                  "label": "1970 Buick GSX",
                  "source": "https://motor-junkie.com/20-muscle-cars-so-rare-youll-only-see-them-in-museums/72700/",
                  "tags": [
                    "buick",
                    "gsx",
                    "classic"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-09.jpg",
                  "label": "1970 Oldsmobile 442 W-30",
                  "source": "https://www.mecum.com/lots/498423/1970-oldsmobile-442-w-30/w_900",
                  "tags": [
                    "oldsmobile",
                    "442",
                    "classic"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-10.jpg",
                  "label": "1977 Pontiac Trans Am",
                  "source": "https://onlyhdwallpapers.com/gold-pontiac-trans-am-showcase",
                  "tags": [
                    "pontiac",
                    "trans am",
                    "bandit"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-11.jpg",
                  "label": "1969 Plymouth Road Runner",
                  "source": "https://oldcarsdata.com/plymouth/road-runner/1969",
                  "tags": [
                    "plymouth",
                    "mopar",
                    "classic"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-12.jpg",
                  "label": "1967 Shelby GT500",
                  "source": "https://mavink.com/explore/Old-Shelby-GT500",
                  "tags": [
                    "shelby",
                    "ford",
                    "mustang"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-13.jpg",
                  "label": "1987 Buick GNX",
                  "source": "https://www.sportscarmarket.com/profile/1987-buick-gnx-2",
                  "tags": [
                    "buick",
                    "gnx",
                    "turbo"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-14.jpg",
                  "label": "1969 AMC AMX",
                  "source": "https://www.mecum.com/lots/1153017/1969-amc-amx-fastback/",
                  "tags": [
                    "amc",
                    "amx",
                    "underdog"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-15.jpg",
                  "label": "1970 Ford Torino Cobra",
                  "source": "https://www.hotcars.com/author/james-fossdyke/",
                  "tags": [
                    "ford",
                    "torino",
                    "classic"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-17.jpg",
                  "label": "Mustang Shelby GT500 (S550)",
                  "source": "https://www.steeda.com/s550-everything-you-need-to-know",
                  "tags": [
                    "ford",
                    "shelby",
                    "supercharged"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-18.jpg",
                  "label": "Ford Mustang GTD",
                  "source": "https://www.bluerecordstudio.com/2024/05/2025-ford-gt-mustang-review-2025-ford.html",
                  "tags": [
                    "ford",
                    "mustang",
                    "gt3",
                    "stretch"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-19.jpg",
                  "label": "Challenger SRT Demon 170",
                  "source": "https://en.wheelz.me/2023-dodge-challenger-srt-demon-170-4/",
                  "tags": [
                    "dodge",
                    "demon",
                    "drag"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-20.jpg",
                  "label": "Charger SRT Hellcat Widebody",
                  "source": "http://sml.com.kh/shopdetail/2892466637",
                  "tags": [
                    "dodge",
                    "hellcat",
                    "sedan"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-21.jpg",
                  "label": "Dodge Charger Daytona (EV)",
                  "source": "https://moparinsiders.com/meet-the-all-new-all-electric-2024-dodge-charger-daytona/",
                  "tags": [
                    "dodge",
                    "electric",
                    "modern"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-22.jpg",
                  "label": "Camaro ZL1 1LE",
                  "source": "https://www.motortrend.com/reviews/2018-chevrolet-camaro-zl1-1le-first-test-review/photos",
                  "tags": [
                    "chevrolet",
                    "camaro",
                    "track"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-23.jpg",
                  "label": "Cadillac CT5-V Blackwing",
                  "source": "https://en.wheelz.me/cadillac-ct5-v-blackwing-2025/",
                  "tags": [
                    "cadillac",
                    "blackwing",
                    "sedan"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-24.jpg",
                  "label": "Cadillac CT4-V Blackwing",
                  "source": "https://gmauthority.com/blog/2022/07/2023-cadillac-ct4-v-blackwing-pricing-revealed/",
                  "tags": [
                    "cadillac",
                    "blackwing",
                    "sedan"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-25.jpg",
                  "label": "1969 Dodge Charger Daytona",
                  "source": "https://www.hotrod.com/mecum-auctions/",
                  "tags": [
                    "dodge",
                    "daytona",
                    "aero"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-01.jpg",
                  "label": "Model Y",
                  "source": "https://www.carscoops.com/2023/06/tesla-model-y-steering-wheels-might-fall-off-again-leading-to-yet-another-recall/",
                  "tags": [
                    "tesla",
                    "suv",
                    "best-seller"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-02.jpg",
                  "label": "Model 3 Performance",
                  "source": "https://www.autoreview.nl/nieuws/id/37123/vette-korting-tesla-model-3",
                  "tags": [
                    "tesla",
                    "sedan",
                    "performance"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-03.jpg",
                  "label": "Model S Plaid",
                  "source": "https://news.dupontregistry.com/tesla/tesla-model-s-plaid-revealed-by-elon-musk-0-to-60-in-1-99-seconds/",
                  "tags": [
                    "tesla",
                    "plaid",
                    "speed"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-04.jpg",
                  "label": "Model X Plaid",
                  "source": "https://www.elektrischeauto.nl/database/tesla/tesla-model-x-plaid",
                  "tags": [
                    "tesla",
                    "suv",
                    "falcon-doors"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-06.jpg",
                  "label": "R2",
                  "source": "https://rpmweb.ca/actualites-et-chroniques/actualites/nouvelles/rivian-construit-son-premier-centre-de-service-permanent-a-laval",
                  "tags": [
                    "rivian",
                    "suv",
                    "new"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-07.jpg",
                  "label": "Taycan Turbo GT",
                  "source": "https://robbreport.ph/cars/the-50-greatest-porsches-ever-ranked/",
                  "tags": [
                    "porsche",
                    "performance",
                    "track"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-08.jpg",
                  "label": "Macan Electric",
                  "source": "https://www.autoreview.nl/nieuws/id/34566/elektrische-porsche-macan-is-nu-goedkoper-dan-ooit",
                  "tags": [
                    "porsche",
                    "suv",
                    "luxury"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-09.jpg",
                  "label": "IONIQ 5 N",
                  "source": "https://www.MOTORTREND.com/news/drift-king-keiichi-tsuchiya-takes-hyundai-ioniq-5-n-drifting/photos",
                  "tags": [
                    "hyundai",
                    "hatch",
                    "performance"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-10.jpg",
                  "label": "IONIQ 9",
                  "source": "https://www.terminalen.dk/nye-biler/hyundai/hyundai-ioniq-9",
                  "tags": [
                    "hyundai",
                    "three-row",
                    "family"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-11.jpg",
                  "label": "EV9 GT-Line",
                  "source": "https://www.autoliveris.gr/page/230/?doing_wp_cron=1780205891.7452299594879150390625",
                  "tags": [
                    "kia",
                    "three-row",
                    "family"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-12.jpg",
                  "label": "EV6 GT",
                  "source": "https://www.autoexpress.co.uk/kia/ev6/357725/new-kia-ev6-gt-ride-review-pictures",
                  "tags": [
                    "kia",
                    "performance",
                    "hatch"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-13.jpg",
                  "label": "Lucid Air Sapphire",
                  "source": "https://auto.motosaller.cz/jakou-baterii-pouziva-lucid/",
                  "tags": [
                    "lucid",
                    "luxury",
                    "range"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-14.jpg",
                  "label": "i4 M50",
                  "source": "https://evkx.net/fr/models/bmw/i4/i4_m50/specifications/",
                  "tags": [
                    "bmw",
                    "coupe",
                    "performance"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-15.jpg",
                  "label": "i7",
                  "source": "https://carbuzz.com/cars/bmw/i7/2026/",
                  "tags": [
                    "bmw",
                    "luxury",
                    "limousine"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-16.jpg",
                  "label": "RS e-tron GT",
                  "source": "https://daxstreet.com/cars/407602/10-production-cars-with-the-largest-factory-brake-rotors/",
                  "tags": [
                    "audi",
                    "performance",
                    "grand-tourer"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-17.jpg",
                  "label": "Q6 e-tron",
                  "source": "https://www.poncenter.nl/audi/modellen/q6-e-tron",
                  "tags": [
                    "audi",
                    "suv",
                    "luxury"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-18.jpg",
                  "label": "Lyriq",
                  "source": "https://rpmweb.ca/actualites-et-chroniques/actualites/p90",
                  "tags": [
                    "cadillac",
                    "luxury",
                    "suv"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-19.jpg",
                  "label": "Escalade IQ",
                  "source": "https://www.CADILLAC.com/suvs",
                  "tags": [
                    "cadillac",
                    "luxury",
                    "full-size"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-20.jpg",
                  "label": "Mustang Mach-E GT",
                  "source": "https://www.drivingelectric.com/ford/mustang-mach-e-gt/41273/ford-mustang-mach-e-gt-uk-review-pictures",
                  "tags": [
                    "ford",
                    "mustang",
                    "performance"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-21.jpg",
                  "label": "Equinox EV",
                  "source": "https://es.chevrolet.com/equinox-models?cmp=OLA_DISPLAY_32908754_410966966_617290425_237609392",
                  "tags": [
                    "chevrolet",
                    "suv",
                    "attainable"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-22.jpg",
                  "label": "Polestar 3",
                  "source": "https://www.polestar.com/au/polestar-3/performance/",
                  "tags": [
                    "polestar",
                    "suv",
                    "design"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-25.jpg",
                  "label": "Spectre",
                  "source": "https://www.autoblog.com/cars/rolls-royce/spectre/2025",
                  "tags": [
                    "rolls-royce",
                    "luxury",
                    "coupe"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-01.jpg",
                  "label": "Winnebago Revel",
                  "source": "https://www.outdoorsy.com/rv-rental/san-francisco_ca/2023_winnebago_revel_338749-listing",
                  "tags": [
                    "adventure van",
                    "class b",
                    "4x4"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-02.jpg",
                  "label": "Storyteller Overland MODE",
                  "source": "https://newatlas.com/automotive/storyteller-crew-mode-5-berth-camper-van/",
                  "tags": [
                    "adventure van",
                    "sprinter",
                    "4x4"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-03.jpg",
                  "label": "Airstream Interstate 24X",
                  "source": "https://www.lazydays.com/rvs/knoxville-(airstream)-tn/class-b/new/2023/airstream-interstate-24x-21096038",
                  "tags": [
                    "airstream",
                    "class b",
                    "sprinter"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-04.jpg",
                  "label": "Leisure Travel Vans Unity",
                  "source": "https://www.rvguide.com/specs/leisure-travel-vans/class-c/2024/unity/u24fx.html",
                  "tags": [
                    "class b+",
                    "luxury",
                    "couples"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-05.jpg",
                  "label": "Winnebago Travato",
                  "source": "https://www.rvparkstore.com/rvs/6766096-2022-travato-59k-for-sale-in-roy-wa",
                  "tags": [
                    "camper van",
                    "class b",
                    "attainable"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-06.jpg",
                  "label": "Pleasure-Way Plateau",
                  "source": "https://beachcitiesrv.com/listing/new-2026-pleasure-way-plateau-xltw/",
                  "tags": [
                    "class b",
                    "luxury",
                    "sprinter"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-07.jpg",
                  "label": "Noovo Plus",
                  "source": "https://design-milk.com/images/2024/12/BestoftheBest-Top10-9-Noovo-Plus-High-Roof-Camper-Van.jpg",
                  "tags": [
                    "luxury",
                    "camper van",
                    "hotel"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-08.jpg",
                  "label": "Grand Design Lineage",
                  "source": "https://cw-security-scan.herokuapp.com/rvdetails/new-class-c-rvs/2026-grand-design-lineage-series-m-25tk-front-living-250k-GBAY2575843",
                  "tags": [
                    "class b",
                    "newcomer",
                    "grand design"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-09.jpg",
                  "label": "Winnebago EKKO",
                  "source": "https://www.autocamper.jp/news-column/56540/",
                  "tags": [
                    "class c",
                    "awd",
                    "adventure"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-10.jpg",
                  "label": "Winnebago View / Navion",
                  "source": "https://jonathandetailstuartflorida.com/camper-cleaning-services-fort-pierce/",
                  "tags": [
                    "class c",
                    "sprinter"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-11.jpg",
                  "label": "Tiffin Wayfarer",
                  "source": "https://rv.campingworld.com/rv/2018-tiffin-wayfarer-24fw-2729774p-akron-oh",
                  "tags": [
                    "class c",
                    "tiffin",
                    "sprinter"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-12.jpg",
                  "label": "Jayco Greyhawk",
                  "source": "https://www.consumeraffairs.com/recalls/jayco-recalls-various-motorhomes-with-leveling-issue-092920.html",
                  "tags": [
                    "class c",
                    "family",
                    "jayco"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-13.jpg",
                  "label": "Entegra Accolade XL",
                  "source": "https://rv.campingworld.com/rv/2025-entegra-coach-accolade-xl-37m-2526968-elkhart-in",
                  "tags": [
                    "super c",
                    "family",
                    "heavy duty"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-14.jpg",
                  "label": "Dynamax Isata 5",
                  "source": "https://www.northtrailrv.com/showroom/dynamax/isata5-2021/",
                  "tags": [
                    "super c",
                    "ram",
                    "dynamax"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-15.jpg",
                  "label": "Tiffin Allegro Bus",
                  "source": "https://cw-security-scan.herokuapp.com/rvdetails/used-class-a-diesel-rvs/2011-tiffin-allegro-bus-40qxp-front-living-90k-TPA2639999",
                  "tags": [
                    "class a",
                    "diesel",
                    "tiffin"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-16.jpg",
                  "label": "Newmar Dutch Star",
                  "source": "https://www.northtrailrv.com/showroom/newmar/dutch-star/18857-1/",
                  "tags": [
                    "class a",
                    "diesel",
                    "luxury"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-17.jpg",
                  "label": "Newmar Bay Star",
                  "source": "https://www.davesrvcenter.com/2027-newmar-bay-star-3640-new-class-a-danbury-ct-06810-i5140268",
                  "tags": [
                    "class a",
                    "gas",
                    "newmar"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-18.jpg",
                  "label": "Entegra Cornerstone",
                  "source": "https://www.coachviewer.com/listing/2021-45-entegra-cornerstone-45r-for-sale-in-andover-kansas/",
                  "tags": [
                    "class a",
                    "flagship",
                    "luxury"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-19.jpg",
                  "label": "Prevost Marathon Coach",
                  "source": "https://gossrv.com/coaches/prevost-marathon-1255-rn",
                  "tags": [
                    "prevost",
                    "luxury",
                    "bus conversion"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-20.jpg",
                  "label": "Airstream Classic",
                  "source": "https://www.airstream.com/explore-products/travel-trailers/dual-axle/classic/",
                  "tags": [
                    "airstream",
                    "travel trailer",
                    "icon"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-21.jpg",
                  "label": "Airstream Basecamp 20X",
                  "source": "https://www.artofit.org/ideas/can-we-justify-this",
                  "tags": [
                    "airstream",
                    "adventure",
                    "trailer"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-22.jpg",
                  "label": "Grand Design Solitude",
                  "source": "https://www.rvezy.com/fr/campground/523548c5-b872-4010-82a5-42a03da40747",
                  "tags": [
                    "fifth wheel",
                    "full-time",
                    "grand design"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-23.jpg",
                  "label": "Bruder EXP-6",
                  "source": "https://silodrome.com/wp-content/uploads/2026/01/Bruder-EXP-6-Off-Road-Camper-1-1600x1066.jpg",
                  "tags": [
                    "expedition",
                    "off-grid",
                    "trailer"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-24.jpg",
                  "label": "Oliver Legacy Elite II",
                  "source": "https://perfectorhair.blogspot.com/2021/08/all-in-one-camping-trailer-9-reasons.html",
                  "tags": [
                    "fiberglass",
                    "travel trailer",
                    "oliver"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-01.jpg",
                  "label": "MasterCraft XStar",
                  "source": "https://www.myangelscove.com/photo-gallery",
                  "tags": [
                    "wake boat",
                    "surf",
                    "lake"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-02.jpg",
                  "label": "Nautique G23",
                  "source": "https://onlyinboards.com/inboard-boats/2026-nautique-g23",
                  "tags": [
                    "wake boat",
                    "competition",
                    "lake"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-03.jpg",
                  "label": "Malibu Wakesetter 23 LSV",
                  "source": "https://www.malibuboats.com/boat/lsv-series/wakesetter-23-lsv",
                  "tags": [
                    "wake boat",
                    "surf",
                    "lake"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-04.jpg",
                  "label": "Boston Whaler 280 Dauntless",
                  "source": "https://boatingmag.com/boats/2023-boston-whaler-280-dauntless-boat-test/",
                  "tags": [
                    "center console",
                    "family",
                    "fishing"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-05.jpg",
                  "label": "Grady-White Canyon 336",
                  "source": "https://www.denisonyachtsales.com/yachts-for-sale/33-grady-white-CXII",
                  "tags": [
                    "center console",
                    "offshore",
                    "fishing"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-06.jpg",
                  "label": "Bennington QX Pontoon",
                  "source": "https://www.boats.za.net/bennington/qx",
                  "tags": [
                    "pontoon",
                    "luxury",
                    "lake"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-07.jpg",
                  "label": "Ranger Z521R",
                  "source": "https://www.thayersmarine.com/inventory/2026-ranger-boats-z521r-cup-equipped-21130/",
                  "tags": [
                    "bass boat",
                    "fishing",
                    "tournament"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-08.jpg",
                  "label": "Sea Ray SLX 280",
                  "source": "https://no.yachtworld.com/bater-til-salgs/alle-ny/produsent-sea-ray/land-forente-stater/stat-michigan/by-harrison-township/",
                  "tags": [
                    "bowrider",
                    "day boat",
                    "lake"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-09.jpg",
                  "label": "Sea Ray Sundancer 370",
                  "source": "https://float-finance.com/boats/sea-ray-boats/sea-ray-sundancer-370-outboard/",
                  "tags": [
                    "cruiser",
                    "weekender",
                    "yacht"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-10.jpg",
                  "label": "Beneteau Oceanis 40.1",
                  "source": "https://www.instantsailing.com/it/charter-yacht-details/noleggio-barca-a-vela-oceanis-40-1-2022-marmaris-turchia-53251",
                  "tags": [
                    "sailboat",
                    "cruising",
                    "sailing"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-11.jpg",
                  "label": "Cessna 172 Skyhawk",
                  "source": "https://www.ftnonline.co.uk/2024/04/23/pilot-cost-sharing-uk-caa/cessnaskyhawk/",
                  "tags": [
                    "airplane",
                    "trainer",
                    "general aviation"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-12.jpg",
                  "label": "Cirrus SR22",
                  "source": "https://www.linearair.com/planes/",
                  "tags": [
                    "airplane",
                    "personal",
                    "general aviation"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-13.jpg",
                  "label": "ICON A5",
                  "source": "https://www.guysgab.com/the-icon-a5-amphibious-personal-aircraft-makes-flying-easy-and-fun/",
                  "tags": [
                    "amphibious",
                    "light sport",
                    "lake"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-14.jpg",
                  "label": "Robinson R44",
                  "source": "https://www.hqaviation.co.uk/",
                  "tags": [
                    "helicopter",
                    "personal",
                    "rotorcraft"
                  ],
                  "clip": null
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-15.jpg",
                  "label": "Cirrus Vision Jet SF50",
                  "source": "https://ngstage.aviationweek.com/business-aviation-week/galleries/latest-business-aircraft-make-their-marks",
                  "tags": [
                    "jet",
                    "personal jet",
                    "stretch"
                  ],
                  "clip": null
                }
              ],
              "galleryNote": "270 unique photos in 290 grid slots: 11 curated Top-25 subcategory lists plus Boats & Aviation (Top 15), reconciled 19 Nov 2026 — see dreamboard-ride-top25-lists-RECONCILED-20261119.md. Shared vehicles carry one photo tagged into each subcategory they belong to. The viewer picks a subcategory, then a vehicle.",
              "id": "ride",
              "subcategories": [
                {
                  "gallery": [
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-01.jpg",
                      "label": "Porsche 911",
                      "source": "",
                      "tags": [
                        "porsche",
                        "benchmark",
                        "icon"
                      ],
                      "clip": "ride-sports-01-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-02.jpg",
                      "label": "Corvette Stingray",
                      "source": "https://www.carthrottle.com/about-us/authors/70923?page=53",
                      "tags": [
                        "corvette",
                        "attainable",
                        "hero"
                      ],
                      "clip": "ride-sports-02-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-03.jpg",
                      "label": "Corvette Z06",
                      "source": "",
                      "tags": [
                        "corvette",
                        "track",
                        "v8"
                      ],
                      "clip": "ride-sports-03-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-04.jpg",
                      "label": "Cayman GT4 RS",
                      "source": "https://dailydriver.pl/nowosci/premiery/porsche-718-cayman-gt4-rs-to-niska-masa-wielka-moc-i-pakiet-weissach/",
                      "tags": [
                        "porsche",
                        "track",
                        "precision"
                      ],
                      "clip": "ride-sports-04-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-05.jpg",
                      "label": "BMW M2",
                      "source": "https://Www.motortrend.com/news/2020-bmw-m2-cs-specs-photos-details/photos",
                      "tags": [
                        "bmw",
                        "manual",
                        "compact"
                      ],
                      "clip": "ride-sports-05-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-06.jpg",
                      "label": "BMW M4 Competition",
                      "source": "https://jita.cvmusicstudio.com/specs-bmw-m4-competition.html",
                      "tags": [
                        "bmw",
                        "daily",
                        "pace"
                      ],
                      "clip": "ride-sports-06-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-07.jpg",
                      "label": "AMG GT 63",
                      "source": "https://sizka.ru/mercedes/benz/amg-gt-2024/",
                      "tags": [
                        "mercedes",
                        "amg",
                        "luxury"
                      ],
                      "clip": "ride-sports-07-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-08.jpg",
                      "label": "Aston Martin Vantage",
                      "source": "https://www.autouncle.de/pl/d/225203896-nowy-2025-aston-martin-vantage-663-km",
                      "tags": [
                        "aston martin",
                        "british",
                        "gentleman"
                      ],
                      "clip": "ride-sports-08-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-09.jpg",
                      "label": "Ferrari 296 GTB",
                      "source": "https://prestigeimports.aandemo.com/blog/key-highlights-of-the-ferrari-296-gtb/",
                      "tags": [
                        "ferrari",
                        "hybrid",
                        "v6"
                      ],
                      "clip": "ride-sports-09-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-10.jpg",
                      "label": "Lamborghini Huracán",
                      "source": "https://www.motortrend.com/news/2016-lamborghini-huracan-adds-cylinder-deactivation/",
                      "tags": [
                        "lamborghini",
                        "poster car",
                        "v10"
                      ],
                      "clip": "ride-sports-10-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-11.jpg",
                      "label": "Lamborghini Revuelto",
                      "source": "https://wallpapercave.com/lamborghini-and-ferrari-wallpapers",
                      "tags": [
                        "lamborghini",
                        "v12",
                        "flagship"
                      ],
                      "clip": "ride-sports-11-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-12.jpg",
                      "label": "McLaren 750S",
                      "source": "https://www.hdcarwallpapers.com/mclaren_750s_spider-wallpapers",
                      "tags": [
                        "mclaren",
                        "lightweight",
                        "supercar"
                      ],
                      "clip": "ride-sports-12-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-13.jpg",
                      "label": "Audi R8",
                      "source": "",
                      "tags": [
                        "audi",
                        "v10",
                        "everyday supercar"
                      ],
                      "clip": "ride-sports-13-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-14.jpg",
                      "label": "Nissan GT-R",
                      "source": "https://www.autoblog.com/tag/nissan/page/7",
                      "tags": [
                        "nissan",
                        "godzilla",
                        "awd"
                      ],
                      "clip": "ride-sports-14-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-15.jpg",
                      "label": "Toyota GR Supra",
                      "source": "https://www.hdcarwallpapers.com/toyota_gr_supra_2_0_fuji_speedway_edition_2021_5k_2-wallpapers",
                      "tags": [
                        "toyota",
                        "track",
                        "attainable"
                      ],
                      "clip": "ride-sports-15-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-16.jpg",
                      "label": "Nissan Z NISMO",
                      "source": "https://www.topspeed.sk/novinky/novy-nissan-z-nismo-ma-vyssi-vykon-prepracovany-podvozok-a-dve-zasadne-chyby/23560",
                      "tags": [
                        "nissan",
                        "retro",
                        "nismo"
                      ],
                      "clip": "ride-sports-16-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-17.jpg",
                      "label": "Lotus Emira",
                      "source": "https://www.thelotusforums.com/latest-news/lotus-cars-news/lotus-emira-first-edition-featuring-the-worlds-most-powerful-four-cylinder-engine/",
                      "tags": [
                        "lotus",
                        "analog",
                        "lightweight"
                      ],
                      "clip": "ride-sports-17-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-18.jpg",
                      "label": "Maserati MC20",
                      "source": "https://www.maseratiofpittsburgh.com/2024-maserati-mc20",
                      "tags": [
                        "maserati",
                        "italian",
                        "exotic"
                      ],
                      "clip": "ride-sports-18-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-19.jpg",
                      "label": "Lexus LC 500",
                      "source": "https://www.cargurus.com/research/articles/best-cheap-supercars-under-100000",
                      "tags": [
                        "lexus",
                        "v8",
                        "grand tourer"
                      ],
                      "clip": "ride-sports-19-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-20.jpg",
                      "label": "Dodge Viper",
                      "source": "https://my350z.com/forum/2003-2009-nissan-350z/240188-2007-nissan-350z-info-from-carscoop.html",
                      "tags": [
                        "dodge",
                        "raw",
                        "american"
                      ],
                      "clip": "ride-sports-20-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-03.jpg",
                      "label": "Mazda MX-5 Miata",
                      "source": "https://surasmi.web.app/2018-mazda-mx-5-miata-rf.html",
                      "tags": [
                        "mazda",
                        "roadster",
                        "lightweight"
                      ],
                      "clip": "ride-convertibles-03-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-22.jpg",
                      "label": "Toyota GR86",
                      "source": "https://www.cargurus.com/research/articles/2024-toyota-gr86-pricing-specs-release-date",
                      "tags": [
                        "toyota",
                        "value",
                        "fun"
                      ],
                      "clip": "ride-sports-22-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-23.jpg",
                      "label": "Acura NSX",
                      "source": "",
                      "tags": [
                        "acura",
                        "hybrid",
                        "supercar"
                      ],
                      "clip": "ride-sports-23-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-16.jpg",
                      "label": "Mustang Dark Horse",
                      "source": "https://www.motortrend.com/features/s650-mustang/",
                      "tags": [
                        "ford",
                        "mustang",
                        "manual"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/sports/sports-25.jpg",
                      "label": "Bugatti Tourbillon",
                      "source": "https://topgearmag.in/news/launches/bugatti-unleashes-v16-hybrid-tourbillon-producing-1800-hp",
                      "tags": [
                        "bugatti",
                        "halo",
                        "stretch"
                      ],
                      "clip": "ride-sports-25-4s.mp4"
                    }
                  ],
                  "id": "sports",
                  "title": "Sports Cars"
                },
                {
                  "gallery": [
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-01.jpg",
                      "label": "Range Rover",
                      "source": "https://www.motortrend.com/news/land-rover-reveals-new-2013-range-rover-details-photos-257499/photos",
                      "tags": [
                        "luxury",
                        "flagship",
                        "british"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-02.jpg",
                      "label": "Range Rover Sport",
                      "source": "https://tf20.thefoldline.com/18th-birthday-wishes-grandson/",
                      "tags": [
                        "luxury",
                        "sporty",
                        "british"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-03.jpg",
                      "label": "Cadillac Escalade",
                      "source": "https://www.autogespot.com/cadillac-escalade-v/2024/12/26",
                      "tags": [
                        "luxury",
                        "american",
                        "full-size"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-04.jpg",
                      "label": "Mercedes G-Class",
                      "source": "https://www.motortrend.com/reviews/2016-mercedes-benz-g550-review/photos",
                      "tags": [
                        "luxury",
                        "icon",
                        "off-road"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-05.jpg",
                      "label": "Porsche Cayenne Turbo GT",
                      "source": "https://response.jp/article/img/2023/07/08/373036/1907373.html",
                      "tags": [
                        "luxury",
                        "performance",
                        "porsche"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-06.jpg",
                      "label": "BMW X7 M60i",
                      "source": "https://www.overstockedcars.com/car/2023-bmw-x7-m60i/5UX33EM07P9R10759",
                      "tags": [
                        "luxury",
                        "three-row",
                        "v8"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-07.jpg",
                      "label": "BMW X5 M",
                      "source": "https://telegra.ph/Bmv-H5-Seryj-Foto-02-23",
                      "tags": [
                        "luxury",
                        "performance",
                        "driver"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-08.jpg",
                      "label": "Genesis GV80",
                      "source": "https://uae.yallamotor.com/new-cars/amp/genesis/gv80/2022",
                      "tags": [
                        "luxury",
                        "value",
                        "design"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-09.jpg",
                      "label": "Genesis GV70",
                      "source": "https://wwc.inf.biz.id/blg-immobilier-avis/",
                      "tags": [
                        "luxury",
                        "compact",
                        "value"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-10.jpg",
                      "label": "Lincoln Navigator",
                      "source": "",
                      "tags": [
                        "luxury",
                        "american",
                        "full-size"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-11.jpg",
                      "label": "Lexus GX 550",
                      "source": "https://money.smt.docomo.ne.jp/column-detail/1925438",
                      "tags": [
                        "luxury",
                        "off-road",
                        "lexus"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-12.jpg",
                      "label": "Lexus LX 600",
                      "source": "https://www.carexpert.com.au/car-news/2022-lexus-lx-range-detailed",
                      "tags": [
                        "luxury",
                        "flagship",
                        "lexus"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-13.jpg",
                      "label": "Lexus RX",
                      "source": "https://www.lexuscollection.com.br/modelos/rx-500h",
                      "tags": [
                        "luxury",
                        "hybrid",
                        "lexus"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-14.jpg",
                      "label": "Mercedes GLE",
                      "source": "https://www.driveninja.com/make/mfr-mercedes-benz/model/mdl-mercedes-benz-gle/trim-level/tl-mercedes-benz-gle-v167-2021-350-4matic/",
                      "tags": [
                        "luxury",
                        "three-row",
                        "german"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-15.jpg",
                      "label": "Mercedes GLS / Maybach",
                      "source": "https://telegra.ph/Novyj-Gls-2026-Foto-12-29",
                      "tags": [
                        "luxury",
                        "flagship",
                        "maybach"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-16.jpg",
                      "label": "Audi Q7",
                      "source": "https://www.autouncle.de/ro/outgoing_link/audi/222859516/411880880",
                      "tags": [
                        "luxury",
                        "seven-seat",
                        "tech"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-17.jpg",
                      "label": "Audi RS Q8",
                      "source": "https://www.motorsport24.nl/product-categorie/audi/",
                      "tags": [
                        "luxury",
                        "performance",
                        "audi"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-23.jpg",
                      "label": "Volvo XC90",
                      "source": "",
                      "tags": [
                        "luxury",
                        "family",
                        "safety"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-19.jpg",
                      "label": "Acura MDX Type S",
                      "source": "https://cardrav.com/2026-acura-mdx-type-s-overview/",
                      "tags": [
                        "luxury",
                        "three-row",
                        "attainable"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-20.jpg",
                      "label": "Porsche Macan",
                      "source": "",
                      "tags": [
                        "luxury",
                        "compact",
                        "porsche"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-03.jpg",
                      "label": "Land Rover Defender",
                      "source": "",
                      "tags": [
                        "luxury",
                        "off-road",
                        "adventure"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-22.jpg",
                      "label": "Aston Martin DBX707",
                      "source": "https://avitqahu.ru/avtonovosti/aston-martin/57218-aston-martin-dbx707-samyj-moschnyj-ljuksovyj-suv-v-mire-i-vozmozhno-samyj-bystryj-aston-martin.html",
                      "tags": [
                        "luxury",
                        "performance",
                        "british"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-23.jpg",
                      "label": "Lamborghini Urus SE",
                      "source": "https://www.thestreet.com/investing/stocks/lamborghini-revs-up-competition-with-brand-new-urus-super-suv-14494299",
                      "tags": [
                        "luxury",
                        "supercar",
                        "italian"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-24.jpg",
                      "label": "Bentley Bentayga",
                      "source": "https://www.autoexpress.co.uk/bentley/bentayga/352628/new-2020-bentley-bentayga-unites-line-radical-facelift-pictures",
                      "tags": [
                        "luxury",
                        "handcrafted",
                        "british"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-25.jpg",
                      "label": "Rolls-Royce Cullinan",
                      "source": "",
                      "tags": [
                        "luxury",
                        "ultra-luxury",
                        "flagship"
                      ],
                      "clip": null
                    }
                  ],
                  "id": "luxury-suvs",
                  "title": "Luxury SUVs"
                },
                {
                  "gallery": [
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-01.jpg",
                      "label": "F-150 King Ranch",
                      "source": "",
                      "tags": [
                        "luxury",
                        "full-size",
                        "ford"
                      ],
                      "clip": "ride-trucks-01-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-02.jpg",
                      "label": "Ram 1500 Tungsten",
                      "source": "https://www.motoringnz.com/news/2024/10/25/ram-going-to-six-pot-turbo-bam",
                      "tags": [
                        "luxury",
                        "full-size",
                        "ram"
                      ],
                      "clip": "ride-trucks-02-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-03.jpg",
                      "label": "Sierra 1500 Denali Ultimate",
                      "source": "",
                      "tags": [
                        "luxury",
                        "full-size",
                        "gmc"
                      ],
                      "clip": "ride-trucks-03-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-04.jpg",
                      "label": "Silverado 1500 High Country",
                      "source": "https://www.motorbiscuit.com/gm-chevrolet-same-manufacturer/",
                      "tags": [
                        "luxury",
                        "full-size",
                        "chevrolet"
                      ],
                      "clip": "ride-trucks-04-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-05.jpg",
                      "label": "Tundra Capstone",
                      "source": "https://www.motorbiscuit.com/2023-toyota-tundra-review-comfortable-and-capable-yet-lacking/",
                      "tags": [
                        "luxury",
                        "full-size",
                        "toyota"
                      ],
                      "clip": "ride-trucks-05-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-06.jpg",
                      "label": "Tacoma TRD Pro",
                      "source": "",
                      "tags": [
                        "off-road",
                        "midsize",
                        "toyota"
                      ],
                      "clip": "ride-trucks-06-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-07.jpg",
                      "label": "Ranger Raptor",
                      "source": "",
                      "tags": [
                        "off-road",
                        "midsize",
                        "ford"
                      ],
                      "clip": "ride-trucks-07-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-08.jpg",
                      "label": "Colorado ZR2",
                      "source": "",
                      "tags": [
                        "off-road",
                        "midsize",
                        "chevrolet"
                      ],
                      "clip": "ride-trucks-08-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-09.jpg",
                      "label": "Canyon AT4X",
                      "source": "",
                      "tags": [
                        "off-road",
                        "midsize",
                        "gmc"
                      ],
                      "clip": "ride-trucks-09-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-10.jpg",
                      "label": "Maverick Lariat / Tremor",
                      "source": "",
                      "tags": [
                        "compact",
                        "attainable",
                        "ford"
                      ],
                      "clip": "ride-trucks-10-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-11.jpg",
                      "label": "Santa Cruz",
                      "source": "https://autonxt.net/2022-hyundai-santa-cruz-first-drive-review/",
                      "tags": [
                        "compact",
                        "unibody",
                        "hyundai"
                      ],
                      "clip": "ride-trucks-11-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-12.jpg",
                      "label": "Ridgeline Black Edition",
                      "source": "https://www.findit.lk/item/honda-ridgeline",
                      "tags": [
                        "unibody",
                        "comfortable",
                        "honda"
                      ],
                      "clip": "ride-trucks-12-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-13.jpg",
                      "label": "Frontier PRO-4X",
                      "source": "",
                      "tags": [
                        "off-road",
                        "midsize",
                        "nissan"
                      ],
                      "clip": "ride-trucks-13-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-14.jpg",
                      "label": "Gladiator Mojave / Rubicon",
                      "source": "",
                      "tags": [
                        "off-road",
                        "jeep",
                        "convertible-top"
                      ],
                      "clip": "ride-trucks-14-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-15.jpg",
                      "label": "Super Duty King Ranch",
                      "source": "https://gomotors.net/Ford/Ford-F_250-King-Ranch-Super-Duty-4x4/photos.html",
                      "tags": [
                        "heavy-duty",
                        "towing",
                        "ford"
                      ],
                      "clip": "ride-trucks-15-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-16.jpg",
                      "label": "Ram 2500 Power Wagon",
                      "source": "",
                      "tags": [
                        "off-road",
                        "heavy-duty",
                        "ram"
                      ],
                      "clip": "ride-trucks-16-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-17.jpg",
                      "label": "Sierra 2500HD Denali Ultimate",
                      "source": "https://www.autoinfluence.com/gmc-sierra-2500-hd-keeps-getting-better/",
                      "tags": [
                        "heavy-duty",
                        "luxury",
                        "gmc"
                      ],
                      "clip": "ride-trucks-17-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-18.jpg",
                      "label": "Silverado 2500HD ZR2",
                      "source": "https://www.motortrend.com/reviews/2024-chevy-2500-hd-zr2-bison-first-off-road-drive/photos",
                      "tags": [
                        "off-road",
                        "heavy-duty",
                        "chevrolet"
                      ],
                      "clip": "ride-trucks-18-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-19.jpg",
                      "label": "F-150 Raptor R",
                      "source": "",
                      "tags": [
                        "off-road",
                        "performance",
                        "ford"
                      ],
                      "clip": "ride-trucks-19-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-20.jpg",
                      "label": "Ram 1500 RHO",
                      "source": "https://www.autoweb.com.ar/2024/04/25/ram-presenta-la-1500-rho-heredera-de-la-trx/",
                      "tags": [
                        "off-road",
                        "performance",
                        "ram"
                      ],
                      "clip": "ride-trucks-20-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-21.jpg",
                      "label": "Rivian R1T",
                      "source": "",
                      "tags": [
                        "electric",
                        "off-road",
                        "rivian"
                      ],
                      "clip": "ride-trucks-21-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-22.jpg",
                      "label": "F-150 Lightning Platinum",
                      "source": "",
                      "tags": [
                        "electric",
                        "full-size",
                        "ford"
                      ],
                      "clip": "ride-trucks-22-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-23.jpg",
                      "label": "Sierra EV Denali",
                      "source": "",
                      "tags": [
                        "electric",
                        "luxury",
                        "gmc"
                      ],
                      "clip": "ride-trucks-23-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-24.jpg",
                      "label": "Silverado EV RST",
                      "source": "",
                      "tags": [
                        "electric",
                        "full-size",
                        "chevrolet"
                      ],
                      "clip": "ride-trucks-24-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-25.jpg",
                      "label": "Cybertruck Cyberbeast",
                      "source": "",
                      "tags": [
                        "electric",
                        "tesla",
                        "performance"
                      ],
                      "clip": "ride-trucks-25-4s.mp4"
                    }
                  ],
                  "id": "trucks",
                  "title": "Trucks"
                },
                {
                  "gallery": [
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-01.jpg",
                      "label": "1965 Ford Mustang Fastback",
                      "source": "https://www.sportscarmarket.com/profile/1965-ford-mustang-fastback",
                      "tags": [
                        "pony car",
                        "american icon"
                      ],
                      "clip": "ride-classics-01-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-02.jpg",
                      "label": "1965 Corvette Sting Ray",
                      "source": "https://rmsothebys.com/auctions/dd13/lots/r113-1965-chevrolet-corvette-sting-ray-fuelinjected-coupe/",
                      "tags": [
                        "corvette",
                        "c2"
                      ],
                      "clip": "ride-classics-02-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-03.jpg",
                      "label": "1962 Jaguar E-Type",
                      "source": "https://www.carandclassic.com/car/C2019007",
                      "tags": [
                        "british",
                        "design icon"
                      ],
                      "clip": "ride-classics-03-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-04.jpg",
                      "label": "Porsche 911 (Air-Cooled)",
                      "source": "https://www.fcpeuro.com/blog/air-cooled-porsche-911-generations-explained",
                      "tags": [
                        "porsche",
                        "air-cooled"
                      ],
                      "clip": "ride-classics-04-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-05.jpg",
                      "label": "1957 Chevrolet Bel Air",
                      "source": "https://aclmotors.com/1957chevroletbelair-4569091",
                      "tags": [
                        "tri-five",
                        "fifties"
                      ],
                      "clip": "ride-classics-05-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-06.jpg",
                      "label": "1971 Datsun 240Z",
                      "source": "https://oldcarsdata.com/datsun/z/1971",
                      "tags": [
                        "jdm",
                        "attainable"
                      ],
                      "clip": "ride-classics-06-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-07.jpg",
                      "label": "1955 Mercedes 300SL Gullwing",
                      "source": "https://www.hotcars.com/classic-coupes-wed-remortgage-the-house-for/",
                      "tags": [
                        "gullwing",
                        "supercar"
                      ],
                      "clip": "ride-classics-07-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-08.jpg",
                      "label": "1964 Aston Martin DB5",
                      "source": "https://www.historics.co.uk/auction/lot/160-1964-aston-martin-db5/?lot=4146&sd=1",
                      "tags": [
                        "bond",
                        "british"
                      ],
                      "clip": "ride-classics-08-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-09.jpg",
                      "label": "1970 Ford Bronco",
                      "source": "https://www.hagerty.com/valuation-tools/past-sales/1970-ford-bronco/U15GLG80683/e87d15e0-5317-4f51-a386-65f6184cada1",
                      "tags": [
                        "4x4",
                        "adventure"
                      ],
                      "clip": "ride-classics-09-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-10.jpg",
                      "label": "Toyota Land Cruiser FJ40",
                      "source": "",
                      "tags": [
                        "4x4",
                        "toyota"
                      ],
                      "clip": "ride-classics-10-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-11.jpg",
                      "label": "1970 Chevrolet C10",
                      "source": "https://www.hagerty.com/valuation-tools/past-sales/1970-chevrolet-c10/CE140B160583/94c5f758-982f-4eff-8991-79e233fe7f2b",
                      "tags": [
                        "pickup",
                        "classic truck"
                      ],
                      "clip": "ride-classics-11-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-12.jpg",
                      "label": "1971 Lamborghini Miura",
                      "source": "https://www.supercars.net/blog/1971%e2%86%921973-lamborghini-miura-p400-sv/",
                      "tags": [
                        "supercar",
                        "italian"
                      ],
                      "clip": "ride-classics-12-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-13.jpg",
                      "label": "1962 Ferrari 250 GTO",
                      "source": "https://theferrari.netlify.app/ferrari-250-gto-new",
                      "tags": [
                        "ferrari",
                        "stretch"
                      ],
                      "clip": "ride-classics-13-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-14.jpg",
                      "label": "1989 Ferrari F40",
                      "source": "https://www.tomhartleyjnr.com/de/car/previously-sold/1989/ferrari/f40/ferrari-f40-17/",
                      "tags": [
                        "ferrari",
                        "supercar"
                      ],
                      "clip": "ride-classics-14-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-15.jpg",
                      "label": "Lamborghini Countach",
                      "source": "https://hdwallsbox.com/lamborghini-countach-quattrovalvole-auto-wallpaper-69851/",
                      "tags": [
                        "poster car",
                        "wedge"
                      ],
                      "clip": "ride-classics-15-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-16.jpg",
                      "label": "1997 Toyota Supra Turbo",
                      "source": "https://collectingcars.com/it/for-sale/1997-toyota-supra-mk4-rz-s-twin-turbo-2",
                      "tags": [
                        "jdm",
                        "turbo"
                      ],
                      "clip": "ride-classics-16-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-17.jpg",
                      "label": "Nissan Skyline GT-R R34",
                      "source": "https://www.garashe.com/nl/m/nissan/skyline-gt-r",
                      "tags": [
                        "jdm",
                        "gt-r"
                      ],
                      "clip": "ride-classics-17-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-18.jpg",
                      "label": "1995 Acura NSX",
                      "source": "https://www.mecum.com/lots/1161480/1995-acura-nsx-t/",
                      "tags": [
                        "supercar",
                        "senna"
                      ],
                      "clip": "ride-classics-18-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-19.jpg",
                      "label": "1989 BMW M3 (E30)",
                      "source": "https://www.enthusiastauto.com/inventory/1989-johnny-cecotto-e30-m3",
                      "tags": [
                        "touring car",
                        "attainable"
                      ],
                      "clip": "ride-classics-19-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-20.jpg",
                      "label": "1970 Alfa Romeo GTV",
                      "source": "https://www.carandclassic.com/car/C1656752",
                      "tags": [
                        "italian",
                        "coupe"
                      ],
                      "clip": "ride-classics-20-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-25.jpg",
                      "label": "Volkswagen Type 2 Bus",
                      "source": "https://canoo.ca/",
                      "tags": [
                        "camper",
                        "icon"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-22.jpg",
                      "label": "1959 Cadillac Eldorado Biarritz",
                      "source": "http://rmsothebys.com/auctions/hf26/lots/r0078-1959-cadillac-eldorado-biarritz/",
                      "tags": [
                        "fins",
                        "convertible"
                      ],
                      "clip": "ride-classics-22-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-23.jpg",
                      "label": "1965 Shelby Cobra 427",
                      "source": "https://rmsothebys.com/auctions/ca17/lots/r0139-1965-shelby-427-sc-cobra/",
                      "tags": [
                        "roadster",
                        "shelby"
                      ],
                      "clip": "ride-classics-23-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-24.jpg",
                      "label": "DeLorean DMC-12",
                      "source": "https://zephr.autocar.co.uk/car-news/used-cars-used-car-buying-guides/used-car-buying-guide-delorean-dmc-12",
                      "tags": [
                        "gullwing",
                        "stainless"
                      ],
                      "clip": "ride-classics-24-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/classics/classics-25.jpg",
                      "label": "1968 Mercedes 280SL Pagoda",
                      "source": "https://rmsothebys.com/auctions/am16/lots/r118-1968-mercedesbenz-280-sl-pagoda/",
                      "tags": [
                        "roadster",
                        "elegant"
                      ],
                      "clip": "ride-classics-25-4s.mp4"
                    }
                  ],
                  "id": "classics",
                  "title": "Classic Cars"
                },
                {
                  "gallery": [
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-01.jpg",
                      "label": "Porsche 911 Cabriolet",
                      "source": "https://joegucci.f1rstmotors.com/specs/Porsche/PORSCHE-911-Carrera-4-Cabriolet/PORSCHE-911-Carrera-4-Cabriolet-2012/2012/porsche-911-carrera-4-cabriolet",
                      "tags": [
                        "porsche",
                        "911",
                        "benchmark"
                      ],
                      "clip": "ride-convertibles-01-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-02.jpg",
                      "label": "Porsche 718 Boxster Spyder RS",
                      "source": "https://amp.guideautoweb.com/articles/71493/porsche-718-boxster-spyder-rs-le-meilleur-pour-la-fin/",
                      "tags": [
                        "porsche",
                        "boxster",
                        "mid-engine"
                      ],
                      "clip": "ride-convertibles-02-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-03.jpg",
                      "label": "Mazda MX-5 Miata",
                      "source": "https://surasmi.web.app/2018-mazda-mx-5-miata-rf.html",
                      "tags": [
                        "mazda",
                        "miata",
                        "roadster"
                      ],
                      "clip": "ride-convertibles-03-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-04.jpg",
                      "label": "Corvette Convertible",
                      "source": "https://motorweek.org/this_just_in/2020-chevrolet-corvette-looks-even-cooler-as-a-convertible/",
                      "tags": [
                        "chevrolet",
                        "corvette",
                        "american"
                      ],
                      "clip": "ride-convertibles-04-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-05.jpg",
                      "label": "Mercedes-AMG SL 63",
                      "source": "",
                      "tags": [
                        "mercedes",
                        "amg",
                        "roadster"
                      ],
                      "clip": "ride-convertibles-05-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-06.jpg",
                      "label": "BMW Z4 M40i",
                      "source": "https://www.guideautoweb.com/en/galleries/49453/five-things-to-know-about-the-2019-bmw-z4/?im=2",
                      "tags": [
                        "bmw",
                        "z4",
                        "roadster"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-07.jpg",
                      "label": "BMW M4 Competition Convertible",
                      "source": "https://www.autoblog.com.uy/2021/05/y-con-esa-parrilla-que-ustedes-odian.html?m=1",
                      "tags": [
                        "bmw",
                        "m4",
                        "convertible"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-08.jpg",
                      "label": "BMW M8 Convertible",
                      "source": "https://www.autoexpress.co.uk/bmw/8-series/107041/new-2019-bmw-m8-competition-storms-in-with-616bhp-pictures",
                      "tags": [
                        "bmw",
                        "m8",
                        "grand tourer"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-09.jpg",
                      "label": "Lexus LC 500 Convertible",
                      "source": "https://qesot.com/cars/de/product/41595/",
                      "tags": [
                        "lexus",
                        "lc 500",
                        "convertible"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-10.jpg",
                      "label": "Ford Mustang GT Convertible",
                      "source": "https://hdqwalls.com/wallpaper/2560x1700/ford-mustang-gt-convertible-2019-4k",
                      "tags": [
                        "ford",
                        "mustang",
                        "american"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-11.jpg",
                      "label": "Ferrari Roma Spider",
                      "source": "https://www.dooddot.com/ferrari-roma-spider-2023/",
                      "tags": [
                        "ferrari",
                        "roma",
                        "spider"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-12.jpg",
                      "label": "Ferrari 296 GTS",
                      "source": "https://www.hdcarwallpapers.com/ferrari_296_gts_assetto_fiorano_2022_4k_3-wallpapers",
                      "tags": [
                        "ferrari",
                        "296",
                        "hybrid"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-13.jpg",
                      "label": "Lamborghini Huracán EVO Spyder",
                      "source": "",
                      "tags": [
                        "lamborghini",
                        "huracan",
                        "v10"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-14.jpg",
                      "label": "McLaren 750S Spider",
                      "source": "https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/mclaren/super-series/2generation/328667/",
                      "tags": [
                        "mclaren",
                        "750s",
                        "spider"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-15.jpg",
                      "label": "Aston Martin Vantage Roadster",
                      "source": "",
                      "tags": [
                        "aston martin",
                        "vantage",
                        "british"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-16.jpg",
                      "label": "Aston Martin DB12 Volante",
                      "source": "https://www.carsales.com.au/editorial/details/2024-aston-martin-db12-volante-debuts-early-142027/",
                      "tags": [
                        "aston martin",
                        "db12",
                        "volante"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-17.jpg",
                      "label": "Bentley Continental GTC",
                      "source": "https://www.motortrend.com/news/bentley-continental-gt-and-flying-spur-facelifts-heading-for-geneva/photos",
                      "tags": [
                        "bentley",
                        "continental",
                        "luxury"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-18.jpg",
                      "label": "Rolls-Royce Dawn",
                      "source": "https://www.topspeed.com/cars/rolls-royce/2016-rolls-royce-dawn-by-spofec/",
                      "tags": [
                        "rolls-royce",
                        "dawn",
                        "luxury"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-19.jpg",
                      "label": "Mercedes-AMG CLE 53 Cabriolet",
                      "source": "https://www.moniteurautomobile.be/essais-auto/premier-essai/mercedes-amg-cle-53-4matic-cabriolet-2025.html?utm_source=site-MA-3_1&utm_medium=testdrive_competitors&utm_content=competitor",
                      "tags": [
                        "mercedes",
                        "amg",
                        "cabriolet"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-01.jpg",
                      "label": "Jeep Wrangler Rubicon",
                      "source": "https://hdqwalls.com/download/1280x800/jeep-wrangler-offroading",
                      "tags": [
                        "jeep",
                        "wrangler",
                        "off-road"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-21.jpg",
                      "label": "MINI Cooper S Convertible",
                      "source": "https://www.topspeed.com/cars/mini/2016-mini-cooper-convertible-ar161100.html",
                      "tags": [
                        "mini",
                        "cooper",
                        "convertible"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-22.jpg",
                      "label": "Maserati GranCabrio",
                      "source": "",
                      "tags": [
                        "maserati",
                        "grancabrio",
                        "italian"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-23.jpg",
                      "label": "Honda S2000",
                      "source": "https://pictngamukjpodib.blogspot.com/2022/03/99-nissan-s-2000-719250-nissan-s2000.html",
                      "tags": [
                        "honda",
                        "s2000",
                        "roadster"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-24.jpg",
                      "label": "Fiat 124 Spider Abarth",
                      "source": "https://www.test.guideautoweb.com/en/makes/fiat/124-spider/2019/gallery/",
                      "tags": [
                        "fiat",
                        "abarth",
                        "spider"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/convertibles/convertibles-25.jpg",
                      "label": "Chevrolet Camaro Convertible",
                      "source": "https://allbizplan.ru/edet-ili-edet-po-doroge/",
                      "tags": [
                        "chevrolet",
                        "camaro",
                        "american"
                      ],
                      "clip": null
                    }
                  ],
                  "id": "convertibles",
                  "title": "Convertibles"
                },
                {
                  "gallery": [
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-01.jpg",
                      "label": "Panigale V4 S",
                      "source": "https://www.topspeed.com/motorcycles/motorcycle-reviews/ducati/2021-ducati-panigale-v4s-ar191748.html",
                      "tags": [
                        "ducati",
                        "superbike",
                        "italian"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-02.jpg",
                      "label": "S 1000 RR",
                      "source": "https://wallpapercave.com/w/wp15532571",
                      "tags": [
                        "bmw",
                        "superbike",
                        "sport"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-03.jpg",
                      "label": "R 1300 GS Adventure",
                      "source": "https://www.cyclenews.com/2024/11/article/2025-bmw-r-1300-gs-adventure-review/",
                      "tags": [
                        "bmw",
                        "adventure",
                        "touring"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-04.jpg",
                      "label": "Street Glide",
                      "source": "https://wallpaperaccess.com/street-glide",
                      "tags": [
                        "harley-davidson",
                        "bagger",
                        "cruiser"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-05.jpg",
                      "label": "CVO Road Glide ST",
                      "source": "https://www.ergo-hdis.de/preisbeispiel/cvo-road-glide-st",
                      "tags": [
                        "harley-davidson",
                        "bagger",
                        "cvo"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-06.jpg",
                      "label": "101 Scout",
                      "source": "https://www.indianmotorcycle.co.uk/101-scout",
                      "tags": [
                        "indian",
                        "cruiser",
                        "american"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-07.jpg",
                      "label": "Chief Dark Horse",
                      "source": "https://telegra.ph/Indian-chief-dark-08-24",
                      "tags": [
                        "indian",
                        "cruiser",
                        "v-twin"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-08.jpg",
                      "label": "Bonneville T120",
                      "source": "https://www.cycleworld.com/2016/03/14/2016-triumph-bonneville-t120-black-standard-motorcycle-review-first-ride/",
                      "tags": [
                        "triumph",
                        "retro",
                        "classic"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-09.jpg",
                      "label": "Speed Triple 1200 RS",
                      "source": "https://www.motorcycledaily.com/2021/01/triumph-looks-for-super-naked-crown-with-new-speed-triple-1200-rs/",
                      "tags": [
                        "triumph",
                        "naked",
                        "sport"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-10.jpg",
                      "label": "YZF-R1",
                      "source": "https://autocart.biz/yamaha-yzf-r1/",
                      "tags": [
                        "yamaha",
                        "superbike",
                        "sport"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-11.jpg",
                      "label": "MT-09 SP",
                      "source": "https://yamahamotorsports.com/models/23_mt-09-sp/features",
                      "tags": [
                        "yamaha",
                        "naked",
                        "value"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-12.jpg",
                      "label": "Ninja H2",
                      "source": "https://www.autocarpro.in/news-national/india-kawasaki-launch-hot-ninja-h2-sportsbike-april-8007?amp=1",
                      "tags": [
                        "kawasaki",
                        "supercharged",
                        "superbike"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-13.jpg",
                      "label": "Z900RS",
                      "source": "https://seastarsuperbikes.co.uk/kawasaki/models/modern-classic/z900rs-2022/",
                      "tags": [
                        "kawasaki",
                        "retro",
                        "naked"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-14.jpg",
                      "label": "Gold Wing Tour",
                      "source": "https://www.powersports.com/Vehicle/2025-Honda-Gold+Wing+Automatic+DCT-642f5db6-7304-46a4-ba08-d658d0030d99",
                      "tags": [
                        "honda",
                        "touring",
                        "luxury"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-15.jpg",
                      "label": "CBR1000RR-R Fireblade SP",
                      "source": "https://doanhnhanplus.vn/honda-cbr1000rr-r-fireblade-2020-ra-mat-gia-tu-949-trieu-dong-520783.html",
                      "tags": [
                        "honda",
                        "superbike",
                        "sport"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-16.jpg",
                      "label": "Rebel 1100",
                      "source": "https://www.hondaws.com/majorunit/2026_HONDA_Rebel_1100T_DCT/263564",
                      "tags": [
                        "honda",
                        "cruiser",
                        "attainable"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-17.jpg",
                      "label": "Hayabusa",
                      "source": "https://www.globalsuzuki.com/motorcycle/smgs/products/specialsite/2022hayabusa/",
                      "tags": [
                        "suzuki",
                        "speed",
                        "sport"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-18.jpg",
                      "label": "GSX-8R",
                      "source": "https://www.venci.bg/suzuki/motorcycles/gsx8r/",
                      "tags": [
                        "suzuki",
                        "sportbike",
                        "middleweight"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-19.jpg",
                      "label": "RSV4 Factory",
                      "source": "https://sanatoriikavkaza.ru/top/apriliya",
                      "tags": [
                        "aprilia",
                        "superbike",
                        "italian"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-20.jpg",
                      "label": "Monster",
                      "source": "https://moto.zombdrive.com/ducati/2014-ducati-monster-796.html",
                      "tags": [
                        "ducati",
                        "naked",
                        "icon"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-21.jpg",
                      "label": "Multistrada V4 Pikes Peak",
                      "source": "https://www.motormillionaire.com/content/53242/%e0%b8%94%e0%b8%b9%e0%b8%84%e0%b8%b2%e0%b8%95%e0%b8%b4-%e0%b9%80%e0%b8%9b%e0%b8%b4%e0%b8%94%e0%b8%95%e0%b8%b1%e0%b8%a7%e0%b8%9a%e0%b8%b4%e0%b9%8a%e0%b8%81%e0%b9%84%e0%b8%9a%e0%b8%84%e0%b9%8c%e0%b8%a3%e0%b8%b8%e0%b9%88%e0%b8%99%e0%b9%83%e0%b8%ab%e0%b8%a1%e0%b9%88%e0%b8%a5%e0%b9%88%e0%b8%b2%e0%b8%aa%e0%b8%b8%e0%b8%94%e0%b8%9e%e0%b8%a3%e0%b9%89%e0%b8%ad%e0%b8%a1%e0%b8%81%e0%b8%b1%e0%b8%99%e0%b8%96%e0%b8%b6%e0%b8%87-10-%e0%b8%a3%e0%b8%b8%e0%b9%88%e0%b8%99-%e0%b9%80%e0%b8%aa%e0%b8%a3%e0%b8%b4%e0%b8%a1%e0%b9%81%e0%b8%81%e0%b8%a3%e0%b9%88%e0%b8%87%e0%b8%9a%e0%b8%a3%e0%b8%b4%e0%b8%81%e0%b8%b2%e0%b8%a3%e0%b8%ab%e0%b8%a5%e0%b8%b1%e0%b8%87%e0%b8%81%e0%b8%b2%e0%b8%a3%e0%b8%82%e0%b8%b2%e0%b8%a2-%e0%b9%80%e0%b8%9b%e0%b8%b4%e0%b8%94%e0%b8%a3%e0%b8%b1%e0%b8%9a%e0%b8%94%e0%b8%b5%e0%b8%a5%e0%b9%80%e0%b8%a5%e0%b8%ad%e0%b8%a3%e0%b9%8c%e0%b9%83%e0%b8%ab%e0%b8%a1%e0%b9%88%e0%b8%97%e0%b8%b1%e0%b9%88%e0%b8%a7%e0%b8%9b%e0%b8%a3%e0%b8%b0%e0%b9%80%e0%b8%97%e0%b8%a8-",
                      "tags": [
                        "ducati",
                        "adventure",
                        "touring"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-22.jpg",
                      "label": "1390 Super Adventure R",
                      "source": "https://www.cyclenews.com/2026/01/article/2026-ktm-1390-super-adventure-r-specs-and-price/",
                      "tags": [
                        "ktm",
                        "adventure",
                        "off-road"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-23.jpg",
                      "label": "R 12 G/S",
                      "source": "https://www.motorcycledaily.com/2025/03/bmw-introduces-r-12-g-s-beautiful-and-capable-retro-enduro/",
                      "tags": [
                        "bmw",
                        "retro",
                        "adventure"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-24.jpg",
                      "label": "Continental GT 650",
                      "source": "https://www.webbikeworld.com/2023-royal-enfield-continental-gt-650/",
                      "tags": [
                        "royal enfield",
                        "cafe racer",
                        "attainable"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/motorcycles/motorcycles-25.jpg",
                      "label": "S2 Del Mar",
                      "source": "https://pandulaju.com.my/motosikal-ev-livewire-s2-del-mar-2023-lancar-dengan-jarak-tunggang-165km-harga-rm70-4k/",
                      "tags": [
                        "livewire",
                        "electric",
                        "tracker"
                      ],
                      "clip": null
                    }
                  ],
                  "id": "motorcycles",
                  "title": "Motorcycles"
                },
                {
                  "gallery": [
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-01.jpg",
                      "label": "Grand Highlander Hybrid",
                      "source": "",
                      "tags": [
                        "toyota",
                        "three-row",
                        "hybrid"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-02.jpg",
                      "label": "Palisade",
                      "source": "",
                      "tags": [
                        "hyundai",
                        "three-row",
                        "suv"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-03.jpg",
                      "label": "Telluride",
                      "source": "",
                      "tags": [
                        "kia",
                        "three-row",
                        "suv"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-04.jpg",
                      "label": "Sienna Platinum",
                      "source": "",
                      "tags": [
                        "toyota",
                        "minivan",
                        "hybrid"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-05.jpg",
                      "label": "Odyssey Elite",
                      "source": "",
                      "tags": [
                        "honda",
                        "minivan",
                        "family"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-06.jpg",
                      "label": "Carnival Hybrid",
                      "source": "",
                      "tags": [
                        "kia",
                        "minivan",
                        "hybrid"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-07.jpg",
                      "label": "Pacifica Pinnacle",
                      "source": "",
                      "tags": [
                        "chrysler",
                        "minivan",
                        "luxury"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-08.jpg",
                      "label": "Tahoe High Country",
                      "source": "",
                      "tags": [
                        "chevrolet",
                        "full-size",
                        "suv"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-09.jpg",
                      "label": "Suburban",
                      "source": "",
                      "tags": [
                        "chevrolet",
                        "full-size",
                        "suv"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-10.jpg",
                      "label": "Yukon Denali",
                      "source": "",
                      "tags": [
                        "gmc",
                        "full-size",
                        "luxury"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-11.jpg",
                      "label": "Expedition Platinum",
                      "source": "",
                      "tags": [
                        "ford",
                        "full-size",
                        "towing"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-12.jpg",
                      "label": "Sequoia Capstone",
                      "source": "",
                      "tags": [
                        "toyota",
                        "full-size",
                        "hybrid"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-13.jpg",
                      "label": "Pilot TrailSport",
                      "source": "",
                      "tags": [
                        "honda",
                        "three-row",
                        "adventure"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-14.jpg",
                      "label": "CX-90",
                      "source": "",
                      "tags": [
                        "mazda",
                        "three-row",
                        "suv"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-15.jpg",
                      "label": "Ascent",
                      "source": "https://www.valleysubaru.com/blog/new-2021-subaru-ascent-boulder-co-overview",
                      "tags": [
                        "subaru",
                        "three-row",
                        "adventure"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-16.jpg",
                      "label": "Atlas",
                      "source": "",
                      "tags": [
                        "volkswagen",
                        "three-row",
                        "suv"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-17.jpg",
                      "label": "Traverse RS",
                      "source": "",
                      "tags": [
                        "chevrolet",
                        "three-row",
                        "suv"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-18.jpg",
                      "label": "Grand Cherokee L",
                      "source": "",
                      "tags": [
                        "jeep",
                        "three-row",
                        "suv"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-19.jpg",
                      "label": "Grand Wagoneer",
                      "source": "",
                      "tags": [
                        "jeep",
                        "full-size",
                        "luxury"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-20.jpg",
                      "label": "RAV4 Hybrid",
                      "source": "",
                      "tags": [
                        "toyota",
                        "crossover",
                        "hybrid"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-21.jpg",
                      "label": "CR-V Hybrid",
                      "source": "",
                      "tags": [
                        "honda",
                        "crossover",
                        "hybrid"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-22.jpg",
                      "label": "Outback",
                      "source": "",
                      "tags": [
                        "subaru",
                        "wagon",
                        "adventure"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-23.jpg",
                      "label": "XC90",
                      "source": "",
                      "tags": [
                        "volvo",
                        "luxury",
                        "safety"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-24.jpg",
                      "label": "TX 500h",
                      "source": "",
                      "tags": [
                        "lexus",
                        "three-row",
                        "luxury"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-25.jpg",
                      "label": "ID. Buzz",
                      "source": "",
                      "tags": [
                        "volkswagen",
                        "electric",
                        "van"
                      ],
                      "clip": null
                    }
                  ],
                  "id": "family",
                  "title": "Family Haulers"
                },
                {
                  "gallery": [
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-01.jpg",
                      "label": "Jeep Wrangler Rubicon",
                      "source": "https://hdqwalls.com/download/1280x800/jeep-wrangler-offroading",
                      "tags": [
                        "jeep",
                        "trail",
                        "icon"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-02.jpg",
                      "label": "Ford Bronco Raptor",
                      "source": "",
                      "tags": [
                        "ford",
                        "desert",
                        "raptor"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-03.jpg",
                      "label": "Land Rover Defender",
                      "source": "",
                      "tags": [
                        "land rover",
                        "luxury",
                        "trail"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-04.jpg",
                      "label": "Toyota Land Cruiser",
                      "source": "https://motorsportmayhem.com/icon-2024-toyota-land-cruiser-250-series-lexus-gx550-0-3in-lift-rear-v-s-2-0-series-shock-absorber-56520/",
                      "tags": [
                        "toyota",
                        "legend",
                        "overland"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-05.jpg",
                      "label": "Toyota 4Runner TRD Pro",
                      "source": "",
                      "tags": [
                        "toyota",
                        "adventure",
                        "trd pro"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-04.jpg",
                      "label": "Mercedes-Benz G-Class",
                      "source": "https://www.motortrend.com/reviews/2016-mercedes-benz-g550-review/photos",
                      "tags": [
                        "mercedes",
                        "luxury",
                        "icon"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-07.jpg",
                      "label": "INEOS Grenadier",
                      "source": "https://www.autoexpress.co.uk/ineos/grenadier/355268/ineos-grenadier-prototype-2022-review",
                      "tags": [
                        "ineos",
                        "old-school",
                        "rugged"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/luxury-suvs/luxury-suvs-11.jpg",
                      "label": "Lexus GX 550 Overtrail+",
                      "source": "https://money.smt.docomo.ne.jp/column-detail/1925438",
                      "tags": [
                        "lexus",
                        "luxury",
                        "overland"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-19.jpg",
                      "label": "Ford F-150 Raptor",
                      "source": "",
                      "tags": [
                        "ford",
                        "desert",
                        "raptor"
                      ],
                      "clip": "ride-trucks-19-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-06.jpg",
                      "label": "Toyota Tacoma TRD Pro",
                      "source": "",
                      "tags": [
                        "toyota",
                        "midsize",
                        "trail"
                      ],
                      "clip": "ride-trucks-06-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-05.jpg",
                      "label": "Rivian R1S",
                      "source": "https://www.engadget.com/rivian-r1s-suv-ev-review-video-160029394.html?src=rss",
                      "tags": [
                        "rivian",
                        "electric",
                        "seven-seat"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-21.jpg",
                      "label": "Rivian R1T",
                      "source": "",
                      "tags": [
                        "rivian",
                        "electric",
                        "truck"
                      ],
                      "clip": "ride-trucks-21-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-08.jpg",
                      "label": "Chevrolet Colorado ZR2 Bison",
                      "source": "",
                      "tags": [
                        "chevrolet",
                        "midsize",
                        "aev"
                      ],
                      "clip": "ride-trucks-08-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-09.jpg",
                      "label": "GMC Canyon AT4X AEV",
                      "source": "",
                      "tags": [
                        "gmc",
                        "midsize",
                        "luxury"
                      ],
                      "clip": "ride-trucks-09-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-07.jpg",
                      "label": "Ford Ranger Raptor",
                      "source": "",
                      "tags": [
                        "ford",
                        "baja",
                        "midsize"
                      ],
                      "clip": "ride-trucks-07-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-14.jpg",
                      "label": "Jeep Gladiator Rubicon",
                      "source": "",
                      "tags": [
                        "jeep",
                        "open-top",
                        "truck"
                      ],
                      "clip": "ride-trucks-14-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-20.jpg",
                      "label": "Ram 1500 RHO",
                      "source": "https://www.autoweb.com.ar/2024/04/25/ram-presenta-la-1500-rho-heredera-de-la-trx/",
                      "tags": [
                        "ram",
                        "dunes",
                        "muscle"
                      ],
                      "clip": "ride-trucks-20-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-16.jpg",
                      "label": "Ram 2500 Power Wagon",
                      "source": "",
                      "tags": [
                        "ram",
                        "heavy duty",
                        "off-road"
                      ],
                      "clip": "ride-trucks-16-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-19.jpg",
                      "label": "Subaru Outback Wilderness",
                      "source": "https://rpmweb.ca/actualites-et-chroniques/chroniques/question-du-jour/les-declinaisons-wilderness-de-subaru-sont-elles-plus-gourmandes-en-carburant",
                      "tags": [
                        "subaru",
                        "wagon",
                        "attainable"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-20.jpg",
                      "label": "Subaru Crosstrek Wilderness",
                      "source": "https://www.dsf.my/2023/04/new-subaru-crosstrek-wilderness-for-us-market/",
                      "tags": [
                        "subaru",
                        "compact",
                        "capable"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-21.jpg",
                      "label": "Honda Passport TrailSport",
                      "source": "https://gearjunkie.com/motors/2025-ford-expedition-tremor-review",
                      "tags": [
                        "honda",
                        "trail",
                        "suv"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-22.jpg",
                      "label": "Nissan Armada PRO-4X",
                      "source": "https://www.autoblog.com/features/the-most-reliable-full-size-suvs-are-still-shockingly-unreliable",
                      "tags": [
                        "nissan",
                        "full-size",
                        "sleeper"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-23.jpg",
                      "label": "GMC Hummer EV",
                      "source": "",
                      "tags": [
                        "gmc",
                        "electric",
                        "hummer"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-24.jpg",
                      "label": "Porsche 911 Dakar",
                      "source": "https://www.autoblog.nl/nieuws/offroad-porsche-911-heet-dakar-3414894",
                      "tags": [
                        "porsche",
                        "rally",
                        "dakar"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/offroad/offroad-25.jpg",
                      "label": "Mercedes-Benz Unimog",
                      "source": "https://multevo.co.uk/products/unimog-extreme-off-roader/",
                      "tags": [
                        "mercedes",
                        "expedition",
                        "stretch"
                      ],
                      "clip": null
                    }
                  ],
                  "id": "offroad",
                  "title": "Off-Road Vehicles"
                },
                {
                  "gallery": [
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-01.jpg",
                      "label": "1969 Dodge Charger R/T",
                      "source": "https://zabnalog.ru/charger-69/",
                      "tags": [
                        "dodge",
                        "mopar",
                        "classic"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-02.jpg",
                      "label": "1970 Chevelle SS 454",
                      "source": "https://gmauthority.com/blog/2019/06/perfect-1970-chevelle-ss-454-with-rare-ls6-engine-up-for-grabs/1970-chevrolet-chevelle-ss454-with-ls6-engine-exterior-002/",
                      "tags": [
                        "chevrolet",
                        "big-block",
                        "classic"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-03.jpg",
                      "label": "1969 Camaro SS",
                      "source": "https://www.hotrod.com/features/unrestored-day-two-1969-chevrolet-camaro-ss396-perfectly-preserved-1970s-glory",
                      "tags": [
                        "chevrolet",
                        "camaro",
                        "pony car"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-04.jpg",
                      "label": "1970 Plymouth Hemi 'Cuda",
                      "source": "https://www.hotcars.com/8-cool-classic-cars-you-should-never-buy-2-that-are-worth-every-dollar/",
                      "tags": [
                        "plymouth",
                        "hemi",
                        "mopar"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-05.jpg",
                      "label": "1969 Pontiac GTO",
                      "source": "https://listifyhub.com/list.php?page=499&ipp=10&",
                      "tags": [
                        "pontiac",
                        "gto",
                        "classic"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-06.jpg",
                      "label": "1969 Mustang Boss 429",
                      "source": "https://motor-junkie.com/10-classic-muscle-cars-with-the-highest-torque-figures/76979/",
                      "tags": [
                        "ford",
                        "mustang",
                        "boss"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-07.jpg",
                      "label": "1970 Dodge Challenger R/T",
                      "source": "https://wallpapercave.com/modern-muscle-cars-wallpapers",
                      "tags": [
                        "dodge",
                        "mopar",
                        "restomod"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-08.jpg",
                      "label": "1970 Buick GSX",
                      "source": "https://motor-junkie.com/20-muscle-cars-so-rare-youll-only-see-them-in-museums/72700/",
                      "tags": [
                        "buick",
                        "gsx",
                        "classic"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-09.jpg",
                      "label": "1970 Oldsmobile 442 W-30",
                      "source": "https://www.mecum.com/lots/498423/1970-oldsmobile-442-w-30/w_900",
                      "tags": [
                        "oldsmobile",
                        "442",
                        "classic"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-10.jpg",
                      "label": "1977 Pontiac Trans Am",
                      "source": "https://onlyhdwallpapers.com/gold-pontiac-trans-am-showcase",
                      "tags": [
                        "pontiac",
                        "trans am",
                        "bandit"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-11.jpg",
                      "label": "1969 Plymouth Road Runner",
                      "source": "https://oldcarsdata.com/plymouth/road-runner/1969",
                      "tags": [
                        "plymouth",
                        "mopar",
                        "classic"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-12.jpg",
                      "label": "1967 Shelby GT500",
                      "source": "https://mavink.com/explore/Old-Shelby-GT500",
                      "tags": [
                        "shelby",
                        "ford",
                        "mustang"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-13.jpg",
                      "label": "1987 Buick GNX",
                      "source": "https://www.sportscarmarket.com/profile/1987-buick-gnx-2",
                      "tags": [
                        "buick",
                        "gnx",
                        "turbo"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-14.jpg",
                      "label": "1969 AMC AMX",
                      "source": "https://www.mecum.com/lots/1153017/1969-amc-amx-fastback/",
                      "tags": [
                        "amc",
                        "amx",
                        "underdog"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-15.jpg",
                      "label": "1970 Ford Torino Cobra",
                      "source": "https://www.hotcars.com/author/james-fossdyke/",
                      "tags": [
                        "ford",
                        "torino",
                        "classic"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-16.jpg",
                      "label": "Ford Mustang Dark Horse",
                      "source": "https://www.motortrend.com/features/s650-mustang/",
                      "tags": [
                        "ford",
                        "mustang",
                        "modern",
                        "sports cars"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-17.jpg",
                      "label": "Mustang Shelby GT500 (S550)",
                      "source": "https://www.steeda.com/s550-everything-you-need-to-know",
                      "tags": [
                        "ford",
                        "shelby",
                        "supercharged"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-18.jpg",
                      "label": "Ford Mustang GTD",
                      "source": "https://www.bluerecordstudio.com/2024/05/2025-ford-gt-mustang-review-2025-ford.html",
                      "tags": [
                        "ford",
                        "mustang",
                        "gt3",
                        "stretch"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-19.jpg",
                      "label": "Challenger SRT Demon 170",
                      "source": "https://en.wheelz.me/2023-dodge-challenger-srt-demon-170-4/",
                      "tags": [
                        "dodge",
                        "demon",
                        "drag"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-20.jpg",
                      "label": "Charger SRT Hellcat Widebody",
                      "source": "http://sml.com.kh/shopdetail/2892466637",
                      "tags": [
                        "dodge",
                        "hellcat",
                        "sedan"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-21.jpg",
                      "label": "Dodge Charger Daytona (EV)",
                      "source": "https://moparinsiders.com/meet-the-all-new-all-electric-2024-dodge-charger-daytona/",
                      "tags": [
                        "dodge",
                        "electric",
                        "modern"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-22.jpg",
                      "label": "Camaro ZL1 1LE",
                      "source": "https://www.motortrend.com/reviews/2018-chevrolet-camaro-zl1-1le-first-test-review/photos",
                      "tags": [
                        "chevrolet",
                        "camaro",
                        "track"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-23.jpg",
                      "label": "Cadillac CT5-V Blackwing",
                      "source": "https://en.wheelz.me/cadillac-ct5-v-blackwing-2025/",
                      "tags": [
                        "cadillac",
                        "blackwing",
                        "sedan"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-24.jpg",
                      "label": "Cadillac CT4-V Blackwing",
                      "source": "https://gmauthority.com/blog/2022/07/2023-cadillac-ct4-v-blackwing-pricing-revealed/",
                      "tags": [
                        "cadillac",
                        "blackwing",
                        "sedan"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/muscle/muscle-25.jpg",
                      "label": "1969 Dodge Charger Daytona",
                      "source": "https://www.hotrod.com/mecum-auctions/",
                      "tags": [
                        "dodge",
                        "daytona",
                        "aero"
                      ],
                      "clip": null
                    }
                  ],
                  "id": "muscle",
                  "title": "Muscle Cars"
                },
                {
                  "gallery": [
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-01.jpg",
                      "label": "Model Y",
                      "source": "https://www.carscoops.com/2023/06/tesla-model-y-steering-wheels-might-fall-off-again-leading-to-yet-another-recall/",
                      "tags": [
                        "tesla",
                        "suv",
                        "best-seller"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-02.jpg",
                      "label": "Model 3 Performance",
                      "source": "https://www.autoreview.nl/nieuws/id/37123/vette-korting-tesla-model-3",
                      "tags": [
                        "tesla",
                        "sedan",
                        "performance"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-03.jpg",
                      "label": "Model S Plaid",
                      "source": "https://news.dupontregistry.com/tesla/tesla-model-s-plaid-revealed-by-elon-musk-0-to-60-in-1-99-seconds/",
                      "tags": [
                        "tesla",
                        "plaid",
                        "speed"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-04.jpg",
                      "label": "Model X Plaid",
                      "source": "https://www.elektrischeauto.nl/database/tesla/tesla-model-x-plaid",
                      "tags": [
                        "tesla",
                        "suv",
                        "falcon-doors"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-05.jpg",
                      "label": "R1S",
                      "source": "https://www.engadget.com/rivian-r1s-suv-ev-review-video-160029394.html?src=rss",
                      "tags": [
                        "rivian",
                        "adventure",
                        "off-road",
                        "suv"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-06.jpg",
                      "label": "R2",
                      "source": "https://rpmweb.ca/actualites-et-chroniques/actualites/nouvelles/rivian-construit-son-premier-centre-de-service-permanent-a-laval",
                      "tags": [
                        "rivian",
                        "suv",
                        "new"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-07.jpg",
                      "label": "Taycan Turbo GT",
                      "source": "https://robbreport.ph/cars/the-50-greatest-porsches-ever-ranked/",
                      "tags": [
                        "porsche",
                        "performance",
                        "track"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-08.jpg",
                      "label": "Macan Electric",
                      "source": "https://www.autoreview.nl/nieuws/id/34566/elektrische-porsche-macan-is-nu-goedkoper-dan-ooit",
                      "tags": [
                        "porsche",
                        "suv",
                        "luxury"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-09.jpg",
                      "label": "IONIQ 5 N",
                      "source": "https://www.MOTORTREND.com/news/drift-king-keiichi-tsuchiya-takes-hyundai-ioniq-5-n-drifting/photos",
                      "tags": [
                        "hyundai",
                        "hatch",
                        "performance"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-10.jpg",
                      "label": "IONIQ 9",
                      "source": "https://www.terminalen.dk/nye-biler/hyundai/hyundai-ioniq-9",
                      "tags": [
                        "hyundai",
                        "three-row",
                        "family"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-11.jpg",
                      "label": "EV9 GT-Line",
                      "source": "https://www.autoliveris.gr/page/230/?doing_wp_cron=1780205891.7452299594879150390625",
                      "tags": [
                        "kia",
                        "three-row",
                        "family"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-12.jpg",
                      "label": "EV6 GT",
                      "source": "https://www.autoexpress.co.uk/kia/ev6/357725/new-kia-ev6-gt-ride-review-pictures",
                      "tags": [
                        "kia",
                        "performance",
                        "hatch"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-13.jpg",
                      "label": "Lucid Air Sapphire",
                      "source": "https://auto.motosaller.cz/jakou-baterii-pouziva-lucid/",
                      "tags": [
                        "lucid",
                        "luxury",
                        "range"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-14.jpg",
                      "label": "i4 M50",
                      "source": "https://evkx.net/fr/models/bmw/i4/i4_m50/specifications/",
                      "tags": [
                        "bmw",
                        "coupe",
                        "performance"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-15.jpg",
                      "label": "i7",
                      "source": "https://carbuzz.com/cars/bmw/i7/2026/",
                      "tags": [
                        "bmw",
                        "luxury",
                        "limousine"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-16.jpg",
                      "label": "RS e-tron GT",
                      "source": "https://daxstreet.com/cars/407602/10-production-cars-with-the-largest-factory-brake-rotors/",
                      "tags": [
                        "audi",
                        "performance",
                        "grand-tourer"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-17.jpg",
                      "label": "Q6 e-tron",
                      "source": "https://www.poncenter.nl/audi/modellen/q6-e-tron",
                      "tags": [
                        "audi",
                        "suv",
                        "luxury"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-18.jpg",
                      "label": "Lyriq",
                      "source": "https://rpmweb.ca/actualites-et-chroniques/actualites/p90",
                      "tags": [
                        "cadillac",
                        "luxury",
                        "suv"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-19.jpg",
                      "label": "Escalade IQ",
                      "source": "https://www.CADILLAC.com/suvs",
                      "tags": [
                        "cadillac",
                        "luxury",
                        "full-size"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-20.jpg",
                      "label": "Mustang Mach-E GT",
                      "source": "https://www.drivingelectric.com/ford/mustang-mach-e-gt/41273/ford-mustang-mach-e-gt-uk-review-pictures",
                      "tags": [
                        "ford",
                        "mustang",
                        "performance"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-21.jpg",
                      "label": "Equinox EV",
                      "source": "https://es.chevrolet.com/equinox-models?cmp=OLA_DISPLAY_32908754_410966966_617290425_237609392",
                      "tags": [
                        "chevrolet",
                        "suv",
                        "attainable"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-22.jpg",
                      "label": "Polestar 3",
                      "source": "https://www.polestar.com/au/polestar-3/performance/",
                      "tags": [
                        "polestar",
                        "suv",
                        "design"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-22.jpg",
                      "label": "F-150 Lightning",
                      "source": "",
                      "tags": [
                        "ford",
                        "truck",
                        "work"
                      ],
                      "clip": "ride-trucks-22-4s.mp4"
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/family/family-25.jpg",
                      "label": "ID. Buzz",
                      "source": "",
                      "tags": [
                        "volkswagen",
                        "bus",
                        "family"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/electric/electric-25.jpg",
                      "label": "Spectre",
                      "source": "https://www.autoblog.com/cars/rolls-royce/spectre/2025",
                      "tags": [
                        "rolls-royce",
                        "luxury",
                        "coupe"
                      ],
                      "clip": null
                    }
                  ],
                  "id": "electric",
                  "title": "Electric Cars"
                },
                {
                  "gallery": [
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-01.jpg",
                      "label": "Winnebago Revel",
                      "source": "https://www.outdoorsy.com/rv-rental/san-francisco_ca/2023_winnebago_revel_338749-listing",
                      "tags": [
                        "adventure van",
                        "class b",
                        "4x4"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-02.jpg",
                      "label": "Storyteller Overland MODE",
                      "source": "https://newatlas.com/automotive/storyteller-crew-mode-5-berth-camper-van/",
                      "tags": [
                        "adventure van",
                        "sprinter",
                        "4x4"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-03.jpg",
                      "label": "Airstream Interstate 24X",
                      "source": "https://www.lazydays.com/rvs/knoxville-(airstream)-tn/class-b/new/2023/airstream-interstate-24x-21096038",
                      "tags": [
                        "airstream",
                        "class b",
                        "sprinter"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-04.jpg",
                      "label": "Leisure Travel Vans Unity",
                      "source": "https://www.rvguide.com/specs/leisure-travel-vans/class-c/2024/unity/u24fx.html",
                      "tags": [
                        "class b+",
                        "luxury",
                        "couples"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-05.jpg",
                      "label": "Winnebago Travato",
                      "source": "https://www.rvparkstore.com/rvs/6766096-2022-travato-59k-for-sale-in-roy-wa",
                      "tags": [
                        "camper van",
                        "class b",
                        "attainable"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-06.jpg",
                      "label": "Pleasure-Way Plateau",
                      "source": "https://beachcitiesrv.com/listing/new-2026-pleasure-way-plateau-xltw/",
                      "tags": [
                        "class b",
                        "luxury",
                        "sprinter"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-07.jpg",
                      "label": "Noovo Plus",
                      "source": "https://design-milk.com/images/2024/12/BestoftheBest-Top10-9-Noovo-Plus-High-Roof-Camper-Van.jpg",
                      "tags": [
                        "luxury",
                        "camper van",
                        "hotel"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-08.jpg",
                      "label": "Grand Design Lineage",
                      "source": "https://cw-security-scan.herokuapp.com/rvdetails/new-class-c-rvs/2026-grand-design-lineage-series-m-25tk-front-living-250k-GBAY2575843",
                      "tags": [
                        "class b",
                        "newcomer",
                        "grand design"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-09.jpg",
                      "label": "Winnebago EKKO",
                      "source": "https://www.autocamper.jp/news-column/56540/",
                      "tags": [
                        "class c",
                        "awd",
                        "adventure"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-10.jpg",
                      "label": "Winnebago View / Navion",
                      "source": "https://jonathandetailstuartflorida.com/camper-cleaning-services-fort-pierce/",
                      "tags": [
                        "class c",
                        "sprinter"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-11.jpg",
                      "label": "Tiffin Wayfarer",
                      "source": "https://rv.campingworld.com/rv/2018-tiffin-wayfarer-24fw-2729774p-akron-oh",
                      "tags": [
                        "class c",
                        "tiffin",
                        "sprinter"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-12.jpg",
                      "label": "Jayco Greyhawk",
                      "source": "https://www.consumeraffairs.com/recalls/jayco-recalls-various-motorhomes-with-leveling-issue-092920.html",
                      "tags": [
                        "class c",
                        "family",
                        "jayco"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-13.jpg",
                      "label": "Entegra Accolade XL",
                      "source": "https://rv.campingworld.com/rv/2025-entegra-coach-accolade-xl-37m-2526968-elkhart-in",
                      "tags": [
                        "super c",
                        "family",
                        "heavy duty"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-14.jpg",
                      "label": "Dynamax Isata 5",
                      "source": "https://www.northtrailrv.com/showroom/dynamax/isata5-2021/",
                      "tags": [
                        "super c",
                        "ram",
                        "dynamax"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-15.jpg",
                      "label": "Tiffin Allegro Bus",
                      "source": "https://cw-security-scan.herokuapp.com/rvdetails/used-class-a-diesel-rvs/2011-tiffin-allegro-bus-40qxp-front-living-90k-TPA2639999",
                      "tags": [
                        "class a",
                        "diesel",
                        "tiffin"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-16.jpg",
                      "label": "Newmar Dutch Star",
                      "source": "https://www.northtrailrv.com/showroom/newmar/dutch-star/18857-1/",
                      "tags": [
                        "class a",
                        "diesel",
                        "luxury"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-17.jpg",
                      "label": "Newmar Bay Star",
                      "source": "https://www.davesrvcenter.com/2027-newmar-bay-star-3640-new-class-a-danbury-ct-06810-i5140268",
                      "tags": [
                        "class a",
                        "gas",
                        "newmar"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-18.jpg",
                      "label": "Entegra Cornerstone",
                      "source": "https://www.coachviewer.com/listing/2021-45-entegra-cornerstone-45r-for-sale-in-andover-kansas/",
                      "tags": [
                        "class a",
                        "flagship",
                        "luxury"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-19.jpg",
                      "label": "Prevost Marathon Coach",
                      "source": "https://gossrv.com/coaches/prevost-marathon-1255-rn",
                      "tags": [
                        "prevost",
                        "luxury",
                        "bus conversion"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-20.jpg",
                      "label": "Airstream Classic",
                      "source": "https://www.airstream.com/explore-products/travel-trailers/dual-axle/classic/",
                      "tags": [
                        "airstream",
                        "travel trailer",
                        "icon"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-21.jpg",
                      "label": "Airstream Basecamp 20X",
                      "source": "https://www.artofit.org/ideas/can-we-justify-this",
                      "tags": [
                        "airstream",
                        "adventure",
                        "trailer"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-22.jpg",
                      "label": "Grand Design Solitude",
                      "source": "https://www.rvezy.com/fr/campground/523548c5-b872-4010-82a5-42a03da40747",
                      "tags": [
                        "fifth wheel",
                        "full-time",
                        "grand design"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-23.jpg",
                      "label": "Bruder EXP-6",
                      "source": "https://silodrome.com/wp-content/uploads/2026/01/Bruder-EXP-6-Off-Road-Camper-1-1600x1066.jpg",
                      "tags": [
                        "expedition",
                        "off-grid",
                        "trailer"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-24.jpg",
                      "label": "Oliver Legacy Elite II",
                      "source": "https://perfectorhair.blogspot.com/2021/08/all-in-one-camping-trailer-9-reasons.html",
                      "tags": [
                        "fiberglass",
                        "travel trailer",
                        "oliver"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/rvs/rvs-25.jpg",
                      "label": "Volkswagen Westfalia Camper",
                      "source": "https://canoo.ca/",
                      "tags": [
                        "vw",
                        "classic",
                        "camper van"
                      ],
                      "clip": null
                    }
                  ],
                  "id": "rvs",
                  "title": "RVs & Campers"
                },
                {
                  "gallery": [
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-01.jpg",
                      "label": "MasterCraft XStar",
                      "source": "https://www.myangelscove.com/photo-gallery",
                      "tags": [
                        "wake boat",
                        "surf",
                        "lake"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-02.jpg",
                      "label": "Nautique G23",
                      "source": "https://onlyinboards.com/inboard-boats/2026-nautique-g23",
                      "tags": [
                        "wake boat",
                        "competition",
                        "lake"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-03.jpg",
                      "label": "Malibu Wakesetter 23 LSV",
                      "source": "https://www.malibuboats.com/boat/lsv-series/wakesetter-23-lsv",
                      "tags": [
                        "wake boat",
                        "surf",
                        "lake"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-04.jpg",
                      "label": "Boston Whaler 280 Dauntless",
                      "source": "https://boatingmag.com/boats/2023-boston-whaler-280-dauntless-boat-test/",
                      "tags": [
                        "center console",
                        "family",
                        "fishing"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-05.jpg",
                      "label": "Grady-White Canyon 336",
                      "source": "https://www.denisonyachtsales.com/yachts-for-sale/33-grady-white-CXII",
                      "tags": [
                        "center console",
                        "offshore",
                        "fishing"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-06.jpg",
                      "label": "Bennington QX Pontoon",
                      "source": "https://www.boats.za.net/bennington/qx",
                      "tags": [
                        "pontoon",
                        "luxury",
                        "lake"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-07.jpg",
                      "label": "Ranger Z521R",
                      "source": "https://www.thayersmarine.com/inventory/2026-ranger-boats-z521r-cup-equipped-21130/",
                      "tags": [
                        "bass boat",
                        "fishing",
                        "tournament"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-08.jpg",
                      "label": "Sea Ray SLX 280",
                      "source": "https://no.yachtworld.com/bater-til-salgs/alle-ny/produsent-sea-ray/land-forente-stater/stat-michigan/by-harrison-township/",
                      "tags": [
                        "bowrider",
                        "day boat",
                        "lake"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-09.jpg",
                      "label": "Sea Ray Sundancer 370",
                      "source": "https://float-finance.com/boats/sea-ray-boats/sea-ray-sundancer-370-outboard/",
                      "tags": [
                        "cruiser",
                        "weekender",
                        "yacht"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-10.jpg",
                      "label": "Beneteau Oceanis 40.1",
                      "source": "https://www.instantsailing.com/it/charter-yacht-details/noleggio-barca-a-vela-oceanis-40-1-2022-marmaris-turchia-53251",
                      "tags": [
                        "sailboat",
                        "cruising",
                        "sailing"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-11.jpg",
                      "label": "Cessna 172 Skyhawk",
                      "source": "https://www.ftnonline.co.uk/2024/04/23/pilot-cost-sharing-uk-caa/cessnaskyhawk/",
                      "tags": [
                        "airplane",
                        "trainer",
                        "general aviation"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-12.jpg",
                      "label": "Cirrus SR22",
                      "source": "https://www.linearair.com/planes/",
                      "tags": [
                        "airplane",
                        "personal",
                        "general aviation"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-13.jpg",
                      "label": "ICON A5",
                      "source": "https://www.guysgab.com/the-icon-a5-amphibious-personal-aircraft-makes-flying-easy-and-fun/",
                      "tags": [
                        "amphibious",
                        "light sport",
                        "lake"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-14.jpg",
                      "label": "Robinson R44",
                      "source": "https://www.hqaviation.co.uk/",
                      "tags": [
                        "helicopter",
                        "personal",
                        "rotorcraft"
                      ],
                      "clip": null
                    },
                    {
                      "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/boats-aviation/boats-aviation-15.jpg",
                      "label": "Cirrus Vision Jet SF50",
                      "source": "https://ngstage.aviationweek.com/business-aviation-week/galleries/latest-business-aircraft-make-their-marks",
                      "tags": [
                        "jet",
                        "personal jet",
                        "stretch"
                      ],
                      "clip": null
                    }
                  ],
                  "id": "boats-aviation",
                  "title": "Boats & Aviation"
                }
              ],
              "title": "THE RIDE",
              "validation": "That's the one. See it sitting in your driveway — your name on it, your keys in your hand. That's not a fantasy. That's a target. And targets can be hit.",
              "validationSource": "Batch 3 draft lines, interaction-response-lines-drafts-20261118.md (Rob's markup pending; spoken audio not yet recorded)"
            },
            {
              "descriptor": "What you leave behind",
              "gallery": [
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/draft-the-mentor-a-young-person-never-forgets.jpg",
                  "label": "The mentor a young person never forgets",
                  "description": "Somewhere, a kid tells the story of the one person who believed in them — and that person is you.",
                  "clip": null,
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "APPROXIMATE poster: nearest existing gallery photo — this draft choice has no clip/poster of its own yet Poster stored as its own copy (assets/dreamboard/legacy/draft-the-mentor-a-young-person-never-forgets.jpg) of the matched photo so board-link encoding stays unambiguous."
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/draft-feed-the-hungry-in-your-own-city.jpg",
                  "label": "Feed the hungry in your own city",
                  "description": "A standing table where nobody in your town goes hungry — funded by your family, run by your family.",
                  "clip": null,
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "APPROXIMATE poster: nearest existing gallery photo — this draft choice has no clip/poster of its own yet Poster stored as its own copy (assets/dreamboard/legacy/draft-feed-the-hungry-in-your-own-city.jpg) of the matched photo so board-link encoding stays unambiguous."
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/draft-homes-built-by-your-hands-and-your-walle.jpg",
                  "label": "Homes built by your hands and your wallet",
                  "description": "Keys handed to a family who thought they'd never own a home — and your grandkids helped raise the walls.",
                  "clip": null,
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "APPROXIMATE poster: nearest existing gallery photo — this draft choice has no clip/poster of its own yet Poster stored as its own copy (assets/dreamboard/legacy/draft-homes-built-by-your-hands-and-your-walle.jpg) of the matched photo so board-link encoding stays unambiguous."
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/draft-hope-for-families-fighting-cancer.jpg",
                  "label": "Hope for families fighting cancer",
                  "description": "Families in the hardest fight of their lives, helped by a gift your family gave on purpose.",
                  "clip": null,
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "APPROXIMATE poster: nearest existing gallery photo — this draft choice has no clip/poster of its own yet Poster stored as its own copy (assets/dreamboard/legacy/draft-hope-for-families-fighting-cancer.jpg) of the matched photo so board-link encoding stays unambiguous."
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/draft-your-kids-start-life-debt-free.jpg",
                  "label": "Your kids start life debt-free",
                  "description": "No student loans, no credit-card hole, no financial jar — your children start where you had to climb to.",
                  "clip": null,
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "APPROXIMATE poster: nearest existing gallery photo — this draft choice has no clip/poster of its own yet Poster stored as its own copy (assets/dreamboard/legacy/draft-your-kids-start-life-debt-free.jpg) of the matched photo so board-link encoding stays unambiguous."
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/college-paid-for-grandkids.jpg",
                  "label": "College paid for — every grandkid",
                  "description": "Each grandchild opens an acceptance letter knowing the education is already handled — because you handled it.",
                  "clip": "legacy-college-paid-grandkid-4s.mp4",
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "poster extracted from the wired clip (frame at 0.5s)"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/draft-fifty-years-of-marriage-celebrated-big.jpg",
                  "label": "Fifty years of marriage, celebrated big",
                  "description": "A love that lasted, honored by generations — living proof to your grandkids of what's possible.",
                  "clip": null,
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "APPROXIMATE poster: nearest existing gallery photo — this draft choice has no clip/poster of its own yet Poster stored as its own copy (assets/dreamboard/legacy/draft-fifty-years-of-marriage-celebrated-big.jpg) of the matched photo so board-link encoding stays unambiguous."
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/story-grandkids-tell.jpg",
                  "label": "The story your grandkids tell about you",
                  "description": "Long after you're gone, your name means courage, generosity, and faith — the inheritance that never spends down.",
                  "clip": "legacy-story-grandkids-tell-4s.mp4",
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "poster extracted from the wired clip (frame at 0.5s)"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/well-in-africa.jpg",
                  "label": "A well in Africa with your family's name on it",
                  "description": "A village drinking clean water for the first time — and your grandkids knowing exactly why it happened.",
                  "clip": "legacy-well-in-africa-4s.mp4",
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "poster extracted from the wired clip (frame at 0.5s)"
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/draft-pass-the-business-down-stronger.jpg",
                  "label": "Pass the business down, stronger",
                  "description": "Your children and grandchildren running something you built — the values and the work ethic passed down with it.",
                  "clip": null,
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "APPROXIMATE poster: nearest existing gallery photo — this draft choice has no clip/poster of its own yet Poster stored as its own copy (assets/dreamboard/legacy/draft-pass-the-business-down-stronger.jpg) of the matched photo so board-link encoding stays unambiguous."
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/draft-a-safety-net-under-the-whole-family.jpg",
                  "label": "A safety net under the whole family",
                  "description": "When life hits one of yours — a lost job, a diagnosis, a storm — the family doesn't fall, because you built the net.",
                  "clip": null,
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "APPROXIMATE poster: nearest existing gallery photo — this draft choice has no clip/poster of its own yet Poster stored as its own copy (assets/dreamboard/legacy/draft-a-safety-net-under-the-whole-family.jpg) of the matched photo so board-link encoding stays unambiguous."
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/draft-a-family-foundation-that-outlives-you.jpg",
                  "label": "A family foundation that outlives you",
                  "description": "Giving that keeps giving for a hundred years — scholarships, shelters, second chances, with your family's name on the mission.",
                  "clip": null,
                  "source": "dream-choices draft 20261203 (Rob's expanded choices)",
                  "tags": [
                    "draft-choice-20261203"
                  ],
                  "posterNote": "APPROXIMATE poster: nearest existing gallery photo — this draft choice has no clip/poster of its own yet Poster stored as its own copy (assets/dreamboard/legacy/draft-a-family-foundation-that-outlives-you.jpg) of the matched photo so board-link encoding stays unambiguous."
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-01.jpg",
                  "label": "Three generations, one park day",
                  "source": "https://weareinamerica.com/gifts-for-mothers-day-214/",
                  "tags": [
                    "family",
                    "generations",
                    "outdoors"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-02.jpg",
                  "label": "Three generations together smiling",
                  "source": "https://silviadomingo.com/descubre-que-significa-sonar-con-una-familia-ajena-a-la-tuya/",
                  "tags": [
                    "family",
                    "generations"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-03.jpg",
                  "label": "Three generations in the park",
                  "source": "https://www.klimosteo.ru/",
                  "tags": [
                    "family",
                    "generations",
                    "outdoors"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-04.jpg",
                  "label": "Three generations, one table",
                  "source": "https://hcprosonline.com/family-gatherings-with-an-elderly-loved-one/",
                  "tags": [
                    "family",
                    "generations",
                    "dinner"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-05.jpg",
                  "label": "Volunteers sharing food with neighbours",
                  "source": "https://www.ishvenues.uk/how-to-host-a-charity-event-that-makes-a-difference/",
                  "tags": [
                    "volunteers",
                    "service",
                    "food"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-06.jpg",
                  "label": "Serving meals, sharing kindness",
                  "source": "https://www.lubyscs.com/about/testimonials/",
                  "tags": [
                    "volunteers",
                    "service",
                    "food"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-07.jpg",
                  "label": "A mentor who listens first",
                  "source": "https://www.bridgefamilycenter.org/youth-teen-services",
                  "tags": [
                    "mentor",
                    "guidance",
                    "youth"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-08.jpg",
                  "label": "Guidance in the school hallway",
                  "source": "https://www.bostonmagazine.com/sponsor-content/education-insider/",
                  "tags": [
                    "mentor",
                    "guidance",
                    "youth"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-09.jpg",
                  "label": "Mentor guiding a young learner",
                  "source": "https://skillsgapp.com/blog/rules-for-engaging-underrepresented-youth-in-workforce-development-2-of-3",
                  "tags": [
                    "mentor",
                    "guidance",
                    "learning"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-10.jpg",
                  "label": "Passing the business down",
                  "source": "https://www.taxrightaccountants.com.au/tax-finance-news-updates",
                  "tags": [
                    "family",
                    "business",
                    "generations"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-11.jpg",
                  "label": "Proud family, graduation day",
                  "source": "https://typingadventure.com/career-in-health-care/",
                  "tags": [
                    "graduation",
                    "family",
                    "celebration"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-12.jpg",
                  "label": "Graduate surrounded by family pride",
                  "source": "https://www.lovetoknow.com/quotes-quips/special-occasions/thank-you-notes-graduation-gifts",
                  "tags": [
                    "graduation",
                    "family",
                    "celebration"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-13.jpg",
                  "label": "Graduation joy, family close",
                  "source": "https://whitestonefinejewelry.com/blogs/news-events/memorable-gifts-for-graduates",
                  "tags": [
                    "graduation",
                    "family",
                    "celebration"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-14.jpg",
                  "label": "Proud embrace, graduation moment",
                  "source": "https://www.vbjusa.com/focus-sections/law/experts-call-daca-cancellation-detriment-community/?amp",
                  "tags": [
                    "graduation",
                    "family"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-15.jpg",
                  "label": "Father teaching son the craft",
                  "source": "https://rodina247.cz/rodinne-tradice-proc-je-dobre-je-vytvaret-a-jak-zacit/",
                  "tags": [
                    "father",
                    "workshop",
                    "teaching"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-16.jpg",
                  "label": "Hands learning the family trade",
                  "source": "https://demabrico.it/",
                  "tags": [
                    "father",
                    "workshop",
                    "teaching"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-17.jpg",
                  "label": "Big family reunion picnic",
                  "source": "https://francaiseapps.fr/categorie2/page/18/?et_blog",
                  "tags": [
                    "family",
                    "reunion",
                    "outdoors"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-18.jpg",
                  "label": "Planting a tree for tomorrow",
                  "source": "http://www.stanfordecholab.com/blog",
                  "tags": [
                    "family",
                    "planting",
                    "future"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-19.jpg",
                  "label": "Reunion generations at long tables",
                  "source": "http://genealogysstar.blogspot.com/2026/01/what-is-family-genealogical-conundrum.html",
                  "tags": [
                    "family",
                    "reunion",
                    "generations"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-20.jpg",
                  "label": "Volunteers framing a new home",
                  "source": "https://www.habitatqc.org/145.html",
                  "tags": [
                    "volunteers",
                    "building",
                    "community"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-21.jpg",
                  "label": "Building a house, building hope",
                  "source": "https://lubbockhabitat.org/about",
                  "tags": [
                    "volunteers",
                    "building",
                    "community"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-22.jpg",
                  "label": "Volunteers raising the walls",
                  "source": "https://www.wagnerreese.com/blog/wagner-reese-participates-in-habitat-for-humanity/",
                  "tags": [
                    "volunteers",
                    "building",
                    "community"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-23.jpg",
                  "label": "Anniversary cake, decades of love",
                  "source": "https://www.1800.or.kr/sub_01/3120?sst=wr_hit&page=23",
                  "tags": [
                    "anniversary",
                    "couple",
                    "celebration"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-24.jpg",
                  "label": "A lifetime love, family watching",
                  "source": "https://projetonoivinha.com.br/bodas-de-diamante-casal-celebra-75-anos-de-casamento-ao-lado-dos-filhos-netos-e-bisnetos/",
                  "tags": [
                    "anniversary",
                    "couple",
                    "family"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-25.jpg",
                  "label": "Seventy years, honoured together",
                  "source": "https://songdep.com.vn/xuc-dong-khoanh-khac-vo-chong-u90-o-hung-yen-ky-niem-70-nam-ben-nhau-d27439.html",
                  "tags": [
                    "anniversary",
                    "couple",
                    "celebration"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-26.jpg",
                  "label": "Coach teaching young players",
                  "source": "https://unicervantes.edu.co/pregrado/administracion-deportiva/",
                  "tags": [
                    "coach",
                    "mentor",
                    "sports"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-27.jpg",
                  "label": "Coach and players, game plan",
                  "source": "https://www.usf.edu/education/for-students/undergraduate/athletic-coaching-and-physical-activity-leadership.aspx",
                  "tags": [
                    "coach",
                    "mentor",
                    "sports"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-28.jpg",
                  "label": "Holding hands, still smiling",
                  "source": "https://caringene.com/blog/how-to-find-dementia-care-in-kent-wa",
                  "tags": [
                    "couple",
                    "love",
                    "elderly"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-29.jpg",
                  "label": "Community cleanup, everyone pitching in",
                  "source": "https://voluntouring.org/2024/09/20/today-is-world-cleanup-day-2024/",
                  "tags": [
                    "volunteers",
                    "cleanup",
                    "community"
                  ]
                },
                {
                  "file": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/legacy-30.jpg",
                  "label": "Hands held for a lifetime",
                  "source": "http://www.artofit.org/image-gallery/430164201915362197/%D0%9F%D1%80%D0%B0%D0%B2%D0%B0-%D0%B8-%D0%BB%D1%8C%D0%B3%D0%BE%D1%82%D1%8B-%D0%BF%D0%B5%D0%BD%D1%81%D0%B8%D0%BE%D0%BD%D0%B5%D1%80%D0%BE%D0%B2-%D0%BA%D0%BE%D1%82%D0%BE%D1%80%D1%8B%D0%B5-%D0%B7%D0%BD%D0%B0%D1%8E%D1%82-%D0%B4%D0%B0%D0%BB%D0%B5%D0%BA%D0%BE-%D0%BD%D0%B5-%D0%B2%D1%81%D0%B5-%D0%BE-%D0%BD%D0%B8%D1%85-%D1%81%D1%82%D0%B0%D1%80%D0%B0%D1%8E%D1%82%D1%81%D1%8F-%D1%83%D0%BC%D0%BE%D0%BB%D1%87%D0%B0%D1%82%D1%8C/",
                  "tags": [
                    "couple",
                    "love",
                    "elderly"
                  ]
                }
              ],
              "galleryNote": "30 photos in this build; Rob's target is ~50–60 per category — gallery depth grows in the licensing/curation pass.",
              "id": "legacy",
              "title": "THE LEGACY",
              "validation": "What you leave behind. This is the one that outlives all the others — people whose lives are different because you decided to build something. That's a legacy.",
              "validationSource": "Batch 3 draft lines, interaction-response-lines-drafts-20261118.md (Rob's markup pending; spoken audio not yet recorded)",
              "draftChoicesNote": "Final-pass wiring (5 Dec 2026): the 12 expanded draft choices from dream-choices-calendar-vacation-legacy-draft-20261203.md lead this gallery, each with its sayable label + one-line present-tense scene (description). Choices with a produced clip carry it in the clip field (poster = a frame of that clip); choices without one reuse the nearest existing gallery photo as an APPROXIMATE poster (see posterNote) until their own imagery is produced."
            }
          ],
          "completeLine": "Look at that board. That's your life, the way YOU pictured it — not the way the jar says it has to be. Hold that picture. Everything from here on is about making it real.",
          "completeLineSource": "Batch 3 draft board-complete line, interaction-response-lines-drafts-20261118.md",
          "descriptorNote": "Category names adopted by Rob; the one-line descriptors are DRAFT for Rob's markup (per spec).",
          "id": "I-10",
          "instruction": "Pick the photo that feels like yours, upload your own, or type it in your own words.",
          "intro": "So let's do yours.",
          "recap": {
            "questionShort": "the life you pictured on your dream board"
          },
          "remembered": true,
          "subtitle": "PICTURE THE LIFE YOU WANT",
          "textBackNote": "Your board is on its way — and it's saved at this link too.",
          "timing": {
            "mode": "endMinus",
            "secondsBeforeEnd": 0.1
          },
          "title": "THE LIFE I'VE ALWAYS WANTED",
          "titleBlueWord": "LIFE",
          "titleSource": "Settled by Rob, 19 Nov 2026 (replaces the film's 'I DECIDE' placeholder, which is OUT).",
          "type": "dreamboard",
          "typedValidation": "You typed your own — even better. Nobody can dream your dream for you. And if you can picture it clearly enough to write it down, you can build toward it.",
          "audio": {
            "responses": {
              "ride": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i10-ride.mp3",
              "home": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i10-home.mp3",
              "escape": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i10-escape.mp3",
              "calendar": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i10-calendar.mp3",
              "legacy": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i10-legacy.mp3",
              "typed": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i10-typed.mp3"
            },
            "boardComplete": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i10-complete.mp3",
            "audioNote": "Recorded 22 Nov 2026 (TTS avocado_v2:MAI_03) from the Batch 3 DRAFT lines (Rob's markup pending). A category's line plays when its validation first appears; the board-complete line plays when the finished board renders."
          },
          "clipBase": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/clips/",
          "clipNote": "Final load (5 Dec 2026): all 127 manifest-referenced produced clips copied from ~/workspace/your_files/dream-board-clips/ into assets/dreamboard/clips/ (598.9 MB total: homes 16s x30, ride 77, escape 12, calendar 5, legacy 3). Grid renders posters only; a pick's clip plays on the full-screen pick view.",
          "dreamNameClips": {
            "note": "Dream-name spoken validation (bank index, 3 Dec 2026): the s07 dream line is assembled from the viewer's OWN board picks — frag-head + ride clip + frag-mid + home clip (both picks); frag-head + ride clip + frag-tail (ride only); frag-head + home-mid clip + frag-tail (home only); fallback-board (neither). Clips live in assets/dreamname/ (copied from ~/workspace/your_files/dream-name-clips/, mp3). Playback chains the clips' ended events, so the assembled line runs at each clip's REAL duration — never a fixed window; the film stays muted until the chain actually ends (safety cap 9s).",
            "base": "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamname/",
            "fragHead": "frag-head.mp3",
            "fragMid": "frag-mid.mp3",
            "fragTail": "frag-tail.mp3",
            "fallback": "fallback-board.mp3",
            "rideClipTemplate": "ride-{pickId}.mp3",
            "homeClipTemplate": "home-{pickId}.mp3",
            "homeMidClipTemplate": "home-mid-{pickId}.mp3"
          },
          "orderNote": "Category order locked by Rob (3 Dec 2026) and wired 5 Dec 2026: CALENDAR -> THE ESCAPE -> HOME BASE -> THE RIDE -> LEGACY.",
          "audioES": {
            "responses": {
              "ride": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i10-ride.mp3",
              "home": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i10-home.mp3",
              "escape": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i10-escape.mp3",
              "calendar": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i10-calendar.mp3",
              "legacy": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i10-legacy.mp3",
              "typed": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i10-typed.mp3"
            },
            "boardComplete": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i10-complete.mp3"
          },
          "textES": {
            "title": "LA VIDA QUE SIEMPRE QUISE",
            "titleBlueWord": "VIDA",
            "subtitle": "IMAGINA LA VIDA QUE QUIERES",
            "intro": "Ahora hagamos el tuyo.",
            "instruction": "Elige la foto que más te represente, sube una propia o escríbelo con tus propias palabras.",
            "completeLine": "Esa es la vida que vas a crear. Quédate con esa imagen. Todo lo que viene después es cómo la construimos.",
            "typedValidation": "Lo escribiste con tus propias palabras. Eso importa. Quédate con esa imagen.",
            "textBackNote": "Tu tablero va en camino — y también quedó guardado en este enlace.",
            "recapQuestionShort": "la vida que imaginaste en tu tablero de sueños",
            "categories": {
              "calendar": {
                "title": "EL CALENDARIO",
                "descriptor": "Cómo se ven tus días",
                "validation": "Tu día ideal, capturado. Esto es lo que el tiempo libre de verdad se siente.",
                "labels": {
                  "Never miss a game again": "No perderte un partido nunca más",
                  "First one there when family calls": "El primero en llegar cuando la familia llama",
                  "School pickup, every single day": "Recogerlos de la escuela, todos los días",
                  "Coach the team yourself": "Entrenar al equipo tú mismo",
                  "There for every birthday": "Presente en cada cumpleaños",
                  "Grandkids get you any day they ask": "Tus nietos te tienen el día que pidan",
                  "Date night on a Wednesday": "Noche de cita un miércoles",
                  "Slow mornings, coffee on the porch": "Mañanas sin prisa, café en el porche",
                  "A Tuesday that feels like Saturday": "Un martes que se siente como sábado",
                  "Four-day weekends, all year long": "Fines de semana de cuatro días, todo el año",
                  "Retire to your purpose, not from your job": "Jubilarte hacia tu propósito, no de tu trabajo",
                  "Work because you want to, not because you have to": "Trabajar porque quieres, no porque tienes que hacerlo",
                  "Slow family breakfast": "Desayuno familiar sin prisa",
                  "Dad coaching soccer": "Papá entrenando fútbol",
                  "Date night laughter": "Risas en una noche de cita",
                  "Dinner for two": "Cena para dos",
                  "Coffee and laptop mornings": "Mañanas de café y laptop",
                  "Relaxed home office": "Oficina en casa, sin estrés",
                  "Family game night": "Noche de juegos en familia",
                  "Board games together": "Juegos de mesa juntos",
                  "Gardening in the backyard": "Jardinería en el patio",
                  "Hands in the garden": "Manos en el jardín",
                  "Porch reading and coffee": "Lectura y café en el porche",
                  "Sunrise coffee on the deck": "Café al amanecer en la terraza",
                  "Picnic in the park": "Picnic en el parque",
                  "Blanket picnic lunch": "Almuerzo de picnic en una manta",
                  "Serving at community events": "Servir en eventos de la comunidad",
                  "Volunteering together": "Voluntariado juntos",
                  "Hiking the trail together": "Senderismo juntos",
                  "Cooking together in the kitchen": "Cocinar juntos en la cocina",
                  "Morning workout at home": "Ejercicio matutino en casa",
                  "Home workout energy": "Energía de ejercicio en casa",
                  "Guitar time at home": "Tiempo de guitarra en casa",
                  "Music in the living room": "Música en la sala",
                  "Sprinkler fun in the backyard": "Diversión con la manguera en el patio",
                  "Family bike ride": "Paseo en bicicleta en familia",
                  "Camping morning breakfast": "Desayuno de campamento por la mañana",
                  "Breakfast at the campsite": "Desayuno en el campamento",
                  "Painting for the joy of it": "Pintar por el gusto de pintar",
                  "Bike ride in the park": "Paseo en bicicleta en el parque",
                  "Golden hour dog walk": "Paseo con el perro a la hora dorada",
                  "Fishing with the kids": "Pescar con los niños"
                },
                "descriptions": {
                  "Never miss a game again": "Primera fila en cada partido, cada recital, cada obra escolar: no los mejores momentos en el teléfono de otro.",
                  "First one there when family calls": "Cuando tus hijos o tus papás te necesitan, llegas en menos de una hora: no después de rogar por el día libre.",
                  "School pickup, every single day": "Tu cara es la que tus hijos buscan cuando suena la campana: todos los días, no solo los días que pudiste escapar.",
                  "Coach the team yourself": "Tu nombre en la lista como entrenador principal: cada práctica, cada partido, temporada tras temporada.",
                  "There for every birthday": "Cada vela, cada fiesta, cada logro: en la sala en persona, no en una videollamada desde el trabajo.",
                  "Grandkids get you any day they ask": "Nada de visitas programadas dos veces al año: tus nietos tienen a su abuelo y a su abuela un martes cualquiera, porque sí.",
                  "Date night on a Wednesday": "Mitad de semana, mitad del día si quieres: porque ahora el calendario te obedece a ti.",
                  "Slow mornings, coffee on the porch": "Sale el sol, nadie tiene prisa, y el desayuno dura exactamente lo que tiene que durar.",
                  "A Tuesday that feels like Saturday": "Sin alarma, sin tráfico, sin pedir permiso: una mañana de semana que les pertenece a ti y a tu familia.",
                  "Four-day weekends, all year long": "Un fin de semana largo ya no es una excepción de día festivo: es simplemente como están hechas tus semanas.",
                  "Retire to your purpose, not from your job": "Tus años más fuertes dedicados a lo que fuiste creado: mentorear, servir, construir; no solo cobrar un cheque hasta que ya no puedas.",
                  "Work because you want to, not because you have to": "Proyectos que eliges, horarios que tú pones: un trabajo que se siente como un llamado en lugar de una jaula."
                }
              },
              "escape": {
                "title": "LA ESCAPADA",
                "descriptor": "Los viajes que haces",
                "validation": "Esa es tu escapada. Imagínala reservada, pagada, en el calendario.",
                "labels": {
                  "A beach week with the grandkids": "Una semana en la playa con los nietos",
                  "Take your parents on the trip they never took": "Llevar a tus papás al viaje que nunca hicieron",
                  "A missions trip that changes you": "Un viaje de misiones que te cambia",
                  "Say yes when friends say \"come with us\"": "Decir que sí cuando tus amigos digan: ven con nosotros",
                  "Christmas somewhere warm": "Navidad en un lugar cálido",
                  "Paris with the one you love": "París con la persona que amas",
                  "A road trip with no return date": "Un viaje por carretera sin fecha de regreso",
                  "Safari at sunrise": "Safari al amanecer",
                  "See it while you're young enough to climb it": "Verlo mientras aún puedes escalarlo",
                  "The cruise you always talked about": "El crucero del que siempre hablaste",
                  "Back to where your family came from": "Volver al lugar de donde viene tu familia",
                  "A cabin in the mountains, phone off": "Una cabaña en las montañas, teléfono apagado",
                  "Tropical beach escape": "Escapada a una playa tropical",
                  "Hawaii coastline": "Costa de Hawái",
                  "Caribbean island beach": "Playa en una isla del Caribe",
                  "Paris, Eiffel Tower": "París, Torre Eiffel",
                  "Amalfi Coast, Italy": "Costa de Amalfi, Italia",
                  "Mountain ski resort": "Estación de esquí en la montaña",
                  "RV road trip": "Viaje por carretera en casa rodante",
                  "African safari elephants": "Safari africano con elefantes",
                  "Grand Canyon vista": "Vista del Gran Cañón",
                  "Santorini, Greece": "Santorini, Grecia",
                  "Balloons over Cappadocia": "Globos sobre Capadocia",
                  "Northern lights": "Auroras boreales",
                  "Japan cherry blossoms": "Cerezos en flor en Japón",
                  "Swiss Alps by train": "Los Alpes suizos en tren",
                  "Desert dunes at sunset": "Dunas del desierto al atardecer",
                  "New York City trip": "Viaje a Nueva York",
                  "Ireland green coast": "La costa verde de Irlanda",
                  "Bali temple jungle": "Templo en la selva de Bali",
                  "Rome, Colosseum": "Roma, el Coliseo",
                  "Lake boating at sunset": "Paseo en bote por el lago al atardecer",
                  "Beach resort escape": "Escapada a un resort de playa",
                  "Mountain cabin lake": "Cabaña junto al lago en la montaña",
                  "Hawaii waterfall": "Cascada en Hawái",
                  "Cruise ship aerial": "Crucero visto desde el aire",
                  "Tropical island paradise": "Paraíso en una isla tropical",
                  "Boating in Montana": "Navegando en Montana",
                  "Balloons over valley": "Globos sobre el valle",
                  "Grand Canyon panorama": "Panorama del Gran Cañón",
                  "Safari elephants herd": "Manada de elefantes en safari",
                  "Ireland lighthouse coast": "Costa de Irlanda con faro",
                  "Cappadocia balloons sunrise": "Globos de Capadocia al amanecer",
                  "Cruise deck at sunset": "Cubierta de crucero al atardecer"
                },
                "descriptions": {
                  "A beach week with the grandkids": "Una semana entera en la arena con cada nieto: tú pagas la cuenta y disfrutas cada minuto.",
                  "Take your parents on the trip they never took": "Las vacaciones que mamá y papá siempre pospusieron: devueltas por ti, mientras aún hay tiempo.",
                  "A missions trip that changes you": "Construir, servir y alimentar a personas al otro lado del mundo: y volver a casa siendo otra persona.",
                  "Say yes when friends say \"come with us\"": "Sin revisar el presupuesto, sin rogar por días de vacaciones: solo sí, maletas listas, vas.",
                  "Christmas somewhere warm": "Arena en lugar de nieve, toda la familia junta: unas fiestas de las que nadie tiene que recuperarse.",
                  "Paris with the one you love": "Café bajo la Torre Eiffel con la persona a la que se lo has prometido por veinte años.",
                  "A road trip with no return date": "La casa rodante cargada, el mapa abierto, y ningún lugar donde tengas que estar el lunes.",
                  "Safari at sunrise": "Elefantes en el horizonte y tu familia justo a tu lado: viendo el mundo tal como fue creado.",
                  "See it while you're young enough to climb it": "El cañón recorrido, el arrecife nadado, las ruinas escaladas: ahora, mientras tus rodillas aún dicen que sí.",
                  "The cruise you always talked about": "Tú y tu pareja en cubierta al atardecer: el viaje que siempre fue «algún día» por fin está en el calendario.",
                  "Back to where your family came from": "Caminar las calles de la tierra de tus ancestros, mostrando a tus hijos el suelo donde empezó la historia de tu familia.",
                  "A cabin in the mountains, phone off": "Una semana donde el sonido más fuerte es el lago, y nadie puede localizarte excepto tu familia."
                }
              },
              "home": {
                "title": "TU BASE",
                "descriptor": "Donde vives",
                "validation": "Esa es tu base. Imagínate despertando ahí.",
                "labels": {
                  "Mountain cabin": "Cabaña en la montaña",
                  "Alpine mountain house": "Casa alpina en la montaña",
                  "Lake house at sunset": "Casa junto al lago al atardecer",
                  "Luxury lakefront home": "Casa de lujo frente al lago",
                  "Oceanfront beach house": "Casa frente al mar",
                  "Coastal beach house": "Casa costera en la playa",
                  "Modern farmhouse": "Granja moderna",
                  "White farmhouse with porch": "Granja blanca con porche",
                  "Log home in the mountains": "Casa de troncos en las montañas",
                  "Mediterranean villa": "Villa mediterránea",
                  "Luxury home at twilight": "Casa de lujo al anochecer",
                  "Luxury home with pool": "Casa de lujo con piscina",
                  "Ski chalet in snow": "Chalet de esquí en la nieve",
                  "Ski chalet at dusk": "Chalet de esquí al atardecer",
                  "Ranch house at sunset": "Casa de rancho al atardecer",
                  "Ranch homestead at dusk": "Rancho al anochecer",
                  "Desert modern home": "Casa moderna en el desierto",
                  "Desert home at dusk": "Casa del desierto al atardecer",
                  "Penthouse city view": "Penthouse con vista a la ciudad",
                  "Penthouse at dusk": "Penthouse al atardecer",
                  "Country farmhouse retreat": "Retiro campestre",
                  "Colonial home in autumn": "Casa colonial en otoño",
                  "Classic colonial home": "Casa colonial clásica",
                  "Tiny A-frame overlook": "Cabaña pequeña con mirador",
                  "Rustic A-frame cabin": "Cabaña rústica",
                  "Craftsman home with porch": "Casa artesanal con porche",
                  "Craftsman bungalow": "Bungaló artesanal",
                  "Stone cottage garden": "Cabaña de piedra con jardín",
                  "Cotswold stone cottage": "Cabaña de piedra estilo Cotswold",
                  "Dream home at dusk": "La casa de tus sueños al atardecer"
                }
              },
              "ride": {
                "title": "EL AUTO",
                "descriptor": "El auto en tu entrada",
                "validation": "Ese es tu auto. Imagínate al volante.",
                "labels": {}
              },
              "legacy": {
                "title": "EL LEGADO",
                "descriptor": "Lo que dejas atrás",
                "validation": "Ese es tu legado. La historia que tu familia contará.",
                "labels": {
                  "The mentor a young person never forgets": "El mentor que un joven nunca olvida",
                  "Feed the hungry in your own city": "Alimentar a los hambrientos en tu propia ciudad",
                  "Homes built by your hands and your wallet": "Casas construidas con tus manos y tu bolsillo",
                  "Hope for families fighting cancer": "Esperanza para familias que luchan contra el cáncer",
                  "Your kids start life debt-free": "Tus hijos empiezan la vida sin deudas",
                  "College paid for — every grandkid": "Universidad pagada: cada nieto",
                  "Fifty years of marriage, celebrated big": "Cincuenta años de matrimonio, celebrados en grande",
                  "The story your grandkids tell about you": "La historia que tus nietos cuentan de ti",
                  "A well in Africa with your family's name on it": "Un pozo en África con el nombre de tu familia",
                  "Pass the business down, stronger": "Pasar el negocio, más fuerte",
                  "A safety net under the whole family": "Una red de seguridad bajo toda la familia",
                  "A family foundation that outlives you": "Una fundación familiar que te sobrevive",
                  "Three generations, one park day": "Tres generaciones, un día en el parque",
                  "Three generations together smiling": "Tres generaciones juntas, sonriendo",
                  "Three generations in the park": "Tres generaciones en el parque",
                  "Three generations, one table": "Tres generaciones, una mesa",
                  "Volunteers sharing food with neighbours": "Voluntarios compartiendo comida con los vecinos",
                  "Serving meals, sharing kindness": "Servir comidas, compartir bondad",
                  "A mentor who listens first": "Un mentor que primero escucha",
                  "Guidance in the school hallway": "Guía en el pasillo de la escuela",
                  "Mentor guiding a young learner": "Mentor guiando a un joven estudiante",
                  "Passing the business down": "Pasar el negocio a la siguiente generación",
                  "Proud family, graduation day": "Familia orgullosa, día de graduación",
                  "Graduate surrounded by family pride": "Graduado rodeado del orgullo familiar",
                  "Graduation joy, family close": "Alegría de graduación, la familia cerca",
                  "Proud embrace, graduation moment": "Abrazo orgulloso, momento de graduación",
                  "Father teaching son the craft": "Padre enseñando el oficio a su hijo",
                  "Hands learning the family trade": "Manos aprendiendo el oficio familiar",
                  "Big family reunion picnic": "Gran picnic de reunión familiar",
                  "Planting a tree for tomorrow": "Plantar un árbol para el mañana",
                  "Reunion generations at long tables": "Generaciones reunidas en mesas largas",
                  "Volunteers framing a new home": "Voluntarios levantando la estructura de una casa",
                  "Building a house, building hope": "Construir una casa, construir esperanza",
                  "Volunteers raising the walls": "Voluntarios levantando las paredes",
                  "Anniversary cake, decades of love": "Pastel de aniversario, décadas de amor",
                  "A lifetime love, family watching": "Un amor de toda la vida, la familia mirando",
                  "Seventy years, honoured together": "Setenta años, honrados juntos",
                  "Coach teaching young players": "Entrenador enseñando a jugadores jóvenes",
                  "Coach and players, game plan": "Entrenador y jugadores, plan de juego",
                  "Holding hands, still smiling": "Tomados de la mano, todavía sonriendo",
                  "Community cleanup, everyone pitching in": "Limpieza comunitaria, todos ayudando",
                  "Hands held for a lifetime": "Manos tomadas por toda una vida"
                },
                "descriptions": {
                  "The mentor a young person never forgets": "En algún lugar, un muchacho cuenta la historia de la única persona que creyó en él: y esa persona eres tú.",
                  "Feed the hungry in your own city": "Una mesa permanente donde nadie en tu pueblo pasa hambre: financiada por tu familia, dirigida por tu familia.",
                  "Homes built by your hands and your wallet": "Llaves entregadas a una familia que pensó que nunca tendría casa: y tus nietos ayudaron a levantar las paredes.",
                  "Hope for families fighting cancer": "Familias en la lucha más dura de sus vidas, ayudadas por un regalo que tu familia dio a propósito.",
                  "Your kids start life debt-free": "Sin préstamos estudiantiles, sin hoyo de tarjetas de crédito, sin frasco financiero: tus hijos empiezan donde tú tuviste que escalar.",
                  "College paid for — every grandkid": "Cada nieto abre una carta de aceptación sabiendo que la educación ya está cubierta: porque tú la cubriste.",
                  "Fifty years of marriage, celebrated big": "Un amor que duró, honrado por generaciones: prueba viva para tus nietos de lo que es posible.",
                  "The story your grandkids tell about you": "Mucho después de que te hayas ido, tu nombre significa valentía, generosidad y fe: la herencia que nunca se gasta.",
                  "A well in Africa with your family's name on it": "Una aldea tomando agua limpia por primera vez: y tus nietos sabiendo exactamente por qué sucedió.",
                  "Pass the business down, stronger": "Tus hijos y nietos dirigiendo algo que construiste: los valores y la ética de trabajo pasados junto con él.",
                  "A safety net under the whole family": "Cuando la vida golpea a uno de los tuyos: un trabajo perdido, un diagnóstico, una tormenta; la familia no cae, porque tú construiste la red.",
                  "A family foundation that outlives you": "Una generosidad que sigue dando por cien años: becas, refugios, segundas oportunidades, con el nombre de tu familia en la misión."
                }
              }
            },
            "subcategories": {
              "sports": "Autos deportivos",
              "luxury-suvs": "SUV de lujo",
              "trucks": "Camionetas",
              "classics": "Autos clásicos",
              "convertibles": "Convertibles",
              "motorcycles": "Motocicletas",
              "family": "Vehículos familiares",
              "offroad": "Vehículos todoterreno",
              "muscle": "Muscle cars",
              "electric": "Autos eléctricos",
              "rvs": "Casas rodantes y campers",
              "boats-aviation": "Botes y aviación"
            }
          }
        }
      ],
      "duration": 151.233,
      "filePortrait": "portrait/s04-portrait-listeningfix-20261219.mp4"
    },
    {
      "id": "s05",
      "n": 5,
      "title": "Step 3 — Wealth Building",
      "titleES": "Paso 3 — Construcción de Riqueza",
      "file": "s05-brollpass-20261220.mp4",
      "fileES": "es/s05-orrinfreeze-20261215.mp4",
      "filmRange": "10:44.4-14:34.4",
      "interactions": [],
      "duration": 229.967,
      "filePortrait": "portrait/s05-portrait-brollpass-20261220.mp4"
    },
    {
      "id": "s06",
      "n": 6,
      "title": "The System at Work",
      "titleES": "El sistema en acción",
      "file": "s06-brollpass-20261220.mp4",
      "fileCA": "s06-ca-dissolvefill-20261216.mp4",
      "fileES": "es/s06-dissolvefix-20261216.mp4",
      "filmRange": "14:34.4-16:22.5",
      "interactions": [],
      "duration": 108.099,
      "filePortrait": "portrait/s06-portrait-brollpass-20261220.mp4"
    },
    {
      "id": "s07",
      "n": 7,
      "title": "The Choice",
      "titleES": "La elección",
      "file": "s07-landscape-v15-brollpass-20261220.mp4",
      "fileCA": "s07-ca-montagerelift-20261229.mp4",
      "fileES": "es/s07-es-montagerelift-20261229.mp4",
      "filmRange": "16:22.5-20:52.0",
      "interactions": [
        {
          "id": "I-11",
          "type": "fork",
          "capture": "fork_choice",
          "remembered": true,
          "timing": {
            "mode": "at",
            "atSeconds": 275.67
          },
          "timingES": {
            "mode": "at",
            "atSeconds": 269.11
          },
          "timingNote": "FINAL FILM (5 Dec 2026): the fork question completes at s07-local 257.56s (film 1257.08); Chris's benediction follows in the same file at s07-local 258.24-266.0, then the music tail and motto end card. STAGING V5 RETIME (15 Dec 2026, Rob's ruling): the portrait cut's closing passage gains a 2.5s dream-slides runway before the fork question and a 0.35s beat after it — the question ('Which way do you go?', now 258.85-260.29 in the v5 portrait file) plays WHOLE and the fork pause at 260.60 lands after the word's full decay (~260.50, bed level) and before Chris's benediction (260.90); the v4 pause at 257.56 cut the word 'go' mid-tail. Portrait file is 269.27s. RED resumes s07 and its end lands on the enrollment screen (finish() red branch) - the old s08 tail section is gone. BLUE -> blue readback -> recap/FAQ as before.",
          "timingESNote": "ES FIX SWAP (9 Dec 2026): on Spanish links the fork fires at the Spanish cut's own beat. In es-s07-v3 the fork question «¿Qué píldora tomas?» completes at 269.111s (the section's subtitle/ASR timings, cues 90-91) and Chris's benediction follows at 269.371-277.771 in the 278.655s file — the old absolute 257.56 (tuned to the English 266.6s cut) fired ~11.5s before the question even finished, ~21s before the equivalent story beat. player.js timingFor() takes timingES on lang=ES links only; English behavior is unchanged frame-for-frame.",
          "question": "So it comes down to one choice. Which way do you go?",
          "options": [
            {
              "id": "blue",
              "label": "NOT QUITE READY YET",
              "sub": "Answers first, then decide",
              "side": "left"
            },
            {
              "id": "red",
              "label": "HOLD MY SPOT — LET'S GO",
              "sub": "Take your power back, starting today",
              "side": "right",
              "accent": "red"
            }
          ],
          "blueValidation": "No problem at all. Most people have a few more questions before they're ready to get started.\n\nReach back out to {inviter}. They can answer your questions, and they can introduce you to one of the top leaders they're working with.\n\nAlso check out our FAQ section. It has answers to just about every question you could ever think of.\n\nJust don't wait too long. While you're waiting, your spot doesn't hold — and we don't want you to miss out.",
          "blueAudio": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i11-blue-notyet-20261219.mp3",
          "blueAudioNote": "B112 (19 Dec 2026; shipped live in the B120 staged-batch ship, 20 Dec 2026): re-rendered to Rob's new NO-path copy in the house narrator voice (avocado_v2:MAI_03, /opt/hatch/bin/tts), ASR-verified word-for-word. The spoken clip carries the generic stand-in ('the person who sent you this') in the inviter slot, the same phrase the written box shows when a link carries no inviter; on named links the written box substitutes the inviter's display name. The live i11-blue.mp3 is untouched.",
          "redValidation": "Smart move — let’s lock in your spot. {inviterFirst} has already been notified and has your recap ready to help you get started smoothly. Complete your setup below, and expect a quick call or text from {inviterFirst} to welcome you aboard and answer any quick questions.",
          "redNote": "RED PATH NOTE (final film, 5 Dec 2026): the redValidation text box is TEXT ONLY - the film's own spoken red response plays in the s07 tail immediately after a red tap (Chris's benediction, s07-local 258.24-266.0, then the music tail and motto end card), so no spoken duplicate is rendered. The box sits on the ENROLLMENT screen, which follows when s07 ends.",
          "recap": {
            "questionShort": "which way did you go"
          },
          "blueAudioES": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i11-blue.mp3",
          "textES": {
            "question": "Todo se reduce a una sola elección. ¿Qué camino tomas?",
            "options": {
              "blue": {
                "label": "TODAVÍA NO — VOY A ESPERAR Y APRENDER MÁS",
                "sub": "Primero las respuestas, después decido"
              },
              "red": {
                "label": "APARTA MI LUGAR — ¡VAMOS!",
                "sub": "Recupera tu poder, desde hoy"
              }
            },
            "blueValidation": "No hay problema. Tu lugar no está apartado, y la tapa sigue puesta — pero tienes el resumen, las respuestas y a la persona que te compartió esto. Cuando estés listo, sabes dónde encontrarlo.",
            "redValidation": "Buena elección. Acabas de apartar tu lugar. Este es tu primer paso para salir del frasco.",
            "recapQuestionShort": "qué camino tomaste"
          },
          "timingLandscape": {
            "mode": "at",
            "atSeconds": 272.97
          }
        }
      ],
      "duration": 284.3,
      "filePortrait": "portrait/s07-portrait-v15-brollpass-20261220.mp4",
      "buildNote": "B120 (20 Dec 2026): the staged Section 7 v14 batch ships live on Rob's staging watch verdict (20 Dec: 'ready to ship... a few small edits but nothing structurally'). EN base films = the v14 cuts (landscape s07-landscape-v14-base-20261218.mp4, portrait portrait/s07-portrait-v14-base-20261218.mp4, duration 284.3): new Aria Dream Board introduction, Rob's near-close callbacks, Section 7 music rebuilt as one continuous bed, plus the 17 Dec low-end (drone) fix carried in the v14 lineage. Personalization by FILE SELECTION in both orientations: variantsPortrait (9 v14 films) and variantsLandscape (9 v14 films, new in B111) with insertShift {at 52.3333, delta 15.0667} declared on the section and both variant tables — the B115 beat-timing fix rides with the films (every s07 chip beat at/after the 52.3333 insertion gains 15.0667s; calc-price window verified 102-118s on the served player). Fork timing: timing {at 275.67} (portrait/base), timingLandscape {at 272.97}; the B110 timingPortrait/timingPortraitNote (tuned for the retired v12/v13 portrait films) are removed — the v14 portrait films run the base timing translated by the latched variant offsets, exactly as staged. B112 close redesign is in: the fork NO side is now badge 'NOT YET - I HAVE A FEW MORE QUESTIONS', button 'NOT QUITE READY YET', Rob's warm no-shame validation (inviter + FAQ + fear of loss, with the player's FAQ door) and the re-rendered blue audio (i11-blue-notyet-20261219.mp3 on the media worker); the YES side is byte-identical to B110. CA and ES Section 7 are NOT part of the v14 batch and keep their live B103 montage re-lift films and B105 Spanish fork text, exactly as before. player.js/player.css/index.html = the staging builds (B111-B116 player work + Randy fixes) in the same ship — see the top-level buildNote.",
      "insertShift": {
        "at": 52.3333,
        "delta": 15.0667
      },
      "variantsPortrait": {
        "insertShift": {
          "at": 52.3333,
          "delta": 15.0667
        },
        "note": "S07 variant films (17 Dec 2026, staging): personalization by FILE SELECTION, replacing the runtime clip-swap recap (belief swap / low-numbers swap / average skip / hook tie-back). Complete portrait films with the recap baked in: belief (Y = yes_i_do / N = not_anymore / A = no stored answer) x numbers (L = low branch / S = standard below the average, also the skipped-calculator typical path / H = at-or-above the average, average passage cut). The player computes the key before the section starts and loads the matching film as the section source; no mid-playback element swaps remain in the recap path. belief/numbers values are the chip-window and fork-timing shifts vs the base film, in seconds (N +58 frames, A -71 frames, L +469 frames, H -133 frames at 30fps). The hook tie-back is retired on the variant path only (its lines are unapproved draft wording; the I-00 answer still prints in the answers roll). Landscape / ES / CA keep the previous mechanism until Rob approves the variant build for promotion. | B111 v14 (18 Dec 2026): films rebuilt with Rob's new near-close lines before the asset beat and a from-scratch music bed; beat shifts unchanged (the insertion is common to every variant).",
        "belief": {
          "Y": 0,
          "N": 1.933333,
          "A": -2.366667
        },
        "numbers": {
          "L": 15.633333,
          "S": 0,
          "H": -4.433333,
          "T": 0
        },
        "files": {
          "Y-S": "portrait/s07-portrait-v15-var-y-s-20261220.mp4",
          "Y-H": "portrait/s07-portrait-v15-var-y-h-20261220.mp4",
          "Y-L": "portrait/s07-portrait-v15-var-y-l-20261220.mp4",
          "N-S": "portrait/s07-portrait-v15-var-n-s-20261220.mp4",
          "N-H": "portrait/s07-portrait-v15-var-n-h-20261220.mp4",
          "N-L": "portrait/s07-portrait-v15-var-n-l-20261220.mp4",
          "A-S": "portrait/s07-portrait-v15-var-a-s-20261220.mp4",
          "A-H": "portrait/s07-portrait-v15-var-a-h-20261220.mp4",
          "A-L": "portrait/s07-portrait-v15-var-a-l-20261220.mp4"
        }
      },
      "variantsLandscape": {
        "insertShift": {
          "at": 52.3333,
          "delta": 15.0667
        },
        "note": "B111 (staging, 18 Dec 2026): landscape file-selection variants, mirroring variantsPortrait — the runtime swaps are stood down on the landscape path too, so the music runs unbroken through every choice path.",
        "belief": {
          "Y": 0,
          "N": 1.933333,
          "A": -2.366667
        },
        "numbers": {
          "L": 15.633333,
          "S": 0,
          "H": -4.433333,
          "T": 0
        },
        "files": {
          "Y-S": "s07-landscape-v15-var-y-s-20261220.mp4",
          "Y-H": "s07-landscape-v15-var-y-h-20261220.mp4",
          "Y-L": "s07-landscape-v15-var-y-l-20261220.mp4",
          "N-S": "s07-landscape-v15-var-n-s-20261220.mp4",
          "N-H": "s07-landscape-v15-var-n-h-20261220.mp4",
          "N-L": "s07-landscape-v15-var-n-l-20261220.mp4",
          "A-S": "s07-landscape-v15-var-a-s-20261220.mp4",
          "A-H": "s07-landscape-v15-var-a-h-20261220.mp4",
          "A-L": "s07-landscape-v15-var-a-l-20261220.mp4"
        }
      }
    }
  ],
  "personalization": {
    "note": "Demo personalization (D2) - demo word map section 10.1 (Rob, 25 Nov 2026). The film media carries the modeled Maria / Rob render; this is the player's text layer, resolved live from the share-link data: {name} = the prospect's name (?name=), {inviter} = the inviter as the link carries it (?ref=, the same value the start screen shows as 'Invited by' / 'Shared by').",
    "demoPassage": {
      "namedOpening": "Look at what you're experiencing right now. {name}, this presentation was built around you.",
      "blankNameOpening": "Look at what you're experiencing right now. This presentation was built around you.",
      "inviterSentence": "{inviter} shared it with you — but {inviter} isn't doing the presenting. I am.",
      "rest": "Your name is in it. Your answers shaped it. Nobody is a nameless prospect. And when you share this with someone you care about, the system does the exact same thing for them.",
      "fallbackNote": "Blank-{name} fallback (word map 10.1, recorded for the player build): when the prospect name is blank the passage opens with blankNameOpening and continues with the inviter sentence and the rest, unchanged. When the inviter is also blank (a generic, unshared load), the inviter sentence is omitted - 10.1 does not cover that case; no wording was invented for it."
    },
    "nameOverlays": {
      "note": "s06 'Maria' overlay (final film, 5 Dec 2026; CORRECTED later 5 Dec after Rob's live catch): this block owns ONLY the Activity header. Frame-measured on the shipped s06 media: the Activity shot runs 19.90-30.20 in the v2 media (22.7-43.2 in the v1 media; mosaic before, stacking scene after), the phone framing never moves inside it, and the baked 'Maria' sits at x 52.9-59.9% / y 8.6-12.8% of frame. The contacts-list and contact-page screens are covered by the player's hard-coded B28 beats (demo-list-1/2, demo-contact-1 - verified live), so the earlier maria-list / maria-contact manifest windows are retired: they never actually rendered (the manifest chip builder called a helper out of scope and failed silently - fixed in player.js), and reviving them would double-paint over the working beats. The earlier activity window (21.5-46.5) was also wrong for the final film: it started over the dream mosaic and ran past the shot into the stacking scene. CORRECTED 6 Dec 2026 (s06 v6 demo rebuild): the Activity picture in s06-final-v6 runs 19.700-28.767 (frames 591-862), so the window now reads 19.700-28.767; the 19.9-30.2 window was the v5 timing and overhung the picture by 1.47s, painting the name chip onto the navy figure animation.",
      "provisional": false,
      "section": "s06",
      "windows": [
        {
          "id": "maria-activity",
          "aspect": "landscape",
          "from": 19.7,
          "to": 28.767,
          "chips": [
            {
              "x": 52.7,
              "y": 8.2,
              "w": 10.1,
              "h": 5.0,
              "bg": "linear-gradient(90deg, #2863ED 0%, #2256DB 100%)",
              "color": "#FFFFFF",
              "fs": 4.2,
              "weight": 800,
              "pad": 0.3,
              "maxChars": 7,
              "textFrom": "viewerFirstName"
            }
          ]
        },
        {
          "id": "maria-activity-p",
          "aspect": "portrait",
          "from": 19.7,
          "to": 28.767,
          "chips": [
            {
              "x": 61.85,
              "y": 7.73,
              "w": 27.0,
              "h": 6.3,
              "bg": "linear-gradient(180deg, #2566E5 0%, #215EDC 100%)",
              "color": "#FFFFFF",
              "fs": 4.69,
              "weight": 800,
              "pad": 1.1,
              "maxChars": 7,
              "textFrom": "viewerFirstName"
            }
          ]
        }
      ]
    },
    "senderSwap": {
      "note": "s03 sender-line swap (CORRECTED 5 Dec 2026, ASR of s03-final.mp4, /tmp/s03-words.json): the film BAKES the name 'Rob' - \"That's why Rob sent you this link.\" (That's 104.06-104.58, why 104.58-104.84, Rob 104.84-105.20, sent 105.20-105.44). ref=rob (the baked name) needs NO swap. A ref with an Aria name clip swaps ONLY the word 'Rob': mute 104.82-105.22, play sender-<ref>-aria.mp3 at 104.82; a clip that overruns the 0.40s window finishes over the resumed film audio (never truncated, never muting 'why'/'sent'). A ref with no name clip uses sender-generic-aria.mp3 (the full line) over the whole-line mute 104.04-106.08 when that clip exists; otherwise the film audio is left untouched.",
      "active": true,
      "provisional": false,
      "section": "s03",
      "bakedRef": "rob",
      "window": {
        "muteStart": 105.82,
        "clipAt": 105.82,
        "muteEnd": 106.22
      },
      "clipBase": "https://thewayout-media.thewayoutlife.workers.dev/assets/sender/",
      "clipTemplate": "sender-{ref}-aria-v2.mp3",
      "nameRefs": [
        "randy",
        "andrew",
        "michael"
      ],
      "genericWindow": {
        "muteStart": 105.04,
        "clipAt": 105.04,
        "muteEnd": 107.08
      },
      "genericClip": "sender-generic-aria.mp3",
      "fallbackClip": null,
      "ariaActivatedNote": "Aria sender clips landed 5 Dec 2026 (audio agent): nameRefs + genericClip set; rob is bakedRef (no swap).",
      "genericClipES": "sender-generic-aria-es.mp3",
      "esWindow": {
        "muteStart": 116.88,
        "clipAt": 116.88,
        "muteEnd": 120.26
      },
      "esNote": "ES ship (8 Dec 2026): the Spanish S03 bakes «Es por eso que Rob te envió este enlace» (ASR-measured window in es-s03-v2-20261208.mp4); on a Spanish link every non-Rob ref takes the Spanish generic line (sender-generic-aria-es.mp3, Aria render, Kevin's ask 8 Dec 22:15) over that window. Window measured on v2; the Kevin fix pass rebuilds S03 as es-s03-v3 with narration untouched — re-verify the window on v3 when it lands."
    },
    "recapSwap": {
      "note": "s07 recap LOW-RESULT swap (Rob, 6 Dec 2026, late — from Dawson's test: $5 fast food + $5 entertainment → ~$1/mo, and the film's 'set it right next to the price of starting / Watch which one's bigger' is a losing frame on a tiny number). For viewers whose calculator branch is 'low' (calculatorBranch(): top-rate result under $30/mo), the player PAUSES the film at startAt (just before 'Hold on to that number.'), plays recapLowClip (Aria, Rob's dictated text of 23:22), then seeks to resumeAt and resumes — the film's standard recap block (18.86-28.62: 'Hold on to that number. / In about a minute, I'm going to set it right next to the price of starting. / Watch which one's bigger. / The average member gets back $52.80 a month in perks.') is replaced, and the film lands cleanly on the silent 'THAT'S NOT THE ONLY THING YOU SHOWED US' card and the pick line at 29.80. Standard and skipped paths play the film exactly as shipped. Window measured on the shipped s07-v6.1.1 audio (word-level ASR + waveform): block 18.86-28.62, next line 29.80.",
      "active": true,
      "section": "s07",
      "branch": "low",
      "startAt": 18.78,
      "resumeAt": 28.7,
      "src": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i09-recap-low.mp3",
      "text": "Hold on to that number. Cash back is just the beginning. We're taking money away from the financial matrix and giving it back to families instead. And that's just your first step out of the jar. Leveraging that money toward your wealth savings and wealth building can turn even a small amount into freedom. The people in your network bring their own spending with them, and they stack underneath you, not over you. That's the way out of the jar."
    },
    "hookTieback": {
      "note": "s07 recap tie-back for the opening hook (I-00, Rob, 7 Dec 2026). The hook answer the viewer gave before Section 1 comes back in Section 7's recap: just before the answers roll (the first answer card lands at s07-local 38.90, in the film's 'every answer was a small decision' passage), the player PAUSES the film at startAt, plays the choice-keyed Aria echo line over the held frame with the line shown as a statement caption, then resumes IN PLACE — no seek, nothing muted or skipped, and the s07 media file is untouched. A viewer with no hook answer never arms it. The three lines were drafted by Muse from Rob's spec directions for the recap ('You chose X first — and look what it started') and are flagged as Muse's wording in the build report, pending Rob's pass. Timings: startAt sits 0.35s ahead of the 38.90 answer card so the hold lands in the pause before the roll begins.",
      "active": true,
      "section": "s07",
      "startAt": 38.55,
      "lines": {
        "savings": {
          "text": "When you started, you told us plugging the leak came first — taking back money from the matrix. That's Step 1, Wealth Savings. It's been working for you ever since.",
          "src": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i00-tieback-savings.mp3"
        },
        "thinking": {
          "text": "When you started, you came in focused on programming your mind for success. That's Step 2, Wealth Thinking. And it's changed how you see everything since.",
          "src": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i00-tieback-thinking.mp3"
        },
        "building": {
          "text": "When you started, you came in focused on future-proofing your income before roles and technology shift. That's Step 3, Wealth Building. Look how far that decision has already carried you.",
          "src": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i00-tieback-building.mp3"
        }
      },
      "linesES": {
        "savings": {
          "text": "Cuando empezaste, nos dijiste que tapar la fuga era lo primero — recuperar dinero de la matriz. Ese es el Paso 1, Ahorro de Riqueza. Ha estado funcionando para ti desde entonces.",
          "src": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/hook-es/tieback-savings.mp3"
        },
        "thinking": {
          "text": "Cuando empezaste, entraste enfocado en programar tu mente para el éxito. Ese es el Paso 2, Pensamiento de Riqueza. Y ha cambiado cómo lo ves todo desde entonces.",
          "src": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/hook-es/tieback-thinking.mp3"
        },
        "building": {
          "text": "Cuando empezaste, entraste enfocado en asegurar tu ingreso para el futuro antes de que cambien los roles y la tecnología. Ese es el Paso 3, Construcción de Riqueza. Mira lo lejos que ya te ha llevado esa decisión.",
          "src": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/hook-es/tieback-building.mp3"
        }
      }
    },
    "beliefSwap": {
      "active": true,
      "section": "s07",
      "startAt": 7.5,
      "resumeAt": 9.87,
      "esStartAt": 6.8,
      "esResumeAt": 8.78,
      "lines": {
        "not_anymore": {
          "src": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i01-belief-not-anymore.mp3",
          "text": "You were honest that right now, it feels out of reach. I respect that.",
          "source": "Verbatim excerpt of the approved s07 end-screen alternate line L91 (endScreen.recapBeats.beat1_belief.notAnymore, approved: true). The film itself speaks the lead-in sentence; the clip is its continuation."
        },
        "no_answer": {
          "src": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/i01-belief-no-answer.mp3",
          "text": "Whatever your answer was, you're still here — and that says something.",
          "source": "Verbatim excerpt of the s07 end-screen alternate line L92 (endScreen.recapBeats.beat1_belief.noAnswerFallback). The film itself speaks the lead-in sentence; the clip is its continuation."
        }
      },
      "linesES": {
        "not_anymore": {
          "src": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i01-belief-not-anymore.mp3",
          "text": "Fuiste honesto: ahora mismo, se siente fuera de tu alcance. Lo respeto.",
          "source": "Verbatim excerpt of the Kevin-approved Spanish L91 (es-kevin-assets/spanish-card-text-APPROVED-20261203.md)."
        },
        "no_answer": {
          "src": "https://thewayout-media.thewayoutlife.workers.dev/assets/audio/es-cards/i01-belief-no-answer.mp3",
          "text": "Haya sido cual haya sido tu respuesta, sigues aquí, y eso dice algo.",
          "source": "Verbatim excerpt of the Kevin-approved Spanish L92 (es-kevin-assets/spanish-card-text-APPROVED-20261203.md)."
        }
      },
      "note": "Belief-answer swap (15 Dec 2026, Randy Robson's catch, Rob approved): the s07 film recap tells every viewer 'You said yes. You were right.' at 7.68-9.72. For the not_anymore and no-answer I-01 paths the player pauses at startAt holding the question card, plays the path's approved alternate line, and resumes at resumeAt. yes_i_do plays the film untouched. Windows measured on the served films (EN card cut 7.62-7.66, REWARDS card 9.86-9.87; ES subtitle beat 6.92-8.60, RECOMPENSAS settled 8.78)."
    }
  },
  "faq": {
    "headline": "GO DEEPER — PICK YOUR QUESTION",
    "smallLine": "Short videos. Straight answers. The door to get started stays at the bottom of every screen.",
    "landingText": "The smart move is to get started — sooner is genuinely better here. But it's understandable if a few questions are still open, and we came prepared for exactly that. We've organized every question we've ever heard — and every one a thinker like you might be asking — and answered each one straight. Find yours, get it settled, and then let's get you started. The door stays right here the whole time.",
    "getStartedLabel": "I'M READY — GET STARTED",
    "backLabel": "↺ Back to the presentation",
    "menuBackLabel": "← More questions",
    "categories": [
      {
        "id": "A",
        "title": "Is This Legit?",
        "entries": [
          {
            "id": "i1",
            "title": "Is this a pyramid scheme?",
            "file": "faq/faq-i1-pyramid-with-endorsements-v12-20261220.mp4",
            "fileCA": "faq/faq-i1-ca-v5-20261220.mp4",
            "fileES": "faq/faq-i1-es-v1-20261230.mp4",
            "duration": 885.3,
            "durationCA": 920.4,
            "durationES": 1044.6,
            "note": "The full validation — the model, what's wrong with the industry, and the fix."
          },
          {
            "id": "orrin",
            "title": "Is network marketing legitimate? Orrin Woodward reviews direct sales",
            "file": "faq/faq-orrin-direct-sales-review-web-v4-20261209.mp4",
            "duration": 356.0
          },
          {
            "id": "i7",
            "title": "Has the government gone after companies like this? What about this company?",
            "file": "faq/faq-i7-government-ftc-v5-20261208.mp4",
            "duration": 68.2
          },
          {
            "id": "i8",
            "title": "If this is so good, why haven't I heard of it? Why isn't everyone doing it?",
            "file": "faq/faq-i8-why-havent-i-heard-v5-20261208.mp4",
            "duration": 64.5
          },
          {
            "id": "i19",
            "title": "Is this a get-rich-quick thing?",
            "file": "faq/faq-i19-get-rich-quick-v5-20261208.mp4",
            "duration": 75.4
          },
          {
            "id": "i25",
            "title": "Aren't you afraid they'll shut you down — or you'll wake up with a horse head in your bed?",
            "file": "faq/faq-i25-horse-head-v5-20261209.mp4",
            "duration": 159.2
          },
          {
            "id": "i13",
            "title": "Is the money just moved around from person to person?",
            "file": "faq/faq-i13-follow-the-dollar-v7-20261209.mp4",
            "fileCA": "faq/faq-i13-ca.mp4",
            "duration": 182.1,
            "durationCA": 183.1
          },
          {
            "id": "i24",
            "title": "How can you pay so much cash back? Where is it coming from?",
            "file": "faq-i24-gift-card-economics-v5-20261208.mp4",
            "duration": 278.6
          },
          {
            "id": "i4",
            "title": "Only the people at the top make money?",
            "file": "faq/faq-i4-only-the-top-v4-20261208.mp4",
            "fileCA": "faq/faq-i4-ca.mp4",
            "duration": 73.2,
            "durationCA": 74.9
          },
          {
            "id": "i5",
            "title": "Isn't it saturated? Isn't everybody already in?",
            "file": "faq/faq-i5-saturated-v5-20261208.mp4",
            "duration": 60.9
          },
          {
            "id": "i10",
            "title": "This sounds too good to be true. What's the catch?",
            "file": "faq-i10-too-good-to-be-true-v8-20261209.mp4",
            "fileCA": "faq-i10-ca.mp4",
            "duration": 72.5,
            "durationCA": 82.4
          }
        ]
      },
      {
        "id": "B",
        "title": "How Starfish Works",
        "entries": [
          {
            "id": "i9",
            "title": "How does a member actually get paid?",
            "file": "faq-i9-how-members-get-paid-v5-20261208.mp4",
            "fileCA": "faq-i9-ca.mp4",
            "duration": 224.0,
            "durationCA": 224.0
          },
          {
            "id": "i16",
            "title": "What does it cost? Is there a contract? Can I get a refund?",
            "file": "faq/faq-i16-cost-contract-refund-v5-20261208.mp4",
            "duration": 69.4
          },
          {
            "id": "i26",
            "title": "My card already pays me great rewards.",
            "file": "faq/faq-i26-rewards-card-v3-20261208.mp4",
            "duration": 212.8
          },
          {
            "id": "i23",
            "title": "What happens when stores drop out?",
            "file": "faq-i23-stores-drop-out-v6-20261208.mp4",
            "duration": 61.9
          }
        ]
      },
      {
        "id": "C",
        "title": "Could I Actually Do This?",
        "entries": [
          {
            "id": "p2",
            "title": "I don't have the money.",
            "file": "faq/faq-p2-no-money-v4-20261208.mp4",
            "duration": 166.5
          },
          {
            "id": "p1",
            "title": "I don't have time.",
            "file": "faq/faq-p1-no-time-v5-20261208.mp4",
            "duration": 155.8
          },
          {
            "id": "p14",
            "title": "My health / circumstances won't let me.",
            "file": "faq/faq-p14-health-circumstances-v5-20261208.mp4",
            "duration": 73.7
          },
          {
            "id": "p18",
            "title": "What if it doesn't work for me?",
            "file": "faq/faq-p18-what-if-it-doesnt-work-v6-20261209.mp4",
            "duration": 71.3
          },
          {
            "id": "p3",
            "title": "I'm not a salesman.",
            "file": "faq/faq-p3-not-a-salesman-v4-20261208.mp4",
            "duration": 207.1
          },
          {
            "id": "p9",
            "title": "I don't want to bother my friends and family.",
            "file": "faq/faq-p9-bother-friends-v4-20261208.mp4",
            "duration": 275.8
          },
          {
            "id": "p10",
            "title": "I don't want to make money off my friends.",
            "file": "faq/faq-p10-money-off-friends-v5-20261209.mp4",
            "duration": 214.5
          },
          {
            "id": "p11",
            "title": "What will people think of me?",
            "file": "faq/faq-p11-what-people-think-v5-20261208.mp4",
            "duration": 75.8
          },
          {
            "id": "p19",
            "title": "I'm not qualified — I don't have the education or training to own a business.",
            "file": "faq/faq-p19-not-qualified-v5-20261208.mp4",
            "duration": 68.7
          },
          {
            "id": "p17",
            "title": "I'm not tech-savvy.",
            "file": "faq/faq-p17-not-tech-savvy-v4-20261208.mp4",
            "duration": 222.7
          },
          {
            "id": "p8",
            "title": "I don't do social media.",
            "file": "faq/faq-p8-social-media-v4-20261208.mp4",
            "duration": 228.1
          },
          {
            "id": "p4",
            "title": "I don't know anybody.",
            "file": "faq/faq-p4-know-anybody-v4-20261208.mp4",
            "duration": 234.4
          },
          {
            "id": "p7",
            "title": "I'm too old / too young for this.",
            "file": "faq/faq-p7-too-old-too-young-v5-20261208.mp4",
            "duration": 81.4
          },
          {
            "id": "p13",
            "title": "I've been burned before.",
            "file": "faq/faq-p13-burned-before-v4-20261208.mp4",
            "duration": 243.7
          },
          {
            "id": "p6",
            "title": "I tried something like this before and it didn't work.",
            "file": "faq/faq-p6-tried-before-v5-20261208.mp4",
            "duration": 147.3
          },
          {
            "id": "i14",
            "title": "Is this brand new? Will it still be here in five years?",
            "file": "faq/faq-i14-will-it-last-v5-20261208.mp4",
            "duration": 67.9
          },
          {
            "id": "i27",
            "title": "I'm doing fine already — why would I need this?",
            "file": "faq/faq-i27-doing-fine-v3-20261208.mp4",
            "duration": 227.2
          },
          {
            "id": "p12",
            "title": "I need to think about it.",
            "file": "faq/faq-p12-think-about-it-v5-20261208.mp4",
            "duration": 81.5
          },
          {
            "id": "p16",
            "title": "I have hesitations about selling — ethically, or from my faith.",
            "file": "faq/faq-p16-stand-behind-this-v3-20261207.mp4",
            "duration": 177.7
          }
        ]
      },
      {
        "id": "D",
        "title": "Economic Realities",
        "highlight": {
          "title": "Run the Math Yourself — The Occupation Calculator",
          "text": "Are the numbers in the presentation real, or exaggerated? Don't take our word for it — run them. Pick from 46 occupations — college careers, trades, and everyday jobs — and see what each one costs to attain in time and money, what it actually pays, and whether it ever reaches the $133,000 a year a basic middle-class family life costs. Only four of the forty-six medians ever clear that line.",
          "buttonLabel": "Open the Calculator",
          "href": "https://muse.ai/s/occupation-calculator-hv78wxgxzxamxaxh/LdV9YMUcelq_uhgCNMLuno8vzAdck6u6dzWH9ezegP4"
        },
        "entries": [
          {
            "id": "d1",
            "title": "Born in Debt — how much debt is every American born into?",
            "titleCA": "Born in Debt — how much debt is every baby born into?",
            "file": "faq/faq-d1-born-in-debt-v4-20261207.mp4",
            "duration": 101.4
          },
          {
            "id": "d2",
            "title": "The Printing Press — what happens when they print the money?",
            "file": "faq/faq-d2-printing-press-v4-20261207.mp4",
            "duration": 122.9
          },
          {
            "id": "d34",
            "title": "Two Degrees, Still Short",
            "file": "faq/faq-d34-two-degrees-v4-20261209.mp4",
            "duration": 217.8
          },
          {
            "id": "d5",
            "title": "The $5 Million Question",
            "file": "faq/faq-d5-five-million-question-v5-20261209.mp4",
            "duration": 134.1
          }
        ]
      }
    ],
    "categoryNote": "Categories reorganized 7 Dec 2026 (Rob's four, by each question's primary frame): A = Why the Old Plan Stopped Working, B = Is This Legit?, C = How Starfish Works, D = Could I Actually Do This? Every entry sits in exactly one category. Only entries with built videos appear. The Orrin entry uses a web re-encode (the 115 MB master exceeded GitHub's 100 MB file limit). Reorganized 20 Dec 2026 (Rob's ruling): 'Is This Legit?' now leads the library (the Pyramid film opens it), then 'How Starfish Works', then 'Could I Actually Do This?', and the former first category sits last, retitled 'Economic Realities', with the Occupation Calculator highlighted at its head. Letters follow position: A = Is This Legit?, B = How Starfish Works, C = Could I Actually Do This?, D = Economic Realities."
  },
  "signposts": {
    "note": "Signposting (final film, 5 Dec 2026): five parts over the 7-section Aria film. A ~2s full-screen marker card shows at each part's start - the film PAUSES under the card. Problem s01+s02 4:52 / Step 1 Wealth Savings s03 3:20 / Step 2 Wealth Thinking s04 2:31 / Step 3 Wealth Building s05+s06 5:38 / Taking Action s07 4:29.",
    "durationMs": 2000,
    "parts": [
      {
        "id": "problem",
        "kicker": "THE PROBLEM",
        "title": "THE PROBLEM",
        "blueWord": "PROBLEM",
        "durationLabel": "4:52",
        "durationSeconds": 292.234,
        "startsAtSection": "s01",
        "sections": [
          "s01",
          "s02"
        ]
      },
      {
        "id": "step1",
        "kicker": "STEP 1 OF 3",
        "title": "WEALTH SAVINGS",
        "blueWord": "SAVINGS",
        "durationLabel": "3:21",
        "durationSeconds": 200.961,
        "startsAtSection": "s03",
        "sections": [
          "s03"
        ]
      },
      {
        "id": "step2",
        "kicker": "STEP 2 OF 3",
        "title": "WEALTH THINKING",
        "blueWord": "THINKING",
        "durationLabel": "2:31",
        "durationSeconds": 151.233,
        "startsAtSection": "s04",
        "sections": [
          "s04"
        ]
      },
      {
        "id": "step3",
        "kicker": "STEP 3 OF 3",
        "title": "WEALTH BUILDING",
        "blueWord": "BUILDING",
        "durationLabel": "5:38",
        "durationSeconds": 338.066,
        "startsAtSection": "s05",
        "sections": [
          "s05",
          "s06"
        ]
      },
      {
        "id": "action",
        "kicker": "THE DECISION",
        "title": "TAKING ACTION",
        "blueWord": "ACTION",
        "durationLabel": "4:29",
        "durationSeconds": 269.267,
        "startsAtSection": "s07",
        "sections": [
          "s07"
        ]
      }
    ]
  }
};
