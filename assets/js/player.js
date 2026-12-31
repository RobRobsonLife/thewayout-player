/* The Way Out — interactive player v1 (foundation)
 *
 * Manifest-driven HTML5 player: chains section MP4s, pauses at manifest
 * interaction points, renders cards, captures answers, validates, resumes.
 * Viewing state is LOCAL (localStorage) first. Network calls in this
 * file: loading manifest.json / media from the same folder; ONLY when
 * an event endpoint is configured in the manifest
 * (presentation.eventEndpoint), delivering the queued §3 viewing
 * events to the CRM; and, ONLY when the link carries our CRM's lt
 * token, the lt event channel plus the B44 server-side resume record
 * (progress reports out, one progress read on a tracked open). See
 * the event-emission and B44 blocks below.
 */
(function () {
  "use strict";

  var LOG_KEY = "twayout.player.log.v1";
  var STATE_KEY = "twayout.player.state.v1";
  /* B32 (29 Nov 2026): Welcome Back resume + playback speed keys. */
  var PROGRESS_KEY = "twayout.progress.v1";
  var SPEED_KEY = "twayout.speed";

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function fmtMoney(n) {
    return "$" + Math.round(n).toLocaleString("en-US");
  }
  /* Display-rounding rule (22 Nov 2026, Rob's math-sync ruling): wherever a
     monthly/yearly pair is displayed, the displayed yearly is derived from
     the DISPLAYED monthly (displayed monthly x 12), so a shown pair always
     multiplies out. Stored values are untouched. */
  function fmtYearlyFromMonthly(n) {
    return "$" + (Math.round(n) * 12).toLocaleString("en-US");
  }

  /* ---------------- session / state ---------------- */

  var params = new URLSearchParams(window.location.search);
  var viewer = {
    ref: (params.get("ref") || "").trim(),
    name: (params.get("name") || "").trim(),
    city: (params.get("city") || "").trim(),
    /* B43 Part 3 (30 Nov 2026): our CRM's /p/ redirect hands the player
       the inviter's enrollment door on OUR side — <crm-origin>/e/<slug>,
       which 302s to the enrollment link the inviter pasted into their
       CRM profile (enroll_links) or serves that CRM's holding page when
       they have none. Links minted by our CRM carry it; Kevin-CRM and
       direct links do not, and for those the manifest CTA template
       (Kevin's redirect) applies exactly as before. Rob, live: he
       watched Lasca Young's link (minted by our CRM, his enrollment
       link live in his profile since 00:33 UTC), pressed RED, and the
       button sent him to Kevin's holding page — "as if I didn't have a
       live enrollment link in the system" — because the button was
       built from the Kevin template and never knew about ours. */
    enroll: (params.get("enroll") || "").trim(),
    /* I-00 v7 (8 Dec 2026): the link's country picks the hook's Dream
       wording — "North American Dream" for Canada (?country=CA),
       "American Dream" otherwise. */
    country: (params.get("country") || "").trim(),
    /* ES ship (8 Dec 2026): the link's language picks the Spanish
       presentation (?lang=ES) — an axis independent of country. Our
       CRM sets it per contact (migration 0030); English links carry
       no lang parameter and see none of it. */
    lang: (params.get("lang") || "").trim()
  };
  if (viewer.enroll && viewer.enroll.indexOf("https://") !== 0) viewer.enroll = "";
  /* The one place the enrollment action's address is decided: the
     inviter's own CRM door when the link carried one, else the
     manifest template / fallback exactly as before. */
  function ctaHref() {
    if (viewer.enroll) return viewer.enroll;
    var cta = S.manifest.cta;
    return viewer.ref ? cta.urlTemplate.replace("{ref}", encodeURIComponent(viewer.ref)) : cta.fallbackUrl;
  }
  /* Our-CRM link token (B31, 29 Nov 2026): personalized links from the
     new CRM carry lt=<token>; when present, watch events are POSTed to
     the CRM (see ltEvent below). Absent -> the player sends NOTHING to
     the CRM; Kevin-link and direct viewers are completely unaffected. */
  var ltToken = (params.get("lt") || "").trim();

  /* Sponsor-sent questions door (B42, 30 Nov 2026): when a prospect
     clicked away mid-watch, the sponsor can send a link that lands
     DIRECTLY on the questions (FAQ) page — the CRM's /p/<token>
     redirect appends view=faq to the usual link parameters. Presence
     of the link token is the gate: the CRM only appends view=faq to
     links it minted, the token's own validity is enforced CRM-side
     (its event endpoint attributes by token), and ltEvent no-ops
     without one — so a view=faq load with no token falls back to the
     ordinary start screen, exactly as before. boot() opens the
     library for a door arrival; see the boot tail and renderFaq. */
  var faqDoorEntry = params.get("view") === "faq" && !!ltToken;

  /* Quickstart link setting (30 Dec 2026): Kevin Conover's team data
     showed most opens never finish Section 1, with the drop at the
     very start — their page's form tap, then this player's own Watch
     button, then the B67 porch start state is three taps before
     anything moves. Rob's ruling: Kevin's option 2, a LINK SETTING.
     A link carrying quickstart=1 makes the start screen's Watch tap
     itself start the opening with sound (see the btn-start handler);
     every link without it — Rob's own teams' links included — sees
     the start exactly as before. */
  var quickstart = params.get("quickstart") === "1";

  /* STAGING-ONLY deep link (15 Dec 2026, Rob's section reviews): the
     target of a ?section=N link, N counted the way a viewer counts
     (Section 7 -> 7). -1 when the parameter is absent or out of range.
     Resolved lazily at boot-tail time because the range check needs
     the loaded manifest. This door exists only in the staging build;
     the live player does not carry it. */
  function sectionDoorIndex() {
    var n = parseInt(params.get("section") || "", 10);
    if (!n || !S.manifest || !S.manifest.sections) return -1;
    return (n >= 1 && n <= S.manifest.sections.length) ? n - 1 : -1;
  }

  /* Display form of the inviter ref. The ref VALUE stays the member slug
   * (e.g. "Rob-Robson") everywhere it is used in URLs, event payloads and
   * storage; only text rendered for the viewer de-hyphenates it
   * ("Rob Robson") — Kevin's readability note, 27 Nov 2026. */
  function refDisplay() {
    return (viewer.ref || "").replace(/-/g, " ");
  }

  /* B40 fork copy (Rob's ruling, 30 Nov 2026): the fork response boxes
     address the inviter by FIRST name (the established name-format
     split). With no inviter on the link, a grammatical generic stands
     in — the sentences must never break. */
  function inviterFirstName() {
    var d = refDisplay().trim();
    return d ? d.split(/\s+/)[0] : "";
  }
  function forkCopyText(text) {
    var name = inviterFirstName();
    var out = String(text || "").split("{inviterFirst}").join(name || (langES() ? "la persona que te compartió esto" : "the person who shared this with you"));
    if (!name) out = langES() ? out.replace(/\. la persona/g, ". La persona") : out.replace(/\. the person/g, ". The person");
    return out;
  }
  /* B112 close redesign (Rob's ruling, 19 Dec 2026): the NO-path screen
     addresses the inviter by the link's display name — the {inviter}
     token in the manifest's blueValidation. With no inviter on the
     link, the sentence carries Rob's approved generic stand-in so it
     still reads cleanly. */
  function noPathText(text) {
    var d = refDisplay().trim();
    return String(text || "").split("{inviter}").join(d || "the person who sent you this");
  }
  /* The inviter's phone, when the link payload carries one. Accepted
     spellings: phone= / tel=, and refphone= — the name OUR CRM's /p/
     redirect emits for the member's mobile (thewayout-crm worker.js,
     /p/ handler). The refphone alias was added 8 Dec 2026 after the
     Kevin match-spec audit found CRM-issued links never lit the
     fork's Call or Text link because the player read only phone/tel. */
  function inviterPhone() {
    return (params.get("phone") || params.get("tel") || params.get("refphone") || "").trim();
  }
  function forkContactLink() {
    var phone = inviterPhone();
    if (!phone) return null;
    var a = el("a", "fork-contact-link", langES() ? "Llama o escribe a " + (inviterFirstName() || "la persona que te invitó") + " →" : "Call or Text " + (inviterFirstName() || "your inviter") + " →");
    a.href = "tel:" + phone.replace(/[^+0-9]/g, "");
    return a;
  }

  /* B48 fork cards (Rob's locked redesign, 1 Dec 2026): the I-11 fork
     is two stacked cards — a bold primary in brand blue over a muted
     slate secondary. B82 (13 Dec 2026): the badge tags now carry the
     film's own fork labels — THE WAY OUT (primary) / STAY THE COURSE
     (secondary); no red/blue pill language anywhere in the player.
     NO gold anywhere (hard brand rule). The copy
     below is LOCKED, verbatim — do not reword.
     B112 SUPERSESSION (Rob's close redesign, 19 Dec 2026): the
     SECONDARY (NO) copy below is Rob's new warm not-yet wording —
     the old STAY THE COURSE badge and walk-of-shame headlines are
     retired on both branches. The PRIMARY (YES) copy is unchanged,
     byte for byte. The branch follows the
     jar answer (the same answerMeta source the recap's Golden Lid
     line reads): a Golden Lid pick at I-04 gets the golden cards;
     every other lid — or no recorded pick — gets the standard cards.
     In the golden primary badge, LEVERAGE is the hero word and gets
     the emphasis span (the badge text itself stays verbatim). */
  var FORK_CARDS = {
    golden: {
      primary: {
        badge: "THE WAY OUT — LEVERAGE YOUR TIME & INFLUENCE", hero: "LEVERAGE",
        headline: "ENROLL & LOCK IN MY SPOT",
        subtext: "Claim your position in the placement order today, put true system leverage behind your leadership, and mentor others to break out — backed by our 30-day refund policy."
      },
      secondary: {
        badge: "NOT YET — I HAVE A FEW MORE QUESTIONS",
        headline: "NOT QUITE READY YET",
        subtext: "Most people have a few more questions first — reach back out to your inviter, or check our FAQ section."
      }
    },
    standard: {
      primary: {
        badge: "THE WAY OUT — STEP OUT OF THE JAR",
        headline: "ENROLL & LOCK IN MY SPOT",
        subtext: "Start today for $139, claim your place in the team build before the next person takes it, and try it risk-free for 30 days."
      },
      secondary: {
        badge: "NOT YET — I HAVE A FEW MORE QUESTIONS",
        headline: "NOT QUITE READY YET",
        subtext: "Most people have a few more questions first — reach back out to your inviter, or check our FAQ section."
      }
    }
  };
  /* Spanish written layer (9 Dec 2026): hard-coded UI strings swap
     through tx() — the English literal is the key, so non-ES links are
     byte-identical. ES_UI values: Kevin-approved packet strings where
     they exist (U-* rows), fresh translations for the post-3-Dec board
     UI (flagged NEW in the string table sent to Kevin). */
  var ES_UI = {
  "← Back — rewatch that part": "← Atrás — vuelve a ver esa parte",
  "Continue ▶": "Continuar ▶",
  "Skip this question": "Saltar esta pregunta",
  " — this one's for you": " — esta es para ti",
  "Do the calculator": "Hacer la calculadora",
  "Things like: ": "Por ejemplo: ",
  "That's my number ▶": "Ese es mi número ▶",
  "Current": "Actual",
  " (current)": " (actual)",
  "Choose a subject": "Elige un tema",
  "Dream Board ▲": "Tablero de sueños ▲",
  "‹ Back": "‹ Atrás",
  "Back — rewatch that part": "Atrás: vuelve a ver esa parte",
  "Type:": "Tipo:",
  "Types": "Tipos",
  "Your current pick": "Tu elección actual",
  "Your pick: ": "Tu elección: ",
  "Tap the headline to make it yours": "Toca el título para hacerlo tuyo",
  "Tap to make this headline yours": "Toca para hacer tuyo este título",
  "Edit this dream's headline": "Edita el título de este sueño",
  "Previous dream": "Sueño anterior",
  "Next dream": "Sueño siguiente",
  "Your own": "El tuyo",
  "Tap the arrow — more dream days you can experience when you own your days.": "Toca la flecha: más días de ensueño que puedes vivir cuando tus días son tuyos.",
  "More dreams": "Más sueños",
  "My own photo": "Mi propia foto",
  "Your own picture, in this subject's place.": "Tu propia foto, en el lugar de este tema.",
  "Change it": "Cambiarlo",
  "Edit it": "Editarlo",
  "Your own dream": "Tu propio sueño",
  "None of these feel like yours? Type it in your own words, or upload a photo of your own.": "¿Ninguno se siente tuyo? Escríbelo con tus propias palabras o sube una foto tuya.",
  "Add yours": "Agrega el tuyo",
  "This is your pick ✓": "Esta es tu elección ✓",
  "Add your own dream": "Agrega tu propio sueño",
  "Choose this Dream": "Elige este sueño",
  "Skip": "Saltar",
  "Next dream ▶": "Siguiente sueño ▶",
  "See my board ▶": "Ver mi tablero ▶",
  "Your pick": "Tu elección",
  "Your words": "Tus palabras",
  "Keep looking": "Seguir mirando",
  "Add your own dream instead — type it or upload a photo. It takes this subject's place on your board.": "Agrega tu propio sueño en su lugar: escríbelo o sube una foto. Toma el lugar de este tema en tu tablero.",
  "Type your own dream…": "Escribe tu propio sueño…",
  "Upload your own": "Sube tu foto",
  "Done": "Listo",
  "My Dream Board": "Mi tablero de sueños",
  "#1 Priority": "Prioridad n.º 1",
  "Hero Spotlight": "Destacado",
  "Balanced Grid": "Cuadrícula equilibrada",
  "Editorial Collage": "Collage editorial",
  "Customize Order": "Personalizar el orden",
  "Add Dream — type it or upload a photo": "Agregar un sueño: escríbelo o sube una foto",
  "Arrange your board — pick a layout, or turn on Customize Order to swap dreams around.": "Organiza tu tablero: elige un diseño o activa Personalizar el orden para mover los sueños.",
  "Save my board": "Guarda mi tablero",
  "Save as phone wallpaper": "Guardar como fondo de pantalla del teléfono",
  "Text it to me": "Enviármelo por mensaje de texto"
};
  function tx(s) { return (langES() && ES_UI[s]) || s; }
  var FORK_CARDS_ES = {
  "standard": {
    "primary": {
      "badge": "THE WAY OUT — SAL DEL FRASCO",
      "headline": "INSCRÍBETE Y ASEGURA TU LUGAR",
      "subtext": "Empieza hoy por $139, asegura tu lugar en el equipo antes de que alguien más lo tome y pruébalo sin riesgo — 30 días de garantía de reembolso."
    },
    "secondary": {
      "badge": "MANTÉN EL RUMBO — ME QUEDO DONDE ESTOY",
      "headline": "Todavía no — Cierro la tapa y dejo que otro tome mi lugar",
      "subtext": "Me quedo en el camino actual por ahora, dejo que otros tomen lugar antes que yo y reviso primero mi resumen y las preguntas frecuentes."
    }
  },
  "golden": {
    "primary": {
      "badge": "THE WAY OUT — APALANCA TU TIEMPO E INFLUENCIA",
      "hero": "APALANCA",
      "headline": "INSCRÍBETE Y ASEGURA TU LUGAR",
      "subtext": "Asegura hoy tu posición en el orden de colocación, respalda tu liderazgo con el apalancamiento real del sistema y empieza a construir de verdad, con nuestra garantía de reembolso de 30 días."
    },
    "secondary": {
      "badge": "MANTÉN EL RUMBO — ME QUEDO EN LA RUEDA",
      "headline": "Todavía no — Sigo cambiando horas y dejo que otro tome mi lugar",
      "subtext": "Sigo remando solo por ahora, dejo pasar mi lugar de colocación y reviso primero mi resumen y las preguntas frecuentes."
    }
  }
};
  function forkCards() {
    var meta = S.answerMeta["I-04"];
    var golden = !!(meta && meta.value && meta.value.selected && meta.value.selected.indexOf("golden") >= 0);
    return (langES() ? FORK_CARDS_ES : FORK_CARDS)[golden ? "golden" : "standard"];
  }

  var S = {
    manifest: null,
    sessionId: "s-" + Date.now().toString(36) + "-" + Math.floor(Math.random() * 1e6).toString(36),
    startedAt: new Date().toISOString(),
    answers: {},        // capture key -> answer value
    answerMeta: {},     // interaction id -> {section, value}
    prospectKey: null,  // phone or email once a capture posts (spec §3 envelope)
    capture: null,      // last capture fields (spec §4 shape)
    enrollClickedAt: null,
    events: [],
    sectionIndex: 0,
    furthestSection: 0, // B35: highest section index legitimately entered (loadSection maintains it)
    fired: {},          // interaction id -> true
    sectionMarks: {},   // B32: section id -> furthest-watched watermark (persisted for resume)
    finished: false,
    currentCard: null,
    pendingInteraction: null, // B41: fired, lead-in clip playing, card not yet rendered
    faqWatched: {}   // faq entry id -> true once the viewer reaches the end of its video (see faqWatchProgress)
  };

  /* Restore the FAQ watched ticks saved by a previous visit (28 Nov
     2026): persist() has always written them into STATE_KEY, but
     nothing ever read them back, so every page load wiped the
     library's ticks. Only the ticks are restored here — full session
     resume is the separate Welcome Back build. */
  try {
    var savedState = JSON.parse(window.localStorage.getItem(STATE_KEY) || "null");
    if (savedState && savedState.faqWatched) {
      for (var wk in savedState.faqWatched) {
        if (savedState.faqWatched[wk]) S.faqWatched[wk] = true;
      }
    }
  } catch (e) { /* storage unavailable — ticks start fresh */ }

  /* ---------------- completion seek-unlock (B31 workstream 3) ----------------
   * The B7 watermark guard lifts once the viewer has GENUINELY completed
   * the presentation. The completion signal is finish() — the player's
   * own terminal state (S.finished = true), and the strongest one that
   * already exists: it is reachable ONLY after the I-11 fork choice, on
   * the blue path by the viewer's explicit Continue past the fork
   * validation into the recap, and on the red path only after the s07
   * tail (benediction + motto card) has played through to the
   * enrollment screen. Nothing weaker (a section end, a card answer)
   * sets it. The flag persists in localStorage — a global key plus a
   * per-identity key (ref+name) — so a returning completed viewer can
   * scrub freely from the first frame, in every section and FAQ video. */
  var COMPLETED_KEY = "twayout.completed";
  var seekUnlocked = false;
  /* B42: the sponsor-sent questions door unlocks the FAQ for the
     SESSION (in-memory only, never persisted): the FAQ element's seek
     guard stands down so a door viewer can scrub a questions video
     freely, the way a completed viewer's FAQ frees. The film's guards
     are separate objects and keep the normal guided rules. Set in
     boot() for a faqDoorEntry arrival only. */
  var faqDoorSession = false;
  function completedIdentityKey() {
    return (viewer.ref && viewer.name) ? COMPLETED_KEY + "." + viewer.ref + "." + viewer.name : null;
  }
  function readCompletionFlag() {
    try {
      if (window.localStorage.getItem(COMPLETED_KEY) === "1") return true;
      var k = completedIdentityKey();
      if (k && window.localStorage.getItem(k) === "1") return true;
    } catch (e) { /* storage unavailable — guard stays on */ }
    return false;
  }
  seekUnlocked = readCompletionFlag();
  function markCompleted() {
    seekUnlocked = true;
    try {
      window.localStorage.setItem(COMPLETED_KEY, "1");
      var k = completedIdentityKey();
      if (k) window.localStorage.setItem(k, "1");
    } catch (e) { /* the in-session unlock above still applies */ }
    updateForwardBtn();
  }

  /* ---------------- B32: Welcome Back resume ----------------
   * A real viewer (Kevin Conover, 29 Nov 2026) left the presentation
   * part-way through and, returning in the SAME browser on the SAME
   * machine, was forced to start from zero. So the player now persists
   * viewing progress on-device: the viewer's name/ref, the current
   * section + position, the furthest-watched watermark PER SECTION,
   * every interaction answer so far, and which interactions have fired.
   * On a return visit with worthwhile, unfinished progress, the start
   * screen greets the viewer by name and offers "Continue where you
   * left off" — position restored only UP TO that section's watermark
   * (the first pass stays guided; the guard itself is untouched), with
   * all answers kept. Completion (B31) supersedes resume: a finished
   * viewer gets the seek-unlock path exactly as before, never a resume
   * offer, and finishing clears the saved progress.
   * Identity: progress belongs to the viewer who saved it. If the
   * current link carries a name/ref that CONFLICTS with the stored
   * identity, the stored progress is not offered (a different person
   * on a shared machine starts fresh, and their own saves overwrite).
   * When the link carries an identity that matches, the LINK's name
   * wins the greeting; a bare return visit (no params) greets by the
   * stored name. Cross-device position is NOT chased by phone number
   * or anything else — progress lives on the device that earned it. */
  var resumeOffer = null;   // parsed progress offered on the start screen
  var lastProgressSave = 0;

  /* The progress record itself — one shape, two homes: the device
     (localStorage, B32) and, for tracked links, our CRM (B44 below).
     Returns null when there is nothing meaningful to snapshot yet. */
  function buildProgressRecord() {
    if (!S.manifest || !video) return null;
    var sec = currentSection();
    if (!sec) return null;
    if (activeSeek()) {
      var live = activeSeek().max || 0;
      if (live > (S.sectionMarks[sec.id] || 0)) S.sectionMarks[sec.id] = live;
    }
    {
      /* The saved fired map keeps only interactions the flow has
         PROVABLY passed: answered ones (every capture interaction
         records answerMeta), ones in earlier sections (a boundary
         card blocks all advance until answered), and any mid-section
         ("at"-mode) card once the position sits past its trigger
         (the retired I-12/I-13 close cards were the last of those;
         the rule stays for the shape). A card that is open right
         now — fired, unanswered,
         position still at its trigger — is left OUT, so on resume it
         fires again at its trigger instead of being silently skipped. */
      var firedCopy = {};
      for (var fk in S.fired) {
        var meta = null, metaSec = -1;
        S.manifest.sections.forEach(function (sec2, si) {
          (sec2.interactions || []).forEach(function (x) { if (x.id === fk) { meta = x; metaSec = si; } });
        });
        var keep = false;
        if (S.answerMeta[fk]) keep = true;
        else if (meta && metaSec < S.sectionIndex) keep = true;
        else if (meta && metaSec === S.sectionIndex && meta.timing && timingFor(meta).mode === "at" &&
                 (video.currentTime || 0) > (timingFor(meta).atSeconds || 0) + 1) keep = true;
        if (keep) firedCopy[fk] = true;
      }
      return {
        v: 1,
        name: viewer.name || "", ref: viewer.ref || "",
        sectionIndex: S.sectionIndex, sectionId: sec.id,
        furthest: S.furthestSection,
        pos: video.currentTime || 0,
        marks: S.sectionMarks,
        answers: S.answers, answerMeta: S.answerMeta, fired: firedCopy,
        faqWatched: S.faqWatched,
        updatedAt: new Date().toISOString()
      };
    }
  }

  function saveProgress() {
    try {
      if (S.finished || seekUnlocked) { window.localStorage.removeItem(PROGRESS_KEY); return; }
      var rec = buildProgressRecord();
      if (!rec) return;
      window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(rec));
    } catch (e) { /* storage unavailable — resume simply won't be offered */ }
  }

  function loadProgress() {
    try {
      var raw = window.localStorage.getItem(PROGRESS_KEY);
      var p = raw ? JSON.parse(raw) : null;
      return (p && typeof p.sectionIndex === "number" && p.marks) ? p : null;
    } catch (e) { return null; }
  }

  /* ---------------- B44: server-side resume, keyed to the link ----------------
   * B32's resume lives in localStorage, and localStorage is exactly
   * what a whole class of real viewers does not keep. Reported case
   * (Amy Loveless, 30 Nov 2026): she reopened her personal link from
   * her phone's messaging app again and again — production events
   * show repeated fresh opens of her tracked link from Android
   * Chrome, one session_started, never past the first section, no
   * answers — every open a first visit, because the storage the
   * resume depends on never survived (in-app webviews and some
   * mobile browsers hand the page ephemeral or partitioned storage).
   * She asked for the one thing the design always intended and the
   * shipped B32 build deferred: "cross-device keyed on the personal
   * link" (B32 header). So the same progress record now also rides
   * the lt channel to our CRM, which keeps the LATEST record per
   * link token; on a tracked open the player asks the CRM for that
   * record and offers whichever — device or server — reached
   * further. The token is the identity, so resume survives a new
   * browser, a new device, and a messaging-app webview. Untracked
   * links are untouched: ltEvent no-ops without a token and the
   * fetch below never runs. A FINISHED server record supersedes
   * resume, exactly as an on-device finish does: completion unlock. */
  var LT_PROGRESS_URL = "https://thewayout-crm.thewayoutlife.workers.dev/api/progress";
  var lastProgressReport = 0;

  function reportProgress(force) {
    if (!ltToken || S.finished) return;
    var now = Date.now();
    if (!force && now - lastProgressReport < 15000) return;
    var rec = buildProgressRecord();
    if (!rec) return;
    lastProgressReport = now;
    rec.client_ts = now;
    ltEvent("progress", rec);
  }

  function reportFinished() {
    if (!ltToken) return;
    var rec = buildProgressRecord() || {
      v: 1, name: viewer.name || "", ref: viewer.ref || "",
      sectionIndex: S.sectionIndex, sectionId: null,
      furthest: S.furthestSection, pos: 0, marks: S.sectionMarks,
      answers: S.answers, answerMeta: S.answerMeta, fired: {},
      faqWatched: S.faqWatched, updatedAt: new Date().toISOString()
    };
    rec.finished = true;
    rec.client_ts = Date.now();
    ltEvent("progress", rec);
  }

  function progressScore(p) {
    return (p.sectionIndex || 0) * 1000000 + Math.min(Math.round(p.pos || 0), 999999);
  }

  function fetchServerProgress(done) {
    if (!ltToken || typeof window.fetch !== "function") { done(null); return; }
    var settled = false;
    function finish(v) { if (!settled) { settled = true; done(v); } }
    var timer = null;
    try {
      var ctl = (typeof AbortController === "function") ? new AbortController() : null;
      if (ctl && typeof setTimeout === "function") {
        timer = setTimeout(function () { try { ctl.abort(); } catch (e) { /* noop */ } finish(null); }, 2500);
      }
      var p = window.fetch(LT_PROGRESS_URL + "?lt=" + encodeURIComponent(ltToken), ctl ? { signal: ctl.signal } : {});
      Promise.resolve(p).then(function (res) {
        if (timer) clearTimeout(timer);
        if (!res || !res.ok) { finish(null); return null; }
        return res.json();
      }).then(function (data) {
        var rec = data && data.progress ? data.progress : null;
        if (rec && (typeof rec.sectionIndex !== "number" || !rec.marks)) rec = null;
        finish(rec);
      }).catch(function () { if (timer) clearTimeout(timer); finish(null); });
    } catch (e) { if (timer) clearTimeout(timer); finish(null); }
  }

  function progressMatchesViewer(p) {
    if (!p) return false;
    if (p.ref && viewer.ref && p.ref !== viewer.ref) return false;
    if (p.name && viewer.name &&
        p.name.toLowerCase() !== viewer.name.toLowerCase()) return false;
    return true;
  }

  function progressWorthwhile(p) {
    if (!p || !S.manifest) return false;
    if (p.sectionIndex < 0 || p.sectionIndex >= S.manifest.sections.length) return false;
    if (p.sectionIndex > 0) return true;
    if ((p.pos || 0) > 5) return true;
    return !!(p.answers && Object.keys(p.answers).length);
  }

  function startResumed() {
    var p = resumeOffer;
    if (!p) return;
    resumeOffer = null;
    /* B40 item 2b (Rob, 30 Nov 2026 — release-blocking): the save has
       always carried the viewer's name and ref, but the resume never
       restored them — viewer identity came only from the URL, so a
       viewer who reopened the player without their personal link's
       parameters (Rob, after closing at the fork) resumed with an
       EMPTY name, and because the name layers are built once at boot,
       Section 6 played fully baked: the demo's "Maria" contacts,
       "Welcome, Alicia," and no label on the viewer's own figure.
       progressMatchesViewer has already vetted this save against the
       URL identity (a conflicting name or ref is never offered), so
       adopting the saved identity here is safe. The name-built layers
       are then rebuilt so the restored name actually renders. */
    if (!viewer.name && p.name) viewer.name = p.name;
    if (!viewer.ref && p.ref) viewer.ref = p.ref;
    if (p.name || p.ref) { buildChips(); buildDemo(); }
    S.answers = p.answers || {};
    S.answerMeta = p.answerMeta || {};
    S.fired = p.fired || {};
    S.sectionMarks = p.marks || {};
    /* B35: the reached frontier survives the trip (older saves have
       no furthest — the resumed section itself is the floor). */
    S.furthestSection = Math.max(p.furthest || 0, p.sectionIndex || 0);
    if (p.faqWatched) {
      for (var wk in p.faqWatched) if (p.faqWatched[wk]) S.faqWatched[wk] = true;
    }
    logEvent("resumed", { section: p.sectionId || null, pos: Math.round((p.pos || 0) * 10) / 10 });
    emitEvent("session_resumed", { section: p.sectionIndex + 1 });
    showScreen("screen-player");
    loadSection(p.sectionIndex);
    /* Restore position ONLY up to the section's watermark: set the
       guard's watermark from the saved mark BEFORE seeking, so the
       clamp has nothing to pull back, then land exactly on the saved
       position (or the watermark, whichever is earlier). */
    var sec = currentSection();
    var mark = Math.max(S.sectionMarks[sec.id] || 0, sectionStartOffset(sec));
    var pos = Math.min(p.pos || 0, mark);
    if (activeSeek()) { activeSeek().max = mark; activeSeek().lastCT = pos; }
    try { video.currentTime = pos; } catch (e) { /* shim */ }
    updateForwardBtn();
    updateProgress();
    playVideo();
  }

  /* ---------------- B32: playback speed ----------------
   * Rob's call (29 Nov 2026): the player's OWN controls offer exactly
   * 1x / 1.25x / 1.5x — the cap is 1.5x, there is no 2x here (the 2x he
   * saw lives only in the phone's native fullscreen controls, which
   * are the platform's, not ours). Default 1x; the choice persists
   * on-device. Speed applies to the film element only (FAQ videos and
   * narration/name clips keep their natural pace). Everything that
   * keys off the film — interaction triggers, the seek watermark, the
   * close cover/swap sync, the chips — reads currentTime, so it tracks
   * the timeline identically at any of the three rates. */
  var SPEED_OPTIONS = [1, 1.25, 1.5];
  var speedRate = 1;
  var speedBtnEls = [];
  /* B34 (30 Nov 2026): the three rate buttons moved into a drop-down
     behind ONE quiet "Speed" toggle — Rob: we're not pushing people
     to go faster; 1x is the default and the faster rates wait in the
     menu for viewers who go looking for them. The toggle shows the
     current rate discreetly ("Speed · 1.5× ▾"); the menu items keep
     the .speed-btn class and data-rate wiring from B32, so the
     active-marking in applySpeed() is unchanged. */
  var speedCtlEl = null;
  var speedToggleEl = null;
  var speedMenuEl = null;
  var speedCurrentEl = null;
  function speedLabel(rate) { return String(rate) + "×"; }
  function setSpeedMenu(open) {
    if (!speedMenuEl) return;
    speedMenuEl.hidden = !open;
    if (speedToggleEl && speedToggleEl.setAttribute) speedToggleEl.setAttribute("aria-expanded", open ? "true" : "false");
    if (speedCtlEl && speedCtlEl.classList) { if (open) speedCtlEl.classList.add("open"); else speedCtlEl.classList.remove("open"); }
  }
  function closeSpeedMenu() { setSpeedMenu(false); }
  function toggleSpeedMenu() { if (speedMenuEl) setSpeedMenu(!!speedMenuEl.hidden); }
  function readSpeed() {
    try {
      var v = parseFloat(window.localStorage.getItem(SPEED_KEY));
      if (SPEED_OPTIONS.indexOf(v) >= 0) return v;
    } catch (e) { /* storage unavailable — default */ }
    return 1;
  }
  function applySpeed() {
    if (video) {
      try { video.playbackRate = speedRate; video.defaultPlaybackRate = speedRate; } catch (e) { /* shim */ }
    }
    speedBtnEls.forEach(function (b) {
      var on = parseFloat(b.dataset ? b.dataset.rate : b.getAttribute("data-rate")) === speedRate;
      if (b.classList) { if (on) b.classList.add("active"); else b.classList.remove("active"); }
    });
    /* B34: the toggle carries the current rate ("Speed · 1.25× ▾"). */
    if (speedCurrentEl) speedCurrentEl.textContent = speedLabel(speedRate);
  }
  function setSpeed(rate) {
    if (SPEED_OPTIONS.indexOf(rate) < 0) return;
    speedRate = rate;
    try { window.localStorage.setItem(SPEED_KEY, String(rate)); } catch (e) { /* preference just won't persist */ }
    applySpeed();
    logEvent("speed_changed", { rate: rate });
  }

  /* ---------------- B32: fullscreen x interactions ----------------
   * When an interaction question comes due while the viewer is in
   * fullscreen, the player EXITS fullscreen to show the question, and
   * RETURNS to fullscreen once the card is answered and the film
   * resumes. Exiting/entering never touches the media, so the video
   * position is exact across the swap. fsCardExit remembers that WE
   * made the exit (a viewer's own manual exit is never overridden).
   * Re-entry rides the answer tap's user gesture; if a browser still
   * refuses (auto-continue proceeds on a timer, outside any gesture),
   * a one-time next-tap retry is armed instead of leaving the viewer
   * stranded out of fullscreen. */
  var fsCardExit = false;
  var fsRestoreArmed = false;
  /* S07 V5 (15 Dec 2026): pseudo-fullscreen. Where element fullscreen
     is unavailable or refused (iPhone Safari above all), the player
     container itself expands to fill the visible viewport instead of
     handing the bare <video> to the iOS native player — the native
     player shows the film WITHOUT the player's overlay layer, so the
     personalized figures vanished in fullscreen and returned on exit
     (Rob's catch on the Section 7 portrait watch). The native video
     fullscreen path is never entered now; every overlay (dyn figures,
     pick cards, chips) stays on screen in fullscreen exactly as
     inline. fsSetPseudo keeps the button label and the chip frame in
     step with the container's new box. */
  var fsPseudo = false;
  function fsSetPseudo(on) {
    var container = $("screen-player");
    fsPseudo = !!on;
    if (container && container.classList) {
      if (on) container.classList.add("pseudo-fs");
      else container.classList.remove("pseudo-fs");
    }
    var b = $("btn-fullscreen");
    if (b) b.textContent = fsIsActive() ? "⛶ Exit full screen" : "⛶ Full screen";
    try { window.dispatchEvent(new Event("resize")); } catch (e) { /* shim */ }
    layoutChipFrame();
  }
  function fsIsActive() {
    try {
      if (fsPseudo) return true;
      if (document.fullscreenElement || document.webkitFullscreenElement) return true;
      if (video && video.webkitDisplayingFullscreen) return true;  // iPhone native (legacy state only — never entered now)
    } catch (e) { /* shim */ }
    return false;
  }
  function fsExitForCard() {
    if (!fsIsActive()) return;
    fsCardExit = true;
    try {
      /* S07 V5: pseudo-fullscreen exits by collapsing the container;
         the card is in the same DOM, so it presents immediately. */
      if (fsPseudo) { fsSetPseudo(false); return; }
      /* B54 (2 Dec 2026): iPhone native video fullscreen — the ONLY
         exit is the video element's own webkitExitFullscreen. iPhone
         Safari has no document.exitFullscreen / webkitExitFullscreen
         at all, so the document paths below silently did nothing
         there: the card presented invisibly behind the paused native
         player and the film "just stopped" (Rob, at the fork).
         Exiting needs no user gesture, and the card is already in the
         DOM, so the viewer lands on the page with the card in front
         of them the moment the native player drops. */
      if (video && video.webkitDisplayingFullscreen && video.webkitExitFullscreen) {
        video.webkitExitFullscreen();
        return;
      }
      if (document.exitFullscreen) {
        var p = document.exitFullscreen();
        if (p && p.catch) p.catch(function () { /* position is unaffected either way */ });
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
    } catch (e) { /* the card still opens; the film is paused beneath */ }
  }
  function fsEnterPlayer() {
    var container = $("screen-player");
    try {
      if (container && container.requestFullscreen) {
        var rp = container.requestFullscreen();
        /* S07 V5: a refused element-fullscreen request falls back to
           the pseudo-fullscreen container — never to the native video
           player (which drops the overlay layer). */
        if (rp && rp.catch) rp.catch(function () { fsSetPseudo(true); });
        return true;
      }
      if (container && container.webkitRequestFullscreen) { container.webkitRequestFullscreen(); return true; }
    } catch (e) { /* fall through to pseudo-fullscreen */ }
    /* No element fullscreen (iPhone): expand the container itself so
       the film AND its overlays stay on screen together. */
    if (container) { fsSetPseudo(true); return true; }
    return false;
  }
  function fsArmGestureRestore() {
    if (!fsCardExit || fsRestoreArmed) return;
    if (typeof document.addEventListener !== "function") return;
    fsRestoreArmed = true;
    document.addEventListener("pointerdown", function () {
      fsRestoreArmed = false;
      if (fsCardExit) { fsCardExit = false; fsEnterPlayer(); }
    }, { once: true });
  }
  function fsRestoreAfterCard() {
    if (!fsCardExit) return;
    var sp = $("screen-player");
    if (sp && sp.hidden) { fsCardExit = false; return; }  // flow left the player (recap / enrollment) — stay out
    fsCardExit = false;
    if (!fsEnterPlayer()) { fsCardExit = true; fsArmGestureRestore(); }
  }

  function persist() {
    try {
      var log = { sessions: [] };
      var raw = window.localStorage.getItem(LOG_KEY);
      if (raw) { try { log = JSON.parse(raw); } catch (e) { log = { sessions: [] }; } }
      if (!log.sessions) log.sessions = [];
      var mine = null;
      for (var i = 0; i < log.sessions.length; i++) {
        if (log.sessions[i].id === S.sessionId) { mine = log.sessions[i]; break; }
      }
      if (!mine) {
        mine = { id: S.sessionId, startedAt: S.startedAt, viewer: viewer, events: [] };
        log.sessions.push(mine);
      }
      mine.events = S.events;
      mine.answers = S.answers;
      mine.demoPassage = resolveDemoPassage();
      mine.finished = S.finished;
      window.localStorage.setItem(LOG_KEY, JSON.stringify(log));
      window.localStorage.setItem(STATE_KEY, JSON.stringify({
        sessionId: S.sessionId, answers: S.answers, answerMeta: S.answerMeta, finished: S.finished, faqWatched: S.faqWatched
      }));
    } catch (e) { /* storage unavailable — session continues in memory */ }
    if (!$("debug-panel").hidden) renderDebug();
  }

  function logEvent(type, data) {
    var ev = { t: new Date().toISOString(), type: type };
    if (data) { for (var k in data) ev[k] = data[k]; }
    S.events.push(ev);
    persist();
  }

  function recordAnswer(it, value) {
    if (it.capture) S.answers[it.capture] = value;
    /* Item 14: the board's picks are known the moment this answer
       lands — start their recap-photo preloads now, minutes before
       s07 needs them. */
    if (it.capture === "dream_board") preloadPickImages();
    S.answerMeta[it.id] = { section: currentSection().id, value: value };
    logEvent("interaction_answered", { interaction: it.id, capture: it.capture || null, value: value });
    var tapName = TAP_NAMES[it.id];
    if (tapName) emitEvent("tap_answered", { tap: tapName, value: value });
    /* B31 (6b): the interaction rides to our CRM when lt is present —
       the value IS the summary for each card (lid pick, calculator
       result, board picks, belief, fork). */
    ltEvent("interaction", { interaction: it.id, choice: value });
    /* B44: an answer is the most precious progress there is — the
       server record updates the moment one lands. */
    reportProgress(true);
  }

  /* ---------------- our-CRM watch tracking (B31 workstream 6b) ----------------
   * ONLY when the link carries lt=<token>: POST {link_token, type,
   * payload} to the CRM's event endpoint. Fire-and-forget — sendBeacon
   * where possible, else fetch with keepalive — and every error is
   * swallowed: tracking must never block or delay playback. This is an
   * ADDITIONAL sink beside the §3 outbox / capture bridge, which are
   * untouched. */
  var LT_EVENTS_URL = "https://thewayout-crm.thewayoutlife.workers.dev/api/events";
  var ltSessionStarted = false;
  function ltEvent(type, payload) {
    if (!ltToken) return;
    var body;
    try { body = JSON.stringify({ link_token: ltToken, type: type, payload: payload || {} }); }
    catch (e) { return; }
    try {
      if (window.navigator && typeof window.navigator.sendBeacon === "function") {
        if (window.navigator.sendBeacon(LT_EVENTS_URL, body)) return;
      }
      if (typeof window.fetch === "function") {
        var p = window.fetch(LT_EVENTS_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: body,
          keepalive: true
        });
        if (p && p.catch) p.catch(function () { /* swallowed */ });
      }
    } catch (e) { /* fire-and-forget: tracking never breaks playback */ }
  }

  /* App events for the inviter-side listener (Kevin's list, 29 Dec
     2026): play_started fires ONCE per session at the first actual
     play — the viewer's Play press, beside session_started in
     playVideo(). playback_problem fires when a viewing genuinely
     fails — a media error, a terminal stall, or a start gate that
     never released — carrying the section, what went wrong, the
     seconds in, and the device and browser. Both ride every channel
     the player already reports on (the CRM event POST, the spec §3
     outbox, and the on-device ledger), so the listening app hears
     them wherever it listens for the existing section events. */
  var playStartedSent = false;
  function eventDevice() {
    var ua = "";
    try { ua = navigator.userAgent || ""; } catch (e) { ua = ""; }
    return { device: uaClass(), browser: ua };
  }
  function firePlayStarted() {
    if (playStartedSent) return;
    playStartedSent = true;
    var sec = null;
    try { sec = currentSection(); } catch (e) { sec = null; }
    var d = eventDevice();
    var detail = { section: sec ? sec.id : null, device: d.device, browser: d.browser };
    ltEvent("play_started", detail);
    emitEvent("play_started", detail);
    logEvent("play_started", detail);
  }
  function firePlaybackProblem(problem) {
    var sec = null;
    try { sec = currentSection(); } catch (e) { sec = null; }
    var d = eventDevice();
    var detail = {
      section: sec ? sec.id : null,
      problem: String(problem || "unknown"),
      at: video ? Math.round(video.currentTime || 0) : 0,
      device: d.device,
      browser: d.browser
    };
    ltEvent("playback_problem", detail);
    emitEvent("playback_problem", detail);
    logEvent("playback_problem", detail);
  }

  /* ---------------- event emission (spec §3) ----------------
   * The nine player events of the CRM <-> GHL integration spec §3. Every
   * event is queued in a local outbox (localStorage) carrying the spec's
   * envelope: link_id, ref, session_id, prospect_key (null until a capture
   * posts), ts (UTC ISO), player_version.
   *
   * CONFIG — the one wiring point: manifest.presentation.eventEndpoint.
   * It ships null: Kevin's CRM ingestion endpoint does not exist yet, so
   * the transport is a no-op, the player makes NO network calls, and
   * events accumulate in the outbox (visible in the ?debug=1 panel and
   * via TWPlayer.outbox()). When the CRM endpoint lands, set that one
   * value, re-run tools/sync-manifest.py, and queued events flush on
   * enqueue, on reconnect ('online'), and on page hide (sendBeacon).
   * The player NEVER posts to GoHighLevel — the CRM forwards
   * capture_submitted / enroll_clicked to GHL (spec §4). */

  var OUTBOX_KEY = "twayout.player.outbox.v1";
  var PLAYER_VERSION = "v1";
  var TAP_NAMES = {
    "I-00": "hook", "I-01": "belief", "I-04": "jar_lids",
    "I-09": "calculator", "I-10": "dreamboard", "I-11": "fork"
  };

  function eventEndpoint() {
    return (S.manifest && S.manifest.presentation && S.manifest.presentation.eventEndpoint) || null;
  }
  function linkId() {
    if (!viewer.ref) return null;
    try {
      var base = String(window.location.href || "").split(/[?#]/)[0];
      return (base || "") + "?ref=" + encodeURIComponent(viewer.ref);
    } catch (e) { return viewer.ref; }
  }
  function uaClass() {
    var ua = "";
    try { ua = (window.navigator && window.navigator.userAgent) || ""; } catch (e) { /* no navigator */ }
    return /Mobi|Android|iPhone|iPad|iPod/i.test(ua) ? "phone" : "desktop";
  }
  function loadOutbox() {
    try {
      var raw = window.localStorage.getItem(OUTBOX_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  function saveOutbox(arr) {
    try { window.localStorage.setItem(OUTBOX_KEY, JSON.stringify(arr)); } catch (e) { /* storage full/blocked */ }
  }
  function emitEvent(type, data) {
    var ev = {
      event: type,
      link_id: linkId(),
      ref: viewer.ref || null,
      session_id: S.sessionId,
      prospect_key: S.prospectKey || null,
      ts: new Date().toISOString(),
      player_version: PLAYER_VERSION
    };
    if (data) { for (var k in data) { if (Object.prototype.hasOwnProperty.call(data, k)) ev[k] = data[k]; } }
    var box = loadOutbox();
    box.push(ev);
    if (box.length > 500) box = box.slice(box.length - 500);
    saveOutbox(box);
    flushOutbox();
    return ev;
  }
  var flushTimer = null;
  function flushOutbox() {
    var url = eventEndpoint();
    if (!url) return;                              // no-op transport (default)
    if (typeof window.fetch !== "function") return;
    if (flushTimer) return;
    flushTimer = setTimeout(function () {
      flushTimer = null;
      var box = loadOutbox();
      if (!box.length) return;
      try {
        window.fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(box),
          keepalive: true
        }).then(function (r) {
          if (r && r.ok) {
            var now = loadOutbox();
            saveOutbox(now.slice(box.length));     // drop exactly what was sent
          }
        }).catch(function () { /* stays queued; retried on the next flush trigger */ });
      } catch (e) { /* stays queued */ }
    }, 250);
  }
  function flushOutboxBeacon() {
    var url = eventEndpoint();
    if (!url) return;
    var box = loadOutbox();
    if (!box.length) return;
    try {
      if (window.navigator && typeof window.navigator.sendBeacon === "function") {
        if (window.navigator.sendBeacon(url, JSON.stringify(box))) saveOutbox([]);
      }
    } catch (e) { /* stays queued */ }
  }

  /* Capture (spec §3 capture_submitted; payload in the §4 shape). The
   * player has no capture form of its own in v1 — the CRM's capture
   * surface calls TWPlayer.capture(fields) when its form posts. Sets
   * prospect_key for every later event in this session. */
  function submitCapture(fields) {
    fields = fields || {};
    var cap = {
      first_name: fields.first_name || fields.firstName || "",
      last_name: fields.last_name || fields.lastName || "",
      email: fields.email || "",
      phone: fields.phone || fields.mobile || ""
    };
    S.capture = cap;
    S.prospectKey = cap.phone || cap.email || null;
    var calc = S.answers.calculator_spend;
    var mo = calc ? (calc.backMonthly != null ? calc.backMonthly : calc.floorBackMonthly) : null;
    var belief = S.answerMeta["I-01"] ? S.answerMeta["I-01"].value : null;
    var lids = S.answerMeta["I-04"] ? S.answerMeta["I-04"].value : null;
    var board = (S.answers.dream_board && S.answers.dream_board.board) || {};
    var catOrder = ["ride", "home", "escape", "calendar", "legacy"];
    try {
      S.manifest.sections.forEach(function (sec) {
        sec.interactions.forEach(function (it) {
          if (it.id === "I-10" && it.categories) catOrder = it.categories.map(function (c) { return c.id; });
        });
      });
    } catch (e) { /* default order stands */ }
    var topCat = "";
    for (var ci = 0; ci < catOrder.length; ci++) {
      var entry = board[catOrder[ci]];
      if (entry && (entry.photo || entry.upload || entry.text)) { topCat = catOrder[ci]; break; }
    }
    var fork = S.answers.fork_choice;
    emitEvent("capture_submitted", {
      first_name: cap.first_name,
      last_name: cap.last_name,
      email: cap.email,
      phone: cap.phone,
      referred_by: viewer.ref || "",
      calculator_monthly: mo != null ? mo : 0,
      calculator_annual: mo != null ? Math.round(mo * 12 * 100) / 100 : 0,
      calculator_branch: calculatorBranch(mo),
      belief_answer: belief ? (belief.label || belief.option || "") : "",
      jar_lids: lids && lids.labels ? lids.labels.join(", ") : "",
      dreamboard_top_category: topCat,
      fork_choice: fork ? fork.option : "none",
      enroll_clicked_at: S.enrollClickedAt,
      session_id: S.sessionId
    });
    persist();
  }

  /* CRM capture bridge (Kevin, 27 Nov 2026): the CRM share/landing page
   * embeds this player and posts the squeeze-page capture the moment the
   * page loads — {type: "twayout:capture", fields: {first_name,
   * last_name, phone}} — from its own origins only. submitCapture already
   * reads exactly that fields shape (first_name/last_name/phone), so the
   * payload is handed over unchanged; capture_submitted then ties every
   * event in this viewing to the prospect. (The registration sits behind
   * the same typeof guard boot() uses, so the headless test shims — whose
   * window has no addEventListener — load the file unchanged; in any real
   * browser the listener registers exactly as Kevin specified.) */
  if (typeof window.addEventListener === "function") {
    window.addEventListener("message", function (e) {
      if (["https://www.lifeguardswayout.com", "https://lifeguardswayout.com", "https://starfish-crm.vercel.app"].indexOf(e.origin) < 0) return;
      if (e.data && e.data.type === "twayout:capture") submitCapture(e.data.fields);
    });
  }

  /* Calculator branch flag (spec §3 calculator_completed.branch; close
   * redraft Addendum 4). Derived from the SAME computation the I-09
   * readback uses: the readback's "small" band is the low-spend branch.
   * Threshold in force: I-09 resultReadback.thresholds.smallBelowMonthly
   * ($30/mo on the top-rate result) — Rob re-sets at markup; no new
   * threshold is invented here. No positive result = "skipped". */
  function calculatorBranch(monthly) {
    if (!(monthly > 0)) return "skipped";
    var small = 30;
    try {
      S.manifest.sections.forEach(function (sec) {
        sec.interactions.forEach(function (it) {
          if (it.id === "I-09" && it.resultReadback && it.resultReadback.thresholds) {
            small = it.resultReadback.thresholds.smallBelowMonthly;
          }
        });
      });
    } catch (e) { /* default stands */ }
    return monthly < small ? "low" : "standard";
  }

  /* Demo personalization (word map §10.1) — the player's text layer for
   * the demo beat. {name} = the prospect's name from the share link
   * (?name=); {inviter} = the inviter as the link carries it (?ref=, the
   * same value the start screen shows as "Invited by"). Blank name uses
   * the §10.1 recorded fallback opening; the inviter sentence is omitted
   * only when there is no inviter at all (§10.1 does not cover that case;
   * no wording invented). The film media itself is not touched. */
  function resolveDemoPassage() {
    var p = (S.manifest && S.manifest.personalization && S.manifest.personalization.demoPassage) || null;
    if (!p) return "";
    var open = viewer.name ? p.namedOpening.replace("{name}", viewer.name) : p.blankNameOpening;
    var parts = [open];
    if (viewer.ref) parts.push(p.inviterSentence.replace(/\{inviter\}/g, refDisplay()));
    parts.push(p.rest);
    return parts.join(" ");
  }

  /* ---------------- manifest ---------------- */

  /* ES ship: card-audio language swap — on a Spanish link, each
     interaction's audio fields are replaced in memory by their ES
     mirrors (the Kevin-approved Spanish card voices in Aria), so
     every renderer plays the Spanish card audio while the card flow
     itself is untouched. English links never enter here. */
  function applyCardAudioES(m) {
    function swapRb(rb) {
      if (!rb) return;
      if (rb.openerAudioES) rb.openerAudio = rb.openerAudioES;
      if (rb.variantAudioES) rb.variantAudio = rb.variantAudioES;
      if (rb.bridgeAudioES) rb.bridgeAudio = rb.bridgeAudioES;
      if (rb.variantAudioCAES && countryCA()) rb.variantAudioCA = rb.variantAudioCAES;
    }
    (m.sections || []).forEach(function (sec) {
      (sec.interactions || []).forEach(function (it) {
        if (it.audioES) it.audio = it.audioES;
        if (it.blueAudioES) it.blueAudio = it.blueAudioES;
        swapRb(it.resultReadback);
      });
    });
    var beats = m.endScreen && m.endScreen.recapBeats;
    if (beats) Object.keys(beats).forEach(function (bk) {
      var beat = beats[bk];
      if (!beat || typeof beat !== "object") return;
      Object.keys(beat).forEach(function (k) {
        var v = beat[k];
        if (v && typeof v === "object" && v.audioES) v.audio = v.audioES;
      });
    });
  }

  /* Spanish written layer (9 Dec 2026): the manifest's textES mirrors
     carry the approved Spanish card text; on ES links they swap over
     the English fields in memory, exactly like the card audio mirrors
     above, so every renderer (cards, calculator, Dream Board, recap)
     reads Spanish while US/CA behaviour is untouched. */
  function applyTextES(m) {
    function swapOpts(it, t) {
      if (!t.options) return;
      (it.options || []).forEach(function (o) {
        var s = t.options[o.id];
        if (!s) return;
        if (typeof s === "string") { o.label = s; return; }
        if (s.label) o.label = s.label;
        if (s.sub) o.sub = s.sub;
        if (s.title) o.title = s.title;
        if (s.step) o.step = s.step;
        if (s.bullets) o.bullets = s.bullets;
      });
    }
    function swapCats(it, t) {
      if (!t.categories) return;
      (it.categories || []).forEach(function (c) {
        var tc = t.categories[c.id];
        if (!tc) return;
        ["label", "rateNote", "reminders", "title", "descriptor", "validation"].forEach(function (k) {
          if (tc[k]) c[k] = tc[k];
        });
        function swapGallery(gal) {
          (gal || []).forEach(function (g) {
            var en = g.label;
            if (tc.labels && tc.labels[en]) g.label = tc.labels[en];
            if (tc.descriptions && tc.descriptions[en]) g.description = tc.descriptions[en];
          });
        }
        swapGallery(c.gallery);
        (c.subcategories || []).forEach(function (sub) {
          swapGallery(sub.gallery);
          if (t.subcategories && t.subcategories[sub.id]) sub.title = t.subcategories[sub.id];
        });
      });
    }
    (m.sections || []).forEach(function (sec) {
      (sec.interactions || []).forEach(function (it) {
        var t = it.textES;
        if (!t) return;
        ["question", "instruction", "title", "subtitle", "intro", "completeLine",
         "typedValidation", "textBackNote", "titleBlueWord", "blueValidation",
         "redValidation", "resultLabel", "resultFloorLabel", "takeBackLine"].forEach(function (k) {
          if (t[k]) it[k] = t[k];
        });
        if (t.validations) it.validations = t.validations;
        if (it.recap) {
          if (t.recapQuestionShort) it.recap.questionShort = t.recapQuestionShort;
          if (t.recapGoldenLine) it.recap.goldenLine = t.recapGoldenLine;
        }
        swapOpts(it, t);
        swapCats(it, t);
        if (t.readback && it.resultReadback) {
          var rb = it.resultReadback, r = t.readback;
          if (r.opener) rb.opener = r.opener;
          if (r.bridge) rb.bridge = r.bridge;
          if (r.variants) rb.variants = r.variants;
          if (r.variantsCA) rb.variantsCA = r.variantsCA;
        }
      });
    });
    if (m.endScreen) {
      if (m.endScreen.recapPatternES) m.endScreen.recapPattern = m.endScreen.recapPatternES;
      if (m.endScreen.recapTitleES) m.endScreen.recapTitle = m.endScreen.recapTitleES;
    }
    if (m.closeCover && m.closeCover.textES) {
      var cc = m.closeCover, ct = m.closeCover.textES;
      if (ct.kicker) cc.kicker = ct.kicker;
      if (ct.headingNamed) cc.headingNamed = ct.headingNamed;
      if (ct.headingAnon) cc.headingAnon = ct.headingAnon;
    }
  }

  function loadManifest() {
    function use(m) {
      if (!m || !m.sections || !m.sections.length) throw new Error("bad manifest");
      if (langES()) { applyCardAudioES(m); applyTextES(m); }
      S.manifest = m;
      boot();
    }
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      fetch("manifest.json", { cache: "no-store" })
        .then(function (r) { if (!r.ok) throw new Error("manifest http " + r.status); return r.json(); })
        .then(use)
        .catch(function () { use(window.PLAYER_MANIFEST); });
    } else {
      use(window.PLAYER_MANIFEST);
    }
  }

  /* ---------------- player transport ---------------- */

  var video, preloadVideo, prevVideo;

  /* Playback watchdog state (22 Nov 2026, stall-hardening pass). The flow
     previously depended entirely on timeupdate crossing an interaction's
     trigger point or on the video 'ended' event. If the media pipeline
     stalls (decoder/compositor hiccup, occluded-window throttling), neither
     is guaranteed: the film just sits there and no card ever opens — the
     dead-end Rob hit on his Mac. The watchdog below guarantees the flow can
     always move: a stalled tail still delivers its pending interaction, and
     a mid-section stall gets nudged, then reloaded once, instead of hanging
     forever with no visible state. */
  var playIntent = false;   // true between playVideo() and pauseVideo()
  var wdLastCT = -1, wdStallTicks = 0, wdRecoveries = 0;
  /* B38: true once the CURRENT load has proven playable (canplay /
     loadeddata on the active element). The watchdog's one media reload
     is gated on it — reloading a load that never became playable just
     re-parks the viewer on a black stage (the old s07 freeze). */
  var wdCanplaySeen = false;

  /* ---------------- seek guard: never forward past watched ----------------
     (27 Nov 2026, owner rule): a viewer may scrub BACK to any earlier
     point freely, but never FORWARD past the furthest position they have
     genuinely played to. Each video element gets its own guard: a
     watermark advanced only by continuous playback (timeupdate steps of
     <=1.5s while playing — a bigger jump is a seek, not watching), plus a
     'seeking' clamp pulling any target beyond watermark + 0.5s back to
     the watermark (this also governs the native iPhone fullscreen
     scrubber, which seeks the same element). The main element's watermark
     resets in loadSection — a new section starts at 0, nothing carries
     over; the FAQ element's resets per entry in openFaqEntry. */
  var mainSeek = null, faqSeek = null, fwdBtn = null;
  /* B38 (30 Nov 2026): the standby element carries its OWN seek guard —
     priming plays it, so its watermark grows; promotion resets it.
     guardFor keys on the ELEMENT (the video/preloadVideo role vars swap
     at promotion), activeSeek() is the guard of whichever element is
     currently the presentation element. */
  var preSeek = null, elMain0 = null, elPre0 = null;
  /* B66: a THIRD stage element joins the pool (the prev holder, created
     in boot) with its own guard — guardFor still keys on the physical
     element, so each element keeps its watermark across role swaps. */
  var prevSeek = null, elPrev0 = null;
  function guardFor(el) {
    if (el && elPre0 && el === elPre0) return preSeek;
    if (el && elPrev0 && el === elPrev0) return prevSeek;
    return mainSeek;
  }
  function activeSeek() { return guardFor(video) || mainSeek; }

  function makeSeekGuard(v, onMove, opts) {
    var g = { max: 0, lastCT: -1 };
    v.addEventListener("timeupdate", function () {
      var ct = v.currentTime;
      if (g.lastCT >= 0 && !v.paused && !v.seeking && ct >= g.lastCT && ct - g.lastCT <= 1.5) {
        if (ct > g.max) g.max = ct;
      }
      g.lastCT = ct;
      if (onMove) onMove();
    });
    v.addEventListener("seeking", function () {
      /* B31: a completed viewer (flag set) scrubs freely — no clamp.
         B42: the FAQ element's guard ALSO stands down for a
         sponsor-door session (faqDoorSession) — the door unlocks the
         FAQ only; the film's guards never receive the faq option. */
      if (!seekUnlocked && !(opts && opts.faq && faqDoorSession) && v.duration && v.currentTime > g.max + 0.5) {
        try { v.currentTime = g.max; } catch (e) { /* shim */ }
      }
      g.lastCT = v.currentTime;
      if (onMove) onMove();
    });
    v.addEventListener("seeked", function () { if (onMove) onMove(); });
    return g;
  }

  /* The Forward 15s button lives only in already-watched territory: it is
     visible exactly while the position sits behind the main watermark
     (after a rewind or a section restart) and hides at the watermark. */
  function updateForwardBtn() {
    if (!fwdBtn || !video || !activeSeek()) return;
    /* B31: after completion the Forward 15s button is always available. */
    fwdBtn.hidden = seekUnlocked ? false : !(video.currentTime < activeSeek().max - 0.25);
    /* B67: the overlay's Forward button never hides (it is part of
       the layout the viewer learns) — it dims at the watermark
       instead, and a tap there shows the same forward-limit note. */
    var tf = $("btn-t-fwd");
    if (tf && tf.classList) {
      if (seekUnlocked || video.currentTime < activeSeek().max - 0.25) tf.classList.remove("at-limit");
      else tf.classList.add("at-limit");
    }
  }

  /* A Forward tap that cannot advance (position already at the watermark
     — e.g. playback caught up in the moment before the button hid) must
     not look broken: show the owner's note by the controls for a few
     seconds. The wording lives in ONE place — manifest.json
     presentation.forwardLimitNote — so it can be reworded without a
     code hunt. */
  var fwdNoteTimer = null;
  function showForwardLimitNote() {
    var note = $("controls-note");
    var text = S.manifest && S.manifest.presentation && S.manifest.presentation.forwardLimitNote;
    if (!note || !text) return;
    if (langES()) return;  /* ES skip (Kevin, 29 Dec 2026): the note exists only in English */
    note.textContent = text;
    note.hidden = false;
    if (fwdNoteTimer) clearTimeout(fwdNoteTimer);
    fwdNoteTimer = setTimeout(function () { note.hidden = true; }, 4500);
    if (fwdNoteTimer && typeof fwdNoteTimer.unref === "function") fwdNoteTimer.unref();
  }

  /* ---------------- B35: backward navigation ----------------
   * Rob (30 Nov 2026): viewers need better ways BACK — a Back 15s
   * button, and a way into earlier sections, not only "Restart
   * section". Backward is FREE (it can never break the guided first
   * pass); forward rules are untouched — the watermark clamp above
   * still governs every forward seek, and the sections menu opens
   * only territory the viewer has genuinely reached: any section at
   * or before the current one, any section carrying a watched mark,
   * and everything once the completion unlock (B31) has fired. */
  var sectionsCtlEl = null;
  var sectionsToggleEl = null;
  var sectionsMenuEl = null;

  function sectionReached(idx) {
    if (seekUnlocked) return true;
    /* Entered is reached: loadSection records every legitimate entry
       in furthestSection, so a section the viewer arrived at stays
       open even before its first watched mark folds in — and after
       jumping back in front of it. */
    if (idx <= S.furthestSection) return true;
    var sec = S.manifest && S.manifest.sections[idx];
    return !!sec && (S.sectionMarks[sec.id] || 0) > 0;
  }

  /* Enter section idx at its start (or `fromEnd` seconds before its
     end), playing. The seek guard's watermark is restored from the
     per-section marks — the same restore startResumed performs — so
     territory the viewer already watched in that section stays
     freely scrub-able instead of being re-locked by loadSection's
     reset. Nothing here ever RAISES a mark: marks still grow only by
     genuine playback. */
  function jumpToSection(idx, fromEnd) {
    if (!S.manifest || idx < 0 || idx >= S.manifest.sections.length) return;
    /* B82 (13 Dec 2026): a sections-menu jump leaves the start state —
       the film is now playing the target section, so the start tap
       semantics end here. Before this, startArmed leaked onto the jumped
       section: Back/Fwd taps silently no-opped (their handlers stand
       down while armed) and the centre tap ran beginPlayback(), which
       fired the s01 opening hook over the jumped section (Rob's live
       s07 recording, 13 Dec 2026). */
    if (startArmed) {
      startArmed = false;
      var toJ = $("transport-overlay");
      if (toJ) toJ.classList.remove("start");
    }
    loadSection(idx);
    var sec = currentSection();
    var mark = Math.max(S.sectionMarks[sec.id] || 0, sectionStartOffset(sec));
    if (activeSeek()) activeSeek().max = mark;
    function land() {
      var pos = sectionStartOffset(sec);
      if (typeof fromEnd === "number" && video.duration && isFinite(video.duration)) {
        pos = Math.max(0, Math.min(video.duration - fromEnd, mark));
      }
      if (activeSeek()) activeSeek().lastCT = pos;
      try { video.currentTime = pos; } catch (e) { /* shim */ }
      updateForwardBtn();
      updateProgress();
    }
    if (typeof fromEnd === "number" && !(video.duration && isFinite(video.duration)) && video.addEventListener) {
      /* Section durations live in the media files, not the manifest:
         a cold element reports no duration until its metadata lands. */
      var landed = false;
      var onMeta = function () {
        if (landed) return; landed = true;
        if (video.removeEventListener) video.removeEventListener("loadedmetadata", onMeta);
        land();
      };
      video.addEventListener("loadedmetadata", onMeta);
    } else {
      land();
    }
    saveProgress();
    playVideo();
  }

  /* Back 15s: within the section it is a plain backward seek (free,
     like every backward scrub). Near a section start it crosses into
     the previous section, landing the overshoot seconds before that
     section's end. While a card is open the button stands down — the
     card's own Back control is the way out of a card. */
  function back15() {
    if (!video || !activeSeek() || !S.manifest) return;
    var ov = $("overlay");
    if (ov && !ov.hidden) return;
    if (S.pendingInteraction) return; // B41: pending card owns the flow
    /* Wedge fix (15 Dec 2026): while a standby start gate holds the
       INCOMING section, the visible element still holds the OUTGOING
       film — a plain seek from here rewinds a detached element and
       strands the session behind the gate (Rob's rewind at the
       S6->S7 boundary). Viewer intent wins: cancel the gate and
       re-enter the outgoing section 15s before its end through the
       normal jump machinery. */
    if (gateHold && gateHold.mode === "standby" && gateHold.idx === S.sectionIndex) {
      var backIdx = gateHold.idx - 1;
      clearGate(); unfreezeLayers(); hideSpinner();
      if (backIdx >= 0) { jumpToSection(backIdx, 15); return; }
    }
    var t = video.currentTime || 0;
    if (t >= 15) {
      try { video.currentTime = t - 15; } catch (e) { /* shim */ }
      updateForwardBtn();
      return;
    }
    if (S.sectionIndex <= 0) {
      try { video.currentTime = 0; } catch (e) { /* shim */ }
      updateForwardBtn();
      return;
    }
    jumpToSection(S.sectionIndex - 1, 15 - t);
  }

  /* Forward 15s: the shared step the Menu panel's button and the
     B67 overlay button both call. B31: unlocked viewers step
     forward freely (clamped only by the section's own duration);
     everyone else stops at the watermark, exactly as the seek
     guard enforces — and a tap that cannot advance shows the
     owner's note instead of looking broken. */
  function forward15() {
    if (!video || !activeSeek()) return;
    /* Wedge fix: a forward tap while a start gate holds this
       section is the viewer asking to start — route it to
       playVideo(), whose gate path releases a ready gate or keeps
       the honest wait. Never seek the element the gate owns. */
    if (gateHold && gateHold.idx === S.sectionIndex) { playVideo(); return; }
    var target = seekUnlocked
      ? (video.duration ? Math.min(video.currentTime + 15, video.duration) : video.currentTime + 15)
      : Math.min(video.currentTime + 15, activeSeek().max);
    if (target > video.currentTime + 0.05) {
      try { video.currentTime = target; } catch (e) { /* shim */ }
      updateForwardBtn();
    } else {
      showForwardLimitNote();
    }
  }

  function setSectionsMenu(open) {
    if (!sectionsMenuEl) return;
    sectionsMenuEl.hidden = !open;
    if (sectionsToggleEl && sectionsToggleEl.setAttribute) sectionsToggleEl.setAttribute("aria-expanded", open ? "true" : "false");
    if (sectionsCtlEl && sectionsCtlEl.classList) { if (open) sectionsCtlEl.classList.add("open"); else sectionsCtlEl.classList.remove("open"); }
  }
  function closeSectionsMenu() { setSectionsMenu(false); }
  function toggleSectionsMenu() { if (sectionsMenuEl) setSectionsMenu(!!sectionsMenuEl.hidden); }

  /* Items are rebuilt at every open: reachability changes as the
     viewer's marks grow. Locked items render disabled AND re-check
     reachability when tapped, so a stale menu can never become a
     forward skip. */
  function buildSectionsMenu() {
    if (!sectionsMenuEl || !S.manifest) return;
    sectionsMenuEl.replaceChildren();
    S.manifest.sections.forEach(function (sec, idx) {
      var b = el("button", "btn btn-ghost speed-btn section-item", sec.n + ". " + secTitle(sec));
      b.setAttribute("role", "menuitem");
      if (idx === S.sectionIndex) b.classList.add("active");
      if (!sectionReached(idx)) { b.classList.add("locked"); b.disabled = true; }
      b.addEventListener("click", function () {
        closeSectionsMenu();
        var ov = $("overlay");
        if (ov && !ov.hidden) return;
        if (S.pendingInteraction) return; // B41: pending card owns the flow
        if (!sectionReached(idx) || idx === S.sectionIndex) return;
        jumpToSection(idx);
      });
      sectionsMenuEl.appendChild(b);
    });
  }

  function currentSection() { return S.manifest.sections[S.sectionIndex]; }
  /* CA variant layer (8 Dec 2026): the SAME country flag the hook uses
     (viewer.country from ?country=CA) keys the Canadian variant — the
     section's fileCA media, titleCA section titles and FAQ entry
     titleCA strings. US links see none of it: every helper falls back
     to the shipped US string/file when the flag is off or the CA field
     is absent. */
  function countryCA() {
    var c = (viewer.country || "").trim().toUpperCase();
    return c === "CA" || c === "CANADA";
  }
  /* ES variant layer (8 Dec 2026): the SAME pattern on the language
     axis — a Spanish link (?lang=ES) plays each section's fileES
     media and reads its titleES; the language axis wins over the
     country axis where both carry a variant (the film itself is
     Spanish), and every helper falls back to the shipped string/file
     when the flag is off or the ES field is absent, so US and CA
     links are byte-identical in behavior. */
  function langES() {
    var l = (viewer.lang || "").trim().toUpperCase();
    return l === "ES" || l === "SPANISH";
  }
  function secTitle(sec) {
    if (langES() && sec.titleES) return sec.titleES;
    return (countryCA() && sec.titleCA) ? sec.titleCA : sec.title;
  }
  /* Portrait layer (13 Dec 2026, Rob: "Build the portrait wiring
     now"): a section may carry an optional filePortrait — the EN 9:16
     cut of the same section. The substitution happens ONLY inside the
     variant the viewer is already watching: it applies solely on the
     base-file path (a plain EN/US viewer), never on the ES path and
     never on the CA path — Spanish and Canadian viewers keep their own
     variant file even in a portrait viewport, because the portrait
     files are EN-only (wrong language / wrong pricing otherwise). The
     viewport test is aspect at the moment of the call: mediaUrl runs
     at section start (loadSection) and when the pool primes a
     neighbour; the promote guards below re-check the primed element's
     src against a fresh mediaUrl at the section boundary, so a
     rotation between prime and start can never serve the other
     aspect's file. No mid-section swapping: nothing re-evaluates the
     choice while a section plays. Landscape/desktop viewers never see
     any of it — the base path is byte-identical to before. */
  function portraitViewport() {
    try {
      return !!(window.innerWidth && window.innerHeight && window.innerWidth < window.innerHeight);
    } catch (e) { return false; }
  }
  function portraitFileFor(sec) {
    if (!sec || !sec.filePortrait) return null;
    if (langES() || countryCA()) return null;
    return portraitViewport() ? sec.filePortrait : null;
  }

  /* ---------------- s07 variant films (staging, 17 Dec 2026) ----
     Personalization by FILE SELECTION, replacing the runtime
     clip-swap recap (belief swap / low-numbers swap / average skip
     / hook tie-back). The swap architecture failed repeatedly on
     real iOS Safari — three runtime systems (the swap state
     machines, the average-skip seek, the picture-presence ladder)
     took turns pausing and seeking one playhead inside the recap,
     and a deep-linked session whose stored answers never restored
     ran the no-answer omission into the same machinery. The staging
     manifest's s07 section carries a variantsPortrait table:
     complete portrait films with the recap baked in, one per
     answer combination (belief Y/N/A x numbers L/S/H; the
     skipped-calculator path shares the S film and differs only in
     its painted chips). mediaUrl resolves the variant file BEFORE
     the section starts and latches the descriptor; while a variant
     is latched for the playing section, the four swap syncs stand
     down, the swap-clip preloads are skipped, s07 chip beats run
     on translated windows (s07BeatShift), and the fork timing
     translates by the same offsets. No mid-playback element swaps
     remain in the recap path. Landscape / ES / CA never enter
     here: the table is read only on the portrait-file branch. */
  var s07Variant = null; // { key, dB, dN, file } latched at mediaUrl time
  function s07VariantFor(sec) {
    if (!sec || sec.id !== "s07") return null;
    if (langES() || countryCA()) return null;
    /* B111 (staging, Dream Board batch, 18 Dec 2026): landscape gets
       the same file-selection treatment via variantsLandscape. The
       recap's runtime swaps hard-stopped the film — and its music —
       on every choice path; baked landscape variants take the swaps
       out of the landscape path too, so the music runs unbroken
       through every recap variant and choice path. Portrait keeps
       variantsPortrait; ES/CA keep their single films + swaps. */
    var vt = portraitViewport() ? sec.variantsPortrait : sec.variantsLandscape;
    if (!vt) return null;
    var bv = storedAnswerValue("I-01");
    var belief = "A";
    if (bv && bv.option === "not_anymore") belief = "N";
    else if (bv && bv.option === "yes_i_do") belief = "Y";
    var mo = calcResultMonthly();
    var num;
    if (mo == null) num = "T";
    else if (calculatorBranch(mo) === "low") num = "L";
    else if (mo >= CALC_AVERAGE_MONTHLY) num = "H";
    else num = "S";
    var file = vt.files && vt.files[belief + "-" + (num === "T" ? "S" : num)];
    if (!file) return null;
    return {
      key: belief + "-" + num, file: file, ls: !portraitViewport(),
      dB: (vt.belief && typeof vt.belief[belief] === "number") ? vt.belief[belief] : 0,
      dN: (vt.numbers && typeof vt.numbers[num] === "number") ? vt.numbers[num] : 0,
      ins: (vt && vt.insertShift) || null
    };
  }
  function s07Section() {
    if (!S.manifest || !S.manifest.sections) return null;
    for (var i = 0; i < S.manifest.sections.length; i++) {
      if (S.manifest.sections[i].id === "s07") return S.manifest.sections[i];
    }
    return null;
  }
  function s07VariantEngaged() { return !!s07VariantFor(s07Section()); }
  function s07VariantActive() {
    var sec = null;
    try { sec = currentSection(); } catch (e) { /* boot */ }
    return !!(s07Variant && sec && sec.id === "s07");
  }
  /* Chip-beat window translation for variant films: beats at/after
     the pick montage (base 29.60) shift by dB + dN; the numbers
     reveal beats between the two edit regions shift by dB alone.
     No s07 beats exist inside either edit region, so the two-step
     rule is exact for every s07 beat in the manifest set.
     B115 (20 Dec 2026): a third term joins the two — the insertion
     shift below, which is not a variant delta at all. */
  function s07BeatShift(b) {
    if (!b || b.sec !== "s07") return 0;
    var sh = 0;
    /* B120 (20 Dec 2026): postInsert beats (the Dream Board passage
       hold + Define/Learn/Do beats in chipBeatData) are authored in
       WITH-insert coordinates — they live inside the inserted block,
       which has no base-timeline extent, so the insert delta must
       NOT be added to them. Both edit regions precede the cut, so on
       a variant film they translate by dB + dN exactly like every
       other post-montage beat (verified against the builds: the
       N-L variant's spoken "Define" lands at base + dB + dN to the
       frame); on the EN base film they stand as authored. ES/CA
       films carry no insertion, and the syncChips gate below never
       admits these beats there. */
    if (b.postInsert) {
      if (langES() || countryCA()) return 0;
      return s07Variant ? s07Variant.dB + s07Variant.dN : 0;
    }
    /* The v14 Dream Board batch inserted 15.0667s into every s07
       film at base 52.3333s (build-v14.py: INS_FRAME 1570,
       INS_FRAMES 452) and updated the manifest's fork timing and
       duration, but never the chip-beat windows — every beat
       at/after the cut fired 15.07s early on the v14 films (Rob's
       S7 close report, 20 Dec 2026: the savings number started
       early and left early). The insertion is declared in the
       manifest — insertShift on the latched variant's table, else
       on the s07 section itself for the EN base film — never
       hard-coded here: a beat whose base start is at/after the
       cut gains the delta. ES/CA films carry no insertion, and
       no descriptor applies to them. The decision keys on the
       beat's base start for both window ends (syncChips and
       s07BeatWin apply this one value to from and to alike), so
       board-legacy (49.67-52.67), which straddles the cut on the
       held Dream Board frame, keeps its unshifted window exactly
       as the v14 builders left it. */
    var insDesc = null;
    if (s07Variant && s07Variant.ins) insDesc = s07Variant.ins;
    else if (!langES() && !countryCA()) { var secI = s07Section(); if (secI) insDesc = secI.insertShift || null; }
    if (insDesc && typeof insDesc.at === "number" && typeof insDesc.delta === "number" && b.from >= insDesc.at) sh += insDesc.delta;
    if (!s07Variant) return sh;
    return sh + s07Variant.dB + (b.from >= 29.60 ? s07Variant.dN : 0);
  }
  function s07BeatWin(b) {
    var sh = s07BeatShift(b);
    return [b.from + sh, b.to + sh];
  }
  /* B120: the insertion exists only on EN paths — the variant tables
     and the EN base film declare it; the ES/CA films were never given
     the block. postInsert beats are admitted only while the playing
     path carries it (the same condition s07BeatShift's insDesc
     resolution uses). */
  function s07InsertApplies() {
    if (langES() || countryCA()) return false;
    if (s07Variant) return !!s07Variant.ins;
    var secI = s07Section();
    return !!(secI && secI.insertShift);
  }

  function mediaUrl(sec) {
    var f = sec.file;
    if (langES() && sec.fileES) f = sec.fileES;
    else if (countryCA() && sec.fileCA) f = sec.fileCA;
    else { var pf = portraitFileFor(sec); if (pf) f = pf; }
    if (sec && sec.id === "s07") {
      var vr = s07VariantFor(sec);
      if (vr) { s07Variant = vr; f = vr.file; }
      else s07Variant = null;
    }
    return (S.manifest.presentation.mediaBase || "") + f;
  }

  /* ES fix swap (9 Dec 2026): an interaction may carry a language-keyed
     timing (timingES) for the Spanish cut's own beats — the I-11 fork is
     the case: its absolute 257.56 was tuned to the English 266.6s cut and
     fired ~21s early against the 278.655s Spanish cut, whose fork question
     completes at 269.11. On Spanish links the ES timing governs; every
     other link reads the shipped timing, unchanged frame-for-frame. */
  function timingFor(it) {
    if (langES() && it.timingES) return it.timingES;
    /* S07 variant films: the fork's absolute trigger sits after
       both edit regions in the base film, so on a variant film it
       translates by dB + dN (the latched descriptor). Every
       consumer compares against the element's own currentTime, so
       translating here keeps them all on the variant timeline. */
    if (it && it.id === "I-11" && s07Variant && it.timing && it.timing.mode === "at") {
      /* B111 (staging): a landscape variant film carries the landscape
         cut's own fork beat — timingLandscape is its base, translated
         by the same dB + dN. The portrait base (timing) is untouched. */
      var base = (s07Variant.ls && it.timingLandscape) ? it.timingLandscape : it.timing;
      var cp = {};
      for (var k in base) cp[k] = base[k];
      cp.atSeconds = (base.atSeconds || 0) + s07Variant.dB + s07Variant.dN;
      return cp;
    }
    return it.timing;
  }

  function showScreen(id) {
    ["screen-start", "screen-player", "screen-end", "screen-enroll", "screen-faq", "screen-faq-entry", "screen-board"].forEach(function (s) {
      var n = $(s);
      if (n) n.hidden = s !== id;
    });
  }

  /* Section start skip (B27, 28 Nov 2026): a section may declare a
     startSkip in the manifest — when the named capture already exists in
     state, the section starts at the given file-local offset instead of
     0. s04 is the case: its first 0.6s are the tail of the calculator
     intro question the viewer just answered in the I-09 card (see the
     manifest note for the measured timings). Everywhere else this is 0
     and behavior is exactly as before. */
  function sectionStartOffset(sec) {
    var sk = sec && sec.startSkip;
    if (sk && sk.whenCapture && S.answers[sk.whenCapture]) return sk.atSeconds || 0;
    return 0;
  }

  /* ---------------- name chips over baked film labels (B28) ----------------
     (28 Nov 2026; spec: files/team-build-visual-invites-animation-note-
     20261128.md incl. the close-stacking addendum, plus Rob's contacts-
     pick clarification and the Stooge full names.) The film's Step 3
     demo, team-line visual and Section 7 stacking animation carry baked
     labels ("Maria", "James", "ROB", "YOU", "INVITER"). The player lays
     timed chips over them, filled per viewer: the picked contact and
     every "YOU" become the VIEWER's first name, "ROB"/"INVITER" become
     the INVITER's first name, and the inviter's other three invites are
     always Larry Stooge, Moe Stooge and Curly Stooge. Positions are % of
     the 1280x720 frame, measured off the fixpass5 master frame grabs;
     cover chips carry the frame's own sampled background colour, added
     labels (nothing baked beneath) are bare text in the film's label
     style. Two beats are deliberately NOT chipped (evidence in
     hidden_files/close-team-build-proof-20261128/): the stacking WAIT
     phase, where the viewer's figure animates to the bottom of the
     stack (a static chip cannot track it), and Curly's fourth circle in
     the stacking layout, which the film does not draw — both are
     bake-in items for the next film pass. Chips are passive (no pointer
     events, below the card overlay) and purely time-driven, so seeking
     back and forth re-syncs them like the picture itself. */
  function inviterFirstName() { var d = refDisplay(); return d ? d.split(" ")[0] : ""; }

  /* Chip factory, shared by chipBeatData() and manifestNameOverlayBeats().
     It used to be nested inside chipBeatData(), which silently broke the
     manifest overlay path: manifestNameOverlayBeats() called C() out of
     scope, the ReferenceError was swallowed by its own try/catch, and the
     manifest "Maria" windows never built a single chip (fixed 5 Dec 2026). */
  function C(x, y, w, h, text, o) {
    o = o || {};
    return { x: x, y: y, w: w, h: h, text: text, bg: o.bg || null, color: o.color || "#FFFFFF",
      fs: o.fs || 2.7, weight: o.weight || 800, italic: !!o.italic, upper: !!o.upper,
      circle: !!o.circle, align: o.align || "left", pad: o.pad || 0, cond: o.cond || null,
      font: o.font || null,
      maxChars: o.maxChars || 0, dyn: o.dyn || null, fitChars: o.fitChars || 0,
      ringDash: o.ringDash || null, ringMaskTop: o.ringMaskTop || 0,
      ringSvg: o.ringSvg || null,
      pick: o.pick || null, pickText: o.pickText || null, collage: !!o.collage,
      boardNote: !!o.boardNote };
  }

  function chipBeatData() {
    /* B40 item 2b (Rob, 30 Nov 2026): the viewer fallback is the
       neutral "You" — the demo prospect IS the viewer, so with no name
       in state the demo's spots carry YOU/You, never the film's baked
       placeholder ("Maria" in the contacts, "Welcome, Alicia" on the
       recipient screen). Every viewer chip below therefore builds
       unconditionally; a placeholder name must be impossible for any
       viewer to see, name or no name. */
    var V = viewer.name || "You", I = inviterFirstName();
    /* B39: labels beside avatars carry FIRST names only (Rob, 30 Nov
       2026) — the viewer's avatar labels use the first name too. */
    var V1 = V ? V.split(" ")[0] : V;
    var STG = ["Larry Stooge", "Moe Stooge", "Curly Stooge"];
    var LIST_BG = "#F3F4F7", UI_TEXT = "#202932", HDR_BG = "#2C6CE8", PAGE_BG = "#FFFFFF", PHONE_NAVY = "#0B295B";
    function listChips(narrow) {
      // B30 (28 Nov 2026): the three Stooge rows are baked into the film
      // (Larry Stooge / Moe Stooge / Curly Stooge); only the viewer's own
      // row still takes a chip.
      // S06 V6 (6 Dec 2026): geometry re-measured on the natively
      // re-rendered list — avatar disc now y 31.70 / h 6.25 (was
      // 31.80 / 5.83). The demo-list-2 call passes narrow: its name
      // chip is w 12.0 instead of 13.7 so it ends at x 700 and never
      // paints over row 1's "✓ Sent" badge (ink from x 716) once the
      // badges pop at 15.90-16.97.
      var fills = ["#3377F2", "#2557D6", "#5B9CEE", "#1B2D3C"];
      var cys = [34.72];
      var names = [V];
      var out = [];
      cys.forEach(function (cy, i) {
        var cond = null; /* B40 2b: the viewer's row always renders (name or "You") */
        out.push(C(42.66, cy - 2.6, narrow ? 12.0 : 13.7, 5.2, names[i], { bg: LIST_BG, color: UI_TEXT, fs: 3.3, weight: 600, pad: 0.55, cond: cond, maxChars: 13 }));
        out.push(C(39.06, cy - 3.02, 3.28, 6.25, names[i].charAt(0), { bg: fills[i], fs: 2.9, weight: 700, circle: true, align: "center", cond: cond }));
      });
      return out;
    }
    function contactChips(name, initial, avatarFill, cond) {
      return [
        C(39.3, 7.6, 15.5, 5.4, name, { bg: "linear-gradient(90deg, #2B6DE9 0%, #245EDB 100%)", fs: 4.2, weight: 800, pad: 0.35, cond: cond, maxChars: 12 }),
        C(46.25, 25.97, 7.5, 13.33, initial, { bg: avatarFill, fs: 6.0, weight: 800, circle: true, align: "center", cond: cond }),
        C(43.5, 41.8, 13, 5.0, name, { bg: "#F4F3F6", color: UI_TEXT, fs: 3.6, weight: 800, align: "center", cond: cond, maxChars: 14 })
      ];
    }
    /* S06 V6 (6 Dec 2026): the recipient-phone welcome insert's chips —
       the viewer's first name over the baked "Maria" in "Welcome,
       Maria" and the INVITER's first name over the baked "Rob" in
       "Sent to you by Rob".
       WELCOME-CHIP TYPOGRAPHY FIX (6 Dec 2026, Rob's screenshot: the
       painted name read as a mismatched second piece of type —
       smaller, lighter, raised, crowding the comma): both chips were
       re-measured against the SERVED s06 frames (1280x720; the local
       s06-final-v10 web encode is byte-identical to the served file).
       The baked name slot: "Maria" ink x 679-765, cap top y 363,
       baseline y 393.5, and it IS Barlow Semi Condensed 700 — a
       template match of the film's own glyphs scores IoU 0.963 at a
       41px font size (cap height 30px). The old chip ran fs 4.2
       (30px -> cap ~22px) from x 663, painting over the baked comma
       (ink x 661-667) and floating its baseline ~7px high. The fix
       paints the name exactly as the film paints "Maria": fs 5.69
       (41px), text origin x 677 (pad puts the first glyph's ink at
       679, a clean 12px after the comma), box from x 669 (right of
       the comma; its tail still peeks below the box) to the phone
       display's right edge (x 794; display ends ~798), box centre
       y 377.5 so the flex-centred line box drops the baseline on
       393.5 (Barlow's (ascent-descent)/2 at 41px = 16.0). Long names
       shrink to stay inside the phone (maxChars 5.7: a 6-char name
       paints at 95%, an 11-char at 52%). Background is the slot's own
       sampled navy #042253 (the old #092759 read as a visible patch).
       The sender line is a different face: template matching puts it
       in Nunito (the baked "Rob" ink is 34px wide at cap 14; Barlow
       renders 28px, Nunito 800 renders 34px, IoU 0.692 — best of 14
       candidates), so the sender chip now renders in Nunito 800 at
       fs 2.64 (19px, cap 14), origin x 685 (ink at 686, as baked),
       baseline on the line's 466.5 (centre 460.0, (A-D)/2 = 6.5),
       in the line's own sampled colour #C1DDFF (the old #D6E2F8
       painted the name brighter than the rest of its line). */
    function welcomeChips() {
      var WFONT = "'Barlow Semi Condensed', 'Montserrat', sans-serif";
      var NFONT = "'Nunito', 'Montserrat', sans-serif";
      /* The maxChars shrink scales the font, and a smaller font's
         baseline rides up toward the box centre by 16*(1-scale) px —
         so the box grows downward by twice that (top edge pinned:
         it must always cover the baked cap tops at y 363) and the
         painted baseline holds at 393.5 at any name length. */
      var sc = (V1 && V1.length > 5.7) ? 5.7 / V1.length : 1;
      var nameH = 5.60 + 4.444 * (1 - sc);
      return [
        C(52.27, 49.63, 9.77, nameH, V1, { bg: "#042253", color: "#FFFFFF", fs: 5.69, weight: 700, font: WFONT, pad: 0.63, maxChars: 5.7 }),
        C(53.28, 62.36, 8.36, 3.06, I, { bg: "#042253", color: "#C1DDFF", fs: 2.64, weight: 800, font: NFONT, pad: 0.23, cond: "inviter", maxChars: 10 })
      ];
    }
    /* S06 PORTRAIT DEMO GEOMETRY (15 Dec 2026): the portrait cut's
       phone demo is a different render — the phone fills the 1080x1920
       frame — so the landscape-measured chips above land mid-word on
       it ("MariaRob", "Activity · RobMaria"). The factories below are
       frame-measured on the portrait film itself (b88 portrait master,
       grabs at 6.9 / 10.0 / 13.4 / 15.35 / 17.6 / 24.0s, verified by
       column scans and composite fits; the portrait edit's cut points
       are identical to landscape: 5.6 / 8.333 / 11.567 / 15.2 / 15.5 /
       19.7 / 28.767). Baked slots: list row 1 — disc x 155-268,
       y 613-726; name ink x 308-476, cap y 652-693 (cap 41px).
       Contact — header name ink x 175-447, cap y 165-227; disc
       x 409-650, y 507-747, letter cap 127px; name under disc ink
       x 428-630, cap y 838-883. Welcome — "Maria" ink x 635-862,
       cap y 992-1049 (cap 57px; a template match puts the slot in
       Montserrat 800 — "Maria" renders 230px wide at the cap-matched
       size vs the baked 227px); sender "Rob" ink x 655-741, cap
       y 1206-1241, ascender top y 1204, line colour median #B6D2FB.
       Activity header — "Maria" ink x 680-937, cap y 178-241
       (manifest window maria-activity-p). Backgrounds are the slots'
       own sampled colours (list/page #EFF0F3, contact header
       gradient #2768E7 -> #2462E0, disc fill #2D71EF, welcome navy
       #032153). Font sizes are set off the baked cap heights;
       baselines are placed with the same flex-centre math as the
       landscape pass. Beats built from these factories carry
       aspect:"portrait" and paint only while the portrait file
       plays (chipAspectNow, B90). */
    function listChipsP(narrow) {
      return [
        C(27.78, 32.67, narrow ? 33.0 : 37.0, 4.6, V, { bg: "#EFF0F3", color: "#252D32", fs: 3.07, weight: 600, pad: 0.7, maxChars: 13 }),
        C(14.35, 31.93, 10.46, 5.89, V.charAt(0), { bg: "#3377F2", fs: 4.43, weight: 700, circle: true, align: "center" })
      ];
    }
    function contactChipsP(name, initial) {
      return [
        C(15.56, 7.05, 34.7, 6.25, name, { bg: "linear-gradient(180deg, #2768E7 0%, #2462E0 100%)", fs: 4.61, weight: 800, pad: 0.65, maxChars: 12 }),
        C(37.87, 26.41, 22.31, 12.5, initial, { bg: "#2D71EF", fs: 9.43, weight: 800, circle: true, align: "center" }),
        C(35.98, 42.45, 26.0, 4.69, name, { bg: "#EFF0F3", color: "#202932", fs: 3.35, weight: 800, align: "center", maxChars: 14 })
      ];
    }
    function welcomeChipsP() {
      var NFONT = "'Nunito', 'Montserrat', sans-serif";
      /* Same shrink compensation as the landscape welcome chip: as
         maxChars shrinks the font, the box grows downward (top edge
         pinned above the baked ink tops at y 969) so the painted
         baseline holds at y 1049 at any name length. */
      var sc = (V1 && V1.length > 5.7) ? 5.7 / V1.length : 1;
      var nameH = 7.6 + 3.02 * (1 - sc);
      return [
        C(56.67, 49.35, 31.5, nameH, V1, { bg: "#032153", color: "#FFFFFF", fs: 4.24, weight: 800, pad: 2.1, maxChars: 5.7 }),
        C(59.91, 62.5, 24.0, 2.6, I, { bg: "#032153", color: "#B6D2FB", fs: 2.51, weight: 800, font: NFONT, pad: 0.7, cond: "inviter", maxChars: 10 })
      ];
    }
    /* S06 DIAGRAM DOUBLING FIX (6 Dec 2026, Rob's screenshot): the
       v8-v12 film fixes settled the two-team diagram's baked labels as
       FIRST NAMES ONLY (LARRY / MOE / CURLY, italic) and baked ROB at
       the top of the chain — but this beat still painted its B39-era
       covers: an inviter chip under the baked ROB, and first-name
       Stooge covers that were authored to hide the OLD baked FULL
       names ("LARRY STOOGE"). Every cover sat ~2-6% BELOW its baked
       label, so each name read TWICE (Rob: "Larry Larry Mo Mo and
       curly curly"). The inviter cover and all three Stooge covers
       are REMOVED — the film carries those labels now. The one
       personalization that matters stays: the YOU slot takes the
       VIEWER's first name. Its cover is re-measured on the served
       s06-v12 frames: baked YOU ink x 54.92-58.67% / y 49.17-51.11%
       (cap height 15px), local navy a uniform #0D1F39 across the
       label rows. The new box (x 53.9, y 48.3, w 12.0, h 3.7)
       contains the ink with ~0.9% margins, centres its text on the
       baked label's centre (50.14%), starts its ink at x 54.3%
       (pad 0.4 — the baked ROB label's own left edge), and renders
       in the diagram's label style (800 italic, fs 2.9 = the baked
       15px cap height). maxChars 10 shrinks long names to fit the
       wider box instead of clipping at its edge. */
    /* D9 (16 Dec 2026, Rob's staging catch): the inviter cover
       removed by the 6 Dec doubling fix is restored, re-measured
       on the served film — baked ROB ink x 55.0-58.6 / y 24.31-
       26.25 on the seat's own band #03183B (the YOU seat's band
       below is #0D1F39). Without it the top of the chain read the
       baked placeholder "ROB" for every viewer; the top seat is
       the INVITER (B28 design), the YOU seat is the viewer. */
    function teamCovers() {
      return [
        C(53.9, 23.4, 12.0, 3.7, I, { bg: "#03183B", fs: 2.9, weight: 800, italic: true, upper: true, pad: 0.4, cond: "inviter", maxChars: 10 }),
        C(53.9, 48.3, 12.0, 3.7, V1, { bg: "#0D1F39", fs: 2.9, weight: 800, italic: true, upper: true, pad: 0.4, maxChars: 10 })
      ];
    }
    /* D10 v3 (16 Dec 2026, DEFECT-REPORT-3B): the Spanish film holds
       a frozen entrance composite — the two-team diagram under the
       hand-up caption — from its cut-in at frame 2008 (66.933s)
       until the settled diagram cuts in at frame 2062 (68.733s).
       The composite's top seat is the ENTRANCE seat: baked ROB ink
       x 54.38-57.73% / y 27.78-29.58% (frame-measured on the served
       ES film), on the same #03183B band as the settled seat. The
       entrance window therefore gets its own inviter cover, built
       like the settled one (same box size and style; the box is the
       settled box's construction shifted onto the entrance ink:
       ink centre 56.06 / 28.68, box x = centre - 2.9, y = centre
       - 1.88). The lower seat gets NO cover in this window: the
       caption line crosses it and the baked TU sits behind the
       caption bar — a cover there would eat the caption's "UNA". */
    function teamCoverESX() {
      return [
        C(53.2, 26.8, 12.0, 3.7, I, { bg: "#03183B", fs: 2.9, weight: 800, italic: true, upper: true, pad: 0.4, cond: "inviter", maxChars: 10 })
      ];
    }
    /* GO LEADER NAME CHIP (7 Dec 2026, Rob): Rob caught the team-2
       cover bleeding 0.61s onto the Go Leader slide (the slide cuts
       in at 76.267; the beat ran to 76.88), painting the viewer's
       name at the old YOU spot — mid-figure, across the slide's
       "Team 2" label — for a split second. He likes the viewer
       named as the leader on this slide, so the slide gets its OWN
       beat for its full span (frame-measured on s06-v12: slide
       frames 2288-2924 at 30fps = 76.267-97.500) with the chip
       moved UP beside the leader figure's head: head centre
       x ~50.5%, right edge ~53.7%, head band y ~35.4-47.4% across
       the slide's slow push-in (frames 76.3 / 85 / 97). The chip
       (x 54.5, y 38.6, w 13.5, h 3.7) starts just right of the head
       and centres on it, covering only white ground at every zoom
       state — "Team 2" (y >= 48.6) and the connector lines stay
       fully readable. Same house treatment as the diagram labels
       (navy #0D1F39 tag, 800 italic, uppercase, the viewer's first
       name, "YOU" fallback via V1); maxChars 11 shrinks long names
       to fit instead of clipping. Log:
       s06-go-leader-chip-fix-log-20261207.md. */
    function goLeaderChips() {
      return [
        C(54.5, 38.6, 13.5, 3.7, V1, { bg: "#0D1F39", fs: 3.0, weight: 800, italic: true, upper: true, pad: 0.4, maxChars: 11 })
      ];
    }
    /* S06 PORTRAIT DIAGRAM + GO LEADER (15 Dec 2026, Rob): these
       two beats never had portrait variants, so on the 9:16 cut the
       landscape boxes painted — the YOU cover sat off the portrait
       diagram's baked YOU (the viewer's name read through it as
       "ROBU") and the Go Leader name chip landed on the slide's
       Team 1 cluster. Rob's ruling: the person's name sits next to
       the LEADER, not next to the person in their first team.
       Portrait geometry frame-measured on the staging portrait film
       (s06-portrait-v3): the diagram's YOU ink spans x 59.91-68.61% /
       y 49.06-50.52% on the label's own uniform navy #0D1F39, cap
       ~28px on the 1920 frame. CORRECTED 16 Dec 2026 (Rob's staging
       catch: the name read "ROI…"): fs is HEIGHT-relative, so
       fs 3.0 on the 1920 frame renders a ~41px cap and ~140px of
       Montserrat 800 italic for "ROB" — wider than the old
       10.5%-of-WIDTH box (113px) — and .nchip's overflow:hidden
       sliced the final glyph for the whole fan window. fs 2.05
       renders the baked ~28px cap; the box is widened to 14.0%
       (the film right of the label is clean navy past x 76% for
       the whole window, frame-checked) and maxChars 4 makes the
       shrink engage before a longer name can reach the box edge. On the Go Leader slide the
       leader's head rides top-centre-right (centre x ~70-73% across
       the slow push-in, right edge <= 78.2%); the chip starts at
       x 79.5% — beside the leader, clear of the head at every zoom
       state, above the Team 2 label (top ~32.5%) — in the landscape
       chip's own style. */
    function teamCoversP() {
      return [
        C(59.1, 28.6, 14.0, 3.2, I, { bg: "#03183B", fs: 2.05, weight: 800, italic: true, upper: true, pad: 0.4, cond: "inviter", maxChars: 4 }),
        C(59.3, 48.2, 14.0, 3.2, V1, { bg: "#0D1F39", fs: 2.05, weight: 800, italic: true, upper: true, pad: 0.4, maxChars: 4 })
      ];
    }
    function goLeaderChipsP() {
      return [
        /* RANDY FIX (19 Dec 2026): the portrait Go Leader name chip clipped
           the viewer's name at the box edge ("RAN" for RANDY, "ORRIN" cut on
           Orrin's link — Randy's + Rob's catches on the live player). fs is
           HEIGHT-relative: fs 3.0 on the 1920 frame renders ~57.6px, so a
           5-letter name is ~200-221px wide against the 13.5%-of-width box
           (145.8px), and maxChars 11 never engaged the shrink for real
           names. Now mirrors the settled teamCoversP treatment on the same
           page (16 Dec 2026): fs 2.05 + maxChars 4 — the shrink engages
           before a longer name can reach the box edge (RANDY ~121px,
           ORRIN ~109px at the 1080x1920 frame). Landscape chip untouched:
           its 13.5% box is 172.8px against a 21.6px font and fits.
           (Restored 19 Dec by the calc/board fix: the B112 close-redesign
           deploy was built on a base that predated this fix and silently
           reverted it on staging.) */
        C(79.5, 27.3, 13.5, 3.7, V1, { bg: "#0D1F39", fs: 2.05, weight: 800, italic: true, upper: true, pad: 0.4, maxChars: 4 })
      ];
    }
    function stackChips(which) {
      // B30 (28 Nov 2026): stacking rebuilt in the film — four circles below
      // the viewer (friend + Larry/Moe/Curly Stooge, Stooge names baked in),
      // tighter geometry, and the wait-phase viewer label sits clear of the
      // caption band. Chips re-timed to the new label positions; "youwait"
      // tracks the viewer's name to the bottom of the wait-phase stack.
      var all = {
        inviter: C(25, 8.3, 20.31, 5.0, I, { bg: "#0A2655", color: "#AFCDF0", fs: 2.9, weight: 900, italic: true, upper: true, align: "right", cond: "inviter", maxChars: 12 }),
        you: C(25, 19.7, 20.31, 5.0, V, { bg: "#08204C", color: "#60AE57", fs: 2.9, weight: 900, italic: true, upper: true, align: "right", cond: "viewer", maxChars: 12 }),
        friend: C(25, 30.8, 20.31, 5.0, V + "'s friend", { color: "#AFCDF0", fs: 2.9, weight: 900, italic: true, upper: true, align: "right", cond: "viewer", maxChars: 16 }),
        youwait: C(25, 63.8, 20.31, 5.0, V, { bg: "#08204C", color: "#60AE57", fs: 2.9, weight: 900, italic: true, upper: true, align: "right", cond: "viewer", maxChars: 12 })
      };
      return which.map(function (k) { return all[k]; });
    }
    return [
      /* S06 V6 demo beats (6 Dec 2026): the demo was re-rendered
         natively and re-timed onto the narration with HARD CUTS at
         every state change, so the B28 windows were re-measured on
         s06-final-v6 and re-cut as six ABUTTING beats (frames
         168-862) — syncChips tests [from, to), so exactly one beat
         owns every instant. The retired windows (list-1 6.24-9.20,
         contact-1 9.08-17.47, list-2 17.45-19.81 — authored against
         an older cut and never re-measured after v5's re-time)
         started ~0.5-1.0s after their pictures, so baked "Maria"
         showed before the chips landed, and contact-1 painted
         straight across the welcome insert it was never designed
         for: Rob's "Maria and Manasseh fighting in every scene"
         and the "little glitch". The welcome insert now carries its
         own beat (demo-welcome, welcomeChips()). demo-contact-2 was
         the 0.3s return to the contact page before list 2 — RETIRED
         16 Dec 2026 with the screen itself: the film's contact-
         detail screen is deleted (Rob's ruling), the Welcome and
         list holds own 15.200-15.500, and no chip paints there.
         Spec and
         frame map: s06-v6-demo-rebuild-progress.md §7. */
      { id: "demo-list-1", sec: "s06", from: 5.6, to: 8.333, aspect: "landscape", chips: listChips() },
      { id: "demo-contact-1", sec: "s06", from: 8.333, to: 11.567, aspect: "landscape", chips: contactChips(V, V.charAt(0), "#3278F2", null) },
      { id: "demo-welcome", sec: "s06", from: 11.567, to: 15.2, aspect: "landscape", chips: welcomeChips() },
      /* demo-contact-2 retired 16 Dec 2026 — see the note above. */
      { id: "demo-list-2", sec: "s06", from: 15.5, to: 19.7, aspect: "landscape", chips: listChips(true) },
      { id: "demo-list-1-p", sec: "s06", from: 5.6, to: 8.333, aspect: "portrait", chips: listChipsP() },
      { id: "demo-contact-1-p", sec: "s06", from: 8.333, to: 11.567, aspect: "portrait", chips: contactChipsP(V, V.charAt(0)) },
      { id: "demo-welcome-p", sec: "s06", from: 11.567, to: 15.2, aspect: "portrait", chips: welcomeChipsP() },
      /* demo-contact-2-p retired 16 Dec 2026 — see the note above. */
      { id: "demo-list-2-p", sec: "s06", from: 15.5, to: 19.7, aspect: "portrait", chips: listChipsP(true) },
      /* Cut D (1 Dec 2026): the demo-figures beat is GONE — the B12
         compression removed the figures-diagram shot (old s06
         21.90-25.81) from the film along with the leverage arithmetic
         narration, so its name chips retire with it. All s06 windows
         after old 21.08 shift -4.76s (demo-activity, team-2, demo
         scene); the A1 splice (old 97.34-101.51) sits after every
         remaining s06 window and shifts none of them.
         Trim-pass + recap-restore ship (2 Dec 2026, evening): the
         "just four people" re-voice splices s06 at 17.55-19.42
         (+0.528 net) — demo-contact-2's tail, demo-list-2 and every
         s06 window after 19.42 shift +0.528 (demo-activity 24.60-
         33.50, team-2 67.32-78.46, demo scene 33.51-44.05 with stages
         at 36.16 / 37.82 / 40.12). Windows ending at or before the
         splice are unchanged. */
      /* A9 pause ship (3 Dec 2026): 11 frames (0.3667s) inserted at
         s06 27.6333 — a real pause now sits between "...how you
         answered." and "So when you talk..." (the join had none).
         Every s06 window/stage after the insert shifts +0.37:
         demo-activity ends 31.92, demo scene 31.93-42.47 with stages
         34.58 / 36.24 / 38.54, team-2 65.74-76.88. */
      /* demo-activity RETIRED (5 Dec 2026): the hard-coded beat (22.65-
         31.92, geometry measured on the pre-final film) is superseded by
         the manifest maria-activity window, which owns the Activity
         header for the whole shot in the final film (22.7-43.2,
         frame-measured on s06-final). Keeping both let this stale beat
         shadow the manifest window for its first 9 seconds. */
      /* D10 (16 Dec 2026, Rob's staging catch): the two-team diagram
         is ON SCREEN from frame 1913 (63.767s) — the 14 Dec film fix
         fills 1913-1963 with the diagram ahead of the shot proper —
         but these beats started at 65.74, so the film's baked seats
         (ROB over YOU) sat exposed for ~2s on every playthrough
         before the covers landed ("it fixes itself but it still
         wasn't right"). The beats now start a hair before the
         diagram's first frame, so the covers are seated as the
         picture arrives; the D2 frame-presented gate judges them
         against the same start. The Spanish cut reaches the diagram
         at frame 2008 (66.933s), so the landscape beat carries
         fromES 66.92 and Spanish links see no early covers. */
      /* D10 v3 (16 Dec 2026, DEFECT-REPORT-3B): two corrections to
         the D10 note above. (1) The fill frames 1913-1964 are an
         ENTRANCE composition — their baked labels sit ~3.4% below
         the settled seats — so in EN/CA/PT the dissolvefill films
         now fill 1913-1964 with the settled frame 1965 itself, and
         the covers below own the settled diagram from its first
         frame, exactly as D10 intended. (2) The Spanish film's
         frames 2008-2061 are a frozen entrance composite UNDER the
         hand-up caption, which stays live until the settled diagram
         cuts in at frame 2062 (68.733s); it cannot be filled without
         killing the caption early. So on Spanish links the entrance
         window is owned by team-2-esx (authored first — syncChips
         takes the first matching beat — and matching ONLY on
         Spanish links, via fromES/toES), carrying the entrance-seat
         inviter cover alone; team-2's Spanish start moves to the
         settled cut (fromES 68.71), where both settled covers land
         together on the settled seats, clear of the caption. */
      { id: "team-2-esx", sec: "s06", from: 9999, fromES: 66.92, to: 9999.9, toES: 68.71, aspect: "landscape", chips: teamCoverESX() },
      { id: "team-2", sec: "s06", from: 63.75, fromES: 68.71, to: 76.267, aspect: "landscape", chips: teamCovers() },
      { id: "team-2-p", sec: "s06", from: 63.75, to: 76.267, aspect: "portrait", chips: teamCoversP() },
      /* GO LEADER (7 Dec 2026): the team-2 end moves 76.88 -> 76.267
         (the chain picture's last frame) so its cover no longer
         bleeds onto the slide, and this beat carries the viewer's
         name beside the leader figure's head for the slide's whole
         span, 76.267-97.500. [from, to): the two beats abut, so
         exactly one owns every instant. */
      { id: "go-leader", sec: "s06", from: 76.267, to: 97.5, aspect: "landscape", chips: goLeaderChips() },
      { id: "go-leader-p", sec: "s06", from: 76.267, to: 97.5, aspect: "portrait", chips: goLeaderChipsP() },
      /* B39 calculator numbers (Rob, 30 Nov 2026): the film's baked
         $63 / $756 is the 2.5%-floor example on typical spending, but
         the close presents it AS the viewer's result ("YOUR NUMBER",
         "with your number beside it") — so the digits carry the
         viewer's OWN stored calculator result (the same value the
         retired I-12 recap card used to show). No stored result → no chips at all and
         the baked example stands (generic but never false). Windows
         measured by frame-diff on the shipped s07: the number card
         cuts in 10.25, flips to the x12 layout 17.75, cuts away 38.5;
         the price card's $756 box is fully formed 89.5 and the card
         cuts at 103.5. Digit geometry probed at full res (see log).
         Combined-pass remap (2 Dec 2026): the new s07 edit map shifts
         these windows — the reveal beats -0.30 (cut at 6.95) and the
         price chip +4.63 (claim insert at 88.55) — so the windows
         below read 9.92-17.66 / 17.66-38.52 / 93.57-107.82.
         Lines-restored remap (3 Dec 2026): the restored claim line is
         the same insert the combined pass specced, now actually in the
         film — the price chip moves to its media-true window
         98.50-112.75 (frame-diff on the restored candidate); the
         reveal beats sit before both restored lines and do not move.
         Boundary re-split ship (3 Dec 2026, later): s07 head -0.50 —
         the windows below read 9.42-17.16 / 17.16-38.02 / 98.00-112.25. */
      /* B53 (2 Dec 2026): Rob ruled the retired I-12 card's
         below-average line — "THAT'S WHERE YOU START — NOT WHERE YOU
         FINISH." — survives as a passive chip on BOTH reveal beats,
         resolved per viewer by dynChipText ("calcStartLine"): it shows
         only while the viewer's own monthly figure is below the $52.80
         average. Bare text in the card's own footer treatment (no
         panel — it covers nothing baked). Placement read off the
         shipped s07 frames: reveal-1's free band under "ON MONEY
         YOU'RE ALREADY SPENDING" (baked text ends ~83%), reveal-2's
         free band between "A YEAR. EVERY YEAR." (~65%) and the footer
         band (~84%). Passive like every chip: no pause, no tap. */
      /* RECAP RE-MEASURE (5 Dec 2026, evening): the B39 windows above
         were frame-measured on the pre-v2 s07 edit. The v2/v3 film
         passes re-timed the whole recap (photo lead-in at 1.905x,
         cards conformed to 1.20x) and the chips were never re-measured
         — Rob's phone showed the monthly chip printing over the x12
         card's YEAR slot, the baked $63 header beside it, and the
         price-box chip dropping ~2.4s before the box left (his real
         $2,160 flipping back to the baked $756 mid-card). Windows
         below are frame-diff measured on the shipped s07-v3 media
         (0.1s sampling): reveal-1 digits land 5.80, flip at 10.60;
         the x12 card runs 10.60-23.40; the price box forms
         98.0-99.0 and the card holds to ~114.7. One number source is
         now authoritative for each card's full on-screen life.
         The start-line chip on reveal-1 also moves: the v3 card's
         baked footer sits at y~86-91%, so the line takes the free
         band at y~70% (reveal-2's band was already clear). */
      /* S07 SLOW-POLISH CHIP PASS (6 Dec 2026; spec P-1..P-6 in
         s07-slow-polish-progress.md): the v5 film re-timed the recap
         head onto the frozen narration's ASR anchors and NEUTRALIZED
         the number zones (no baked digits anywhere), so these beats
         move to the rebuilt cards' true windows and the no-result
         path changes sides.
         P-1 reveal beats re-timed: reveal-1 9.90-13.30 (card
         f297-400), reveal-2 13.37-25.17 (card f401-756); calc-price
         unchanged (89.43-114.60).
         V6.1.1 (6 Dec 2026): calc-price now ends 105.7 — the v6.1
         film cuts the price card at 105.80 into the Orientation
         split, so the figure chip leaves with the card.
         P-2 the B39 dark path is dead: with no stored result,
         refreshDynBeat renders the TYPICAL pair ($52.80 / $633.60)
         through the same formatters instead of retiring the beat.
         P-3 on that path only, two extra chip kinds wake: a bare
         azure "TYPICAL MEMBER" label above each figure (and under
         the price box's yearly figure), and a skip note in the
         start-line band: "YOU SKIPPED THE CALCULATOR — SO HERE'S
         THE TYPICAL MEMBER'S NUMBER." Reveal-2's yearly chip also
         widens (h 30.5 -> 32.0) so a tall figure never kisses the
         zone edge. (Placement measured on the v5 frames in the
         drive verification: reveal-1's card header "YOUR NUMBER"
         occupies y~18-22%, so its label rides at y11-16 — the same
         top-of-card grammar as reveal-2's — not directly over the
         header. The price box's own "EVERY YEAR" line occupies
         y~47-51% inside the box, so the price label rides below it
         at y53.5-58.5, still inside the box under the figure.)
         P-4 recap-home-1 / recap-home-1b RETIRED (below): they were
         measured on the v3 pre-echo (a lake-house flash v4 deleted)
         and fired a home photo over the NOT-THE-ONLY text card on
         the v4/v5 film. The montage beats cover the real cards.
         P-6 the v5 montage moved -8f, so the pick beats shift -0.27s
         with it (ride 29.68-30.98, home-2/2b 31.08-37.48).
         V6.1.1 (6 Dec 2026): the v6.1 film neutralized the montage
         cards' default-pick frames, so the pick beats re-time to
         the cards' exact frames with no gaps: ride 29.60-31.03,
         home-2 31.03-35.30, home-2b 35.30-37.53.
         FOOTER-LINE DROP (7 Dec 2026, Rob's catch): on reveal-1 the
         footer line (skip note / start-not-finish line) sat at y70
         and its glyphs (measured 72.6-77.3% in the drive) struck
         through the card's baked caption "EVERY MONTH · ON MONEY
         YOU'RE ALREADY SPENDING" (baked glyphs 70.8-73.6% on
         s07-v6.2). Reveal-2's identical line was always clean — its
         baked "A YEAR. EVERY YEAR." ends at 66.7%, a 4.4% gap. The
         reveal-1 line now sits at y76 (glyphs ~78.3-83.0), the same
         ~4.7% clearance under its caption; the band below the
         caption is empty card gradient. Reveal-2 is unchanged. */
      { id: "calc-reveal-1", sec: "s07", from: 9.90, to: 13.30, chips: [
        C(24, 11.0, 52, 5, "", { fs: 3.8, weight: 800, italic: true, align: "center", color: "#38BDF8", dyn: "typicalLabel" }),
        C(38.8, 17.5, 22.7, 3.9, "", { bg: "#000A3B", fs: 3.0, dyn: "yourNumberCover" }),
        C(24, 25.5, 52, 31.5, "", { bg: "linear-gradient(180deg, #07204A 0%, #061B3E 100%)", color: "#CD362F", fs: 42, weight: 900, italic: true, align: "center", dyn: "calcMo", fitChars: 4 }),
        C(7, 76.0, 86, 10, "", { fs: 3.8, weight: 800, italic: true, align: "center", dyn: "calcStartLine", fitChars: 46 }),
        C(7, 76.0, 86, 10, "", { fs: 3.8, weight: 800, italic: true, align: "center", dyn: "skipNote", fitChars: 67 })
      ] },
      /* BEAT-SYNC SPLIT (15 Dec 2026, Rob's rule: screen text backs
         the narrator on their beat): the old calc-reveal-2 held the
         yearly framing from 13.37 — 2.8s before the voice says
         "every year" (16.14) — and kept every figure up through the
         "hold on to that number" tease to 25.17. It is now two
         beats: 2a carries the monthly figure alone (the calcMoLine
         seat) while the voice is still on the monthly line
         (13.34-15.84); 2b opens on the word "Every" (16.14) with
         the x12 line and the yearly figure, and every figure is off
         at 18.32, the end of the matrix line. The TYPICAL MEMBER
         label and the skip note live in calc-reveal-1 only — they
         are the number's introduction, not its escort. */
      { id: "calc-reveal-2a", sec: "s07", from: 13.37, to: 16.10, chips: [
        C(24, 9.0, 52, 11.4, "", { bg: "#07214F", color: "#CD362F", fs: 7.0, weight: 800, italic: true, align: "center", dyn: "calcMo", fitChars: 16 })
      ] },
      { id: "calc-reveal-2b", sec: "s07", from: 16.14, to: 18.32, chips: [
        C(24, 9.0, 52, 11.4, "", { bg: "#07214F", color: "#CD362F", fs: 7.0, weight: 800, italic: true, align: "center", dyn: "calcMoLine", fitChars: 16 }),
        C(18, 24.4, 64, 32.0, "", { bg: "#0A2049", color: "#CD362F", fs: 43, weight: 900, italic: true, align: "center", dyn: "calcYr", fitChars: 5 }),
        C(7, 68.5, 86, 10, "", { fs: 3.8, weight: 800, italic: true, align: "center", dyn: "calcStartLine", fitChars: 46 })
      ] },
      /* Recap pick cards (5 Dec 2026, evening): the film's recap
         montage names the viewer's ride + home picks in the voice
         (the dream-name swap at 39.96-43.16) but its PICTURES stayed
         the baked stock F-150 / lake house for every viewer. These
         beats lay the viewer's actual gallery pick over the settled
         card windows, in each card's own caption format. Measured on
         s07-v3: lake house 25.10-28.50 (savings bar fades in over
         the bottom at 27.30) and 31.30-37.80 (bar at 35.60); the
         F-150 card settles 29.90-31.30 (white mat photo window
         x5.6-94.4% / y19-77%; caption glyphs measured y86.5-90.8%,
         card navy sampled #12253D). After each bar fade the photo chip clips
         to the top 83.5% so the baked bar stays visible. A beat
         stays dark — the baked card stands — when the viewer has no
         gallery photo pick for that category. The 24.30-25.10 F-150
         mini lead-in animates and is not overlaid. (7 Dec 2026: a
         viewer with NO board picks at all now resolves these beats
         from TYPICAL_BOARD instead — see refreshPickBeat.) */
      { id: "recap-ride-1", sec: "s07", from: 29.60, to: 31.03, chips: [
        C(5.6, 19.0, 88.8, 58.0, "", { pick: "ride" }),
        C(7, 84.8, 86, 8.4, "", { bg: "#12253D", fs: 6.0, weight: 800, italic: true, align: "center", pickText: "ride", fitChars: 24 })
      ] },
      { id: "recap-home-2", sec: "s07", from: 31.03, to: 35.30, chips: [
        C(0, 0, 100, 100, "", { pick: "home" }),
        C(24, 86.5, 52, 10, "", { bg: "linear-gradient(180deg, rgba(6,20,44,0.55) 0%, rgba(4,14,32,0.96) 100%)", fs: 5.0, weight: 800, italic: true, align: "center", pickText: "home", fitChars: 20 })
      ] },
      { id: "recap-home-2b", sec: "s07", from: 35.30, to: 37.53, chips: [
        C(0, 0, 100, 83.5, "", { pick: "home" })
      ] },
      /* Rob's ruling (15 Dec 2026) reverses the beat-sync trim:
         the rewards figure stays in its panel beside the $139
         for the whole pricing passage — the film's stack holds
         to 105.70, so the chip does too (the V6.1.1 design). */
      { id: "calc-price", sec: "s07", from: 89.43, to: 105.70, chips: [
        C(59.5, 22, 33, 22.5, "", { bg: "#192B3C", color: "#CD362F", fs: 19, weight: 900, italic: true, align: "center", dyn: "calcYr", fitChars: 5 }),
        C(59.5, 53.5, 33, 5, "", { fs: 3.8, weight: 800, italic: true, align: "center", color: "#38BDF8", dyn: "typicalLabel" })
      ] },
      /* Stage-composition pass (17 Dec 2026): the film's "$1 FOR
         EVERY AUDIO — UP TO $30 BACK" lower-third (the Brady banner
         beat's summary line, baked at film y 91.9-93.4%) outstays its
         shot and bleeds across the first testimonial-montage frames
         (film 120.7-126.0, the "we are excited" quote frame) before
         the film cuts to the family shot. A solid plate in the
         frame's own near-black covers the strip zone only — the
         founder names ride at 94.4-97.3%, below the plate, and the
         quote text sits far above it. Portrait only: the landscape
         film composes the banner differently. */
      { id: "montage-strip-cover", sec: "s07", from: 120.70, to: 126.05, aspect: "portrait", chips: [
        C(0, 91.2, 100, 2.9, " ", { bg: "#090909" })
      ] },
      /* S07 V6.1.1 directed beats (6 Dec 2026; spec in
         s07-final-v6.1.mp4.spec.json): the v6.1 film's recap stretch
         carries NEUTRAL cards and grounds built for these chips —
         the answers roll (38.90-44.93, one card per answer), the
         board focus (44.93-52.03, the viewer's own calendar /
         escape / legacy picks over the "YOUR DREAM BOARD" ground),
         the flash (79.20-82.37, the viewer's material cycling at
         ~0.53s a step over the neutral ground) and the goals
         collage (207.37-209.37 over the film's "THE GOALS YOU
         PICTURED" card). NUMBER RULE: every viewer figure below
         paints RED #CD362F — the film carries the REWARDS label
         beside each figure on these cards. */
      { id: "answers-belief", sec: "s07", from: 38.90, to: 40.10, chips: [
        C(10, 32, 80, 16, "", { fs: 4.3, weight: 900, italic: true, align: "center", dyn: "beliefQ" }),
        C(10, 63, 80, 12, "", { fs: 5.0, weight: 800, italic: true, align: "center", upper: true, dyn: "beliefAnswer", fitChars: 22 })
      ] },
      { id: "answers-lid", sec: "s07", from: 40.10, to: 41.30, chips: [
        C(10, 56, 80, 12, "", { fs: 5.5, weight: 800, italic: true, align: "center", dyn: "lidAnswer", fitChars: 20 })
      ] },
      { id: "answers-calc", sec: "s07", from: 41.30, to: 42.50, chips: [
        C(24, 38.8, 52, 4.5, "", { fs: 3.4, weight: 800, italic: true, align: "center", color: "#38BDF8", dyn: "typicalLabel" }),
        C(19, 44, 62, 14, "", { fs: 12, weight: 900, italic: true, align: "center", color: "#CD362F", dyn: "calcMo", fitChars: 4 })
      ] },
      { id: "answers-ride", sec: "s07", from: 42.50, to: 43.73, chips: [
        C(5.6, 19.0, 88.8, 58.0, "", { pick: "ride" }),
        C(7, 84.8, 86, 8.4, "", { bg: "#12253D", fs: 6.0, weight: 800, italic: true, align: "center", pickText: "ride", fitChars: 24 })
      ] },
      { id: "answers-home", sec: "s07", from: 43.73, to: 44.93, chips: [
        C(0, 0, 100, 100, "", { pick: "home" }),
        C(24, 86.5, 52, 10, "", { bg: "linear-gradient(180deg, rgba(6,20,44,0.55) 0%, rgba(4,14,32,0.96) 100%)", fs: 5.0, weight: 800, italic: true, align: "center", pickText: "home", fitChars: 20 })
      ] },
      { id: "board-calendar", sec: "s07", from: 44.93, to: 47.30, chips: [
        C(0, 15.5, 100, 84.5, "", { pick: "calendar" }),
        C(24, 86.5, 52, 10, "", { bg: "linear-gradient(180deg, rgba(6,20,44,0.55) 0%, rgba(4,14,32,0.96) 100%)", fs: 5.0, weight: 800, italic: true, align: "center", pickText: "calendar", fitChars: 20 }),
        C(9, 96.1, 82, 3.9, "You skipped the Dream Board \u2014 so we picked some dreams for you.", { bg: "rgba(4,14,32,0.92)", color: "#C1DDFF", fs: 2.5, weight: 700, italic: true, align: "center", boardNote: true })
      ] },
      { id: "board-escape", sec: "s07", from: 47.30, to: 49.67, chips: [
        C(0, 15.5, 100, 84.5, "", { pick: "escape" }),
        C(24, 86.5, 52, 10, "", { bg: "linear-gradient(180deg, rgba(6,20,44,0.55) 0%, rgba(4,14,32,0.96) 100%)", fs: 5.0, weight: 800, italic: true, align: "center", pickText: "escape", fitChars: 20 }),
      ] },
      { id: "board-legacy", sec: "s07", from: 49.67, to: 52.67, chips: [
        C(0, 15.5, 100, 84.5, "", { pick: "legacy" }),
        C(24, 86.5, 52, 10, "", { bg: "linear-gradient(180deg, rgba(6,20,44,0.55) 0%, rgba(4,14,32,0.96) 100%)", fs: 5.0, weight: 800, italic: true, align: "center", pickText: "legacy", fitChars: 20 }),
      ] },
      /* B120 (20 Dec 2026, Rob's ruling from his staging watch): the
         v14 insert plays the new Dream Board product-tie lines over
         the film's bare YOUR DREAM BOARD ground — an empty blue
         frame for the whole passage. The viewer has just walked
         their board one picture at a time (the board-* beats above),
         so the COMPLETED board now sits there for the whole passage:
         the saved-board collage the close cover and the flash beat
         render, resolved from the viewer's own picks — the typical
         board for a board-skipper (typicalOk, the D7 pattern — the
         focus beats just before carry the skip note, and the close
         cover's collage carries none, so the hold is board-only). At the
         bridge's "Define. Learn. Do." (spoken 59.28-60.86 on the
         base film, ASR-measured; the next word lands 61.20) the
         board stays up and the words land BIG over it; the text
         leaves when the beat ends and the board holds alone again
         to the insert's end (67.40). Windows are WITH-insert
         coordinates (postInsert: the shift adds only the variant
         deltas). The Define beat is aspect-split — chip font ems
         ride on frame height, so one authored size cannot be big
         in both aspects. board-legacy above still owns the first
         0.34s of the insert (it sits earlier in this list), so the
         handoff to the full board lands as the pick sequence ends,
         exactly as the v14 builders left that straddle. */
      { id: "board-tie-hold", sec: "s07", postInsert: true, typicalOk: true, from: 52.3333, to: 59.20, chips: [
        C(17, 15, 66, 0, "", { collage: true })
      ] },
      { id: "board-tie-define", sec: "s07", postInsert: true, typicalOk: true, aspect: "landscape", from: 59.20, to: 61.10, chips: [
        C(17, 15, 66, 0, "", { collage: true }),
        C(5, 41, 90, 18, " ", { bg: "rgba(4,14,32,0.88)" }),
        C(5, 42.5, 90, 15, "Define. Learn. Do.", { fs: 12, weight: 900, italic: true, align: "center", upper: true })
      ] },
      { id: "board-tie-define-p", sec: "s07", postInsert: true, typicalOk: true, aspect: "portrait", from: 59.20, to: 61.10, chips: [
        C(17, 15, 66, 0, "", { collage: true }),
        C(0, 41, 100, 18, " ", { bg: "rgba(4,14,32,0.88)" }),
        C(2, 43, 96, 14, "Define. Learn. Do.", { fs: 3.8, weight: 900, italic: true, align: "center", upper: true })
      ] },
      { id: "board-tie-hold-2", sec: "s07", postInsert: true, typicalOk: true, from: 61.10, to: 67.40, chips: [
        C(17, 15, 66, 0, "", { collage: true })
      ] },
      { id: "recap-flash", sec: "s07", from: 79.20, to: 82.37, chips: [], flashSteps: [
        { key: "answers", chips: [
          C(10, 28, 80, 16, "", { fs: 6.5, weight: 800, italic: true, align: "center", upper: true, dyn: "beliefAnswer", fitChars: 22 }),
          C(10, 48, 80, 16, "", { fs: 6.5, weight: 800, italic: true, align: "center", dyn: "lidAnswer", fitChars: 20 })
        ] },
        { key: "number", chips: [
          C(24, 30, 52, 5, "", { fs: 3.8, weight: 800, italic: true, align: "center", color: "#38BDF8", dyn: "typicalLabel" }),
          C(19, 38, 62, 20, "", { fs: 16, weight: 900, italic: true, align: "center", color: "#CD362F", dyn: "calcMo", fitChars: 4 })
        ] },
        { key: "collage", chips: [
          C(17, 15, 66, 0, "", { collage: true })
        ] }
      ] },
      { id: "bestcase-goals", sec: "s07", from: 207.37, to: 209.37, chips: [
        /* Item 23 fix (8 Dec 2026): the goals collage was 44% wide —
           each pick read as a thumbnail. 78% of frame width,
           centered-ish, same window; each pick now lands ~19-20%
           of frame width. */
        C(11, 52, 78, 0, "", { collage: true })
      ] },
      /* Seat completion (stage-composition pass 17 Dec 2026, corrected
         same day by the seat-fix follow-up): the film's act/wait stack
         compositions render only the top arc of the next-spot seat
         below CURLY — the film's arc dashes end at film y~1122 and
         nothing of the seat exists below that. The seat itself,
         measured on the film's own whole seats in the build sequence:
         outer x 732-880, y 1050-1236 of the 1080x1920 frame,
         centreline ellipse cx 806, cy 1143, rx 69.5, ry 88.5, stroke
         ~9, dashes ~17/8, colour #A9BEEB. The first version drew a
         CSS dashed-border ellipse on inferred geometry (x 693-883,
         y 1045-1210, stroke ~24): WebKit painted only a detached
         bottom sliver of it on Rob's phone, and the geometry never
         matched the film's seat. These beats draw the completion as
         an inline SVG (ringSvg in addChip) on the measured geometry,
         clipped to film y>=1122 so it starts where the film's arc
         stops. Windows cover the arc's full on-screen spans — the
         act hold's arc is complete from ~203.0 (the first version
         started at 205.30, leaving 203-205.3 uncovered) and the wait
         hold's arc persists to ~213.95 (first version ended 213.50).
         Placed AFTER bestcase-goals so the goals card keeps its
         window (207.37-209.37) — the seat must not paint over it. */
      { id: "stack-seat-arc-fix", sec: "s07", from: 203.00, to: 207.30, aspect: "portrait", chips: [
        C(67.8, 54.7, 13.7, 9.7, " ", { ringSvg: "#A9BEEB" })
      ] },
      { id: "stack-seat-arc-fix-2", sec: "s07", from: 209.45, to: 213.95, aspect: "portrait", chips: [
        C(67.8, 54.7, 13.7, 9.7, " ", { ringSvg: "#A9BEEB" })
      ] },
      /* B39 (Addendum 2): the s07 stacking beats are no longer name chips —
         the whole sequence is the full-frame STACK SCENE below (six people,
         act/wait choreography), covering s07 161.46-196.80 after the
         boundary re-split ship (3 Dec 2026; 161.96-197.30 after the
         lines-restored remap, 157.03-192.37 after the combined-pass
         remap, 153.0-188.74 before it). */
    ].concat(manifestNameOverlayBeats());
  }

  /* Final-pass wiring (5 Dec 2026): the s06 Activity-header "Maria"
     overlay for the RECUT film lives in manifest data
     (personalization.nameOverlays), not in the hard-coded beats above.
     Each manifest chip names its text source: viewerFirstName /
     viewerInitial resolve from ?name= (the neutral "You" fallback
     above applies, so the baked placeholder can never show). Geometry/
     style fields pass straight through to the chip builder. Inert when
     the manifest block is absent. (The list/contact screens stay with
     the hard-coded beats — see the manifest note. This builder called
     the chip factory out of scope until the 5 Dec fix hoisted it, so
     these beats silently never built; the wiring test now asserts the
     built beats, not just the manifest data.) */
  function manifestNameOverlayBeats() {
    var out = [];
    try {
      var ov = S.manifest && S.manifest.personalization && S.manifest.personalization.nameOverlays;
      if (!ov || !ov.windows) return out;
      var V = viewer.name || "You";
      var first = V.split(" ")[0];
      ov.windows.forEach(function (w) {
        var chips = (w.chips || []).map(function (mc) {
          var text = mc.textFrom === "viewerInitial" ? first.charAt(0) : first;
          return C(mc.x, mc.y, mc.w, mc.h, text, {
            bg: mc.bg || null, color: mc.color || "#FFFFFF", fs: mc.fs || 2.7,
            weight: mc.weight || 800, circle: !!mc.circle, align: mc.align || "left",
            pad: mc.pad || 0, maxChars: mc.maxChars || 0
          });
        });
        if (chips.length) out.push({ id: w.id, sec: ov.section || "s06", from: w.from, to: w.to, aspect: w.aspect || null, chips: chips });
      });
    } catch (e) { /* manifest overlay data is best-effort */ }
    return out;
  }

  var chipLayerEl = null, chipFrameEl = null, chipBeatEls = [], chipActiveId = "__none__";
  /* Aspect-gated chip beats (15 Dec 2026): a beat may carry an aspect
     ("landscape" / "portrait"); syncChips activates it only while the
     file chosen for the current section has that aspect. chipAspectNow
     records the choice loadSection made for the section now playing
     (set beside the stage's portrait-film class, from the same
     portraitFileFor() call, so it can never disagree with the file
     actually loaded; rotation mid-section changes neither). Beats
     without an aspect are aspect-agnostic, exactly as before. The
     s06 demo name chips were frame-measured on the 1280x720 film and
     land mid-word on the 9:16 cut ("MariaRob"), so until portrait
     geometry is measured they are landscape-only and the portrait
     cut plays with its baked demo names. */
  var chipAspectNow = "landscape";
  function playingAspect() { return chipAspectNow; }
  /* ===== S07 V5 portrait overlay geometry (15 Dec 2026) =====
     The Section 7 chips were authored in 16:9 geometry: box positions
     and widths are % of the picture, but font sizes are em of picture
     HEIGHT (layoutChipFrame sets 1em = height/100). On the 9:16 stage
     the same % box is ~3.16x narrower while the em is unchanged, so
     the personalized text burst its boxes on both sides — the $52.80 /
     $633.60 figures bled off-frame, the "TYPICAL MEMBER" label and
     the Dream Board pick labels were clipped, and the calc-price
     figure sprawled across the $139 card because its anchor matched
     the landscape card, not the portrait one (Rob's phone watch of
     the v4 staging build). The table re-seats every Section 7 chip
     for the 9:16 stage and the portrait film's own card positions,
     and fitTextChipP backstops every text chip so no dyn or pick
     label can cross the frame edge in portrait again. Landscape
     rendering is untouched: overrides apply only while the stage
     wears .portrait-film, and pvMode restores the authored geometry
     when it does not. Wording and figures are unchanged — this is a
     fit repair, not a rewording. */
  function portraitStageActive() {
    try {
      var st = document.querySelector ? document.querySelector(".stage") : null;
      return !!(st && st.classList && st.classList.contains("portrait-film"));
    } catch (e) { return false; }
  }
  var S07_PV = {
    "calc-reveal-1|dyn:typicalLabel": { x: 19, y: 11, w: 62, h: 5, fs: 3.3 },
    "calc-reveal-1|dyn:yourNumberCover": { x: 24.3, y: 17.9, w: 51.8, h: 3.5 },
    "calc-reveal-1|dyn:calcMo": { x: 6, y: 34, w: 88, h: 24, fs: 30, fitChars: 4 },
    "calc-reveal-1|dyn:calcStartLine": { x: 7, y: 76, w: 86, h: 10, fs: 2.6, wrap: 1 },
    "calc-reveal-1|dyn:skipNote": { x: 7, y: 76, w: 86, h: 10, fs: 2.6, wrap: 1 },
    "calc-reveal-2a|dyn:calcMo": { x: 9, y: 10, w: 82, h: 9, fs: 5.6, fitChars: 19 },
    "calc-reveal-2b|dyn:calcMoLine": { x: 9, y: 10, w: 82, h: 9, fs: 5.6, fitChars: 19 },
    "calc-reveal-2b|dyn:calcYr": { x: 9, y: 20, w: 82, h: 19, fs: 24, fitChars: 7 },
    "calc-reveal-2b|dyn:calcStartLine": { x: 7, y: 70, w: 86, h: 10, fs: 2.6, wrap: 1 },
    "recap-ride-1|pick:ride": { x: 4, y: 29, w: 92, h: 34 },
    "recap-ride-1|pickText:ride": { x: 7, y: 79, w: 86, h: 8, fs: 4.6, fitChars: 24 },
    "answers-ride|pick:ride": { x: 2.2, y: 15.2, w: 95.2, h: 66, contain: true, bgc: "#E9EBEF" },
    "answers-ride|pickText:ride": { x: 7, y: 79, w: 86, h: 8, fs: 4.6, fitChars: 24 },
    "recap-home-2|pickText:home": { x: 9, y: 85.5, w: 82, h: 9.5, fs: 4.4, fitChars: 20 },
    "answers-home|pickText:home": { x: 9, y: 85.5, w: 82, h: 9.5, fs: 4.4, fitChars: 20 },
    "answers-belief|dyn:beliefAnswer": { x: 10, y: 56, w: 80, h: 12, fs: 4.0, fitChars: 18 },
    "answers-belief|dyn:beliefQ": { x: 6, y: 32, w: 88, h: 16, fs: 4.3, wrap: 1 },
    "answers-lid|dyn:lidAnswer": { fs: 4.6, fitChars: 18 },
    "answers-calc|dyn:typicalLabel": { x: 19, y: 41.5, w: 62, h: 4, fs: 3.0 },
    "answers-calc|dyn:calcMo": { x: 9, y: 45.5, w: 82, h: 10, fs: 16, fitChars: 4 },
    "board-calendar|pickText:calendar": { x: 9, y: 85.5, w: 82, h: 9.5, fs: 4.4, fitChars: 20 },
    "board-escape|pickText:escape": { x: 9, y: 85.5, w: 82, h: 9.5, fs: 4.4, fitChars: 20 },
    "board-legacy|pickText:legacy": { x: 9, y: 85.5, w: 82, h: 9.5, fs: 4.4, fitChars: 20 },
    "board-calendar|note": { x: 6, y: 78.5, w: 88, h: 5.7, fs: 2.2, wrap: 1 },
    "calc-price|dyn:calcYr": { x: 56.5, y: 30, w: 39, h: 17, fs: 6.2, fitChars: 7 },
    "calc-price|dyn:typicalLabel": { x: 56, y: 59.2, w: 41, h: 4.5, fs: 2.6 },
    "recap-flash/answers|dyn:beliefAnswer": { fs: 4.4, fitChars: 18 },
    "recap-flash/answers|dyn:lidAnswer": { fs: 4.4, fitChars: 18 },
    "recap-flash/number|dyn:typicalLabel": { x: 19, y: 30, w: 62, h: 5, fs: 3.3 },
    "recap-flash/number|dyn:calcMo": { x: 9, y: 38, w: 82, h: 16, fs: 22, fitChars: 4 },
    /* Dream Board full-frame fix (Rob, 17 Dec 22:40): the whole-
       board collage rendered as a small mosaic (uneven spans,
       photos as thin contain-strips) inside a 92x60 seat. Both
       collage beats now take the full frame height at the portrait
       safe-area width (x9/w82 — the same convention as the big
       number chips: on taller-than-9:16 stages the film frame is
       wider than the visible area, and seats inside x9..91 stay
       uncropped). The grid re-lay lives in player.css
       (.nchip-collage.pv .board-collage). */
    "recap-flash/collage|collage": { x: 9, y: 10, w: 82, h: 82 },
    "bestcase-goals|collage": { x: 9, y: 10, w: 82, h: 82 },
    /* B120: the passage hold seats the completed board under the
       film's baked YOUR DREAM BOARD header (its underline ends at
       ~y10.4% on the portrait cut; the board-focus pick chips start
       at y15.5) — the same x9/w82 portrait convention as the other
       board seats. */
    "board-tie-hold|collage": { x: 9, y: 15, w: 82, h: 77 },
    "board-tie-define-p|collage": { x: 9, y: 15, w: 82, h: 77 },
    "board-tie-hold-2|collage": { x: 9, y: 15, w: 82, h: 77 },
  };
  function pvSig(c) {
    if (c.collage) return "collage";
    if (c.dyn) return "dyn:" + c.dyn;
    if (c.pick) return "pick:" + c.pick;
    if (c.pickText) return "pickText:" + c.pickText;
    if (c.boardNote) return "note";
    return "text";
  }
  function pvFor(key, c) { return key ? (S07_PV[key + "|" + pvSig(c)] || null) : null; }
  /* Apply the entry's portrait override for the stage's current mode,
     or restore its authored (landscape) geometry when the stage is
     not wearing a portrait film. Returns true in portrait mode. */
  function pvMode(entry) {
    if (!entry || !entry.pv || !entry.node) return false;
    var n = entry.node, pv = entry.pv, on = portraitStageActive();
    var g = on ? pv : entry.land;
    if (g) {
      if (g.x != null) n.style.left = g.x + "%";
      if (g.y != null) n.style.top = g.y + "%";
      if (g.w != null) n.style.width = g.w + "%";
      if (g.h != null) n.style.height = g.h + "%";
    }
    if (pv.wrap) {
      n.style.whiteSpace = on ? "normal" : "";
      n.style.lineHeight = on ? "1.15" : "";
    }
    return on;
  }
  var pvMeasureCtx = null;
  /* Shrink-to-fit guard (portrait stage only): measure the chip's
     text with its own computed font; if it is wider than the box,
     scale the font down until it fits. One pass; a guard, never a
     gate — any failure leaves the designed size in place. */
  function fitTextChipP(node) {
    if (!node || !portraitStageActive()) return;
    var txt = node.textContent;
    if (!txt) return;
    try {
      var cs = window.getComputedStyle ? getComputedStyle(node) : null;
      if (!cs) return;
      /* Wrapped chips (the long note lines) fit by wrapping — the
         one-line measurement would only shrink them pointlessly. */
      if (cs.whiteSpace === "normal") return;
      if (!pvMeasureCtx) pvMeasureCtx = document.createElement("canvas").getContext("2d");
      pvMeasureCtx.font = cs.font;
      var w = pvMeasureCtx.measureText(txt).width;
      var avail = node.clientWidth - 4;
      if (avail > 0 && w > avail) {
        var fsPx = parseFloat(cs.fontSize) || 0;
        if (fsPx > 0) node.style.fontSize = (fsPx * avail / w) + "px";
      }
    } catch (e) { /* the guard never blocks rendering */ }
  }

  function buildChips() {
    chipLayerEl = $("chip-layer");
    chipFrameEl = $("chip-frame");
    if (!chipLayerEl || !chipFrameEl) return;
    /* Idempotent (B40 item 2b): a resume that restores the viewer's
       identity rebuilds the chip DOM with the name in hand. */
    chipFrameEl.replaceChildren();
    chipBeatEls = [];
    chipActiveId = "__none__";
    /* One chip node, built exactly as the beats have always built
       them; returns 1 when a node was made (0 when the chip's cond
       retires it) so beat holders can count their contents. */
    function addChip(holder, c, dynList, pickList, collageList, pvKey) {
      /* S07 V5: the chip's portrait override (if any) and its authored
         geometry ride along on every refresh entry; pvMode applies or
         restores them per activation. */
      var pv = pvFor(pvKey, c);
      var land = { x: c.x, y: c.y, w: c.w, h: c.h };
      if (c.cond === "viewer" && !viewer.name) return 0;
      if (c.cond === "inviter" && !inviterFirstName()) return 0;
      if (c.collage) {
        /* S07 V6.1.1: a board-collage chip — an empty stage the
           saved-collage renderer fills at activation
           (refreshCollageBeat). Sized by width; the collage's own
           16/9 aspect sets its height. */
        var cd = el("div", "nchip-collage");
        cd.style.position = "absolute";
        cd.style.left = c.x + "%"; cd.style.top = c.y + "%";
        cd.style.width = c.w + "%";
        holder.appendChild(cd);
        collageList.push({ node: cd, populated: false, pv: pv, land: land });
        return 1;
      }
      if (!c.text && !c.dyn && !c.pick && !c.pickText) return 0;
      var d = el("div", "nchip" + (c.circle ? " nchip-circle" : "") + (c.upper ? " nchip-upper" : "") + (c.pick ? " nchip-img" : ""));
      d.style.left = c.x + "%"; d.style.top = c.y + "%";
      d.style.width = c.w + "%"; d.style.height = c.h + "%";
      if (c.bg) d.style.background = c.bg;
      /* Stage-composition pass (17 Dec 2026): ringDash chips draw a
         dashed ellipse outline (border on the chip box, which is the
         frame-% box) instead of a filled label — used to complete a
         film graphic the film itself clips. ringMaskTop masks the
         top of the ellipse away so the overlay only paints the part
         the film is missing and never doubles the part it has. */
      if (c.ringDash) {
        d.style.background = "transparent";
        d.style.border = "0.47em dashed " + c.ringDash;
        if (c.ringMaskTop) {
          var mg = "linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) " + c.ringMaskTop + "%, #000 " + c.ringMaskTop + "%, #000 100%)";
          d.style.webkitMaskImage = mg;
          d.style.maskImage = mg;
        }
      }
      if (c.ringSvg) {
        /* Seat-fix follow-up (17 Dec 2026): the ringDash CSS-border
           ellipse does not survive iOS WebKit (Rob's phone painted
           only its bottom-centre dash). The seat completion is an
           inline SVG instead: a full ellipse on the seat's MEASURED
           centreline (viewBox 148x186 == film x 732-880, y 1050-1236;
           ellipse cx 74, cy 93, rx 69.5, ry 88.5, stroke 9, dashes
           17/8 — the film's own dash rhythm), clipped to local y>=72
           (film y>=1122), exactly where the film's arc dashes end, so
           the overlay starts where the film stops. The textContent
           assignment below is skipped for these chips — it would
           wipe the SVG. */
        d.style.background = "transparent";
        var svgNS = "http://www.w3.org/2000/svg";
        var svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute("viewBox", "0 0 148 186");
        svg.setAttribute("preserveAspectRatio", "none");
        svg.style.display = "block";
        svg.style.width = "100%";
        svg.style.height = "100%";
        var clipId = "seatclip-" + String(pvKey || "x").replace(/[^a-z0-9-]/gi, "");
        var defs = document.createElementNS(svgNS, "defs");
        var cp = document.createElementNS(svgNS, "clipPath");
        cp.setAttribute("id", clipId);
        var cr = document.createElementNS(svgNS, "rect");
        cr.setAttribute("x", "0"); cr.setAttribute("y", "72");
        cr.setAttribute("width", "148"); cr.setAttribute("height", "114");
        cp.appendChild(cr); defs.appendChild(cp); svg.appendChild(defs);
        var ell = document.createElementNS(svgNS, "ellipse");
        ell.setAttribute("cx", "74"); ell.setAttribute("cy", "93");
        ell.setAttribute("rx", "69.5"); ell.setAttribute("ry", "88.5");
        ell.setAttribute("fill", "none");
        ell.setAttribute("stroke", c.ringSvg);
        ell.setAttribute("stroke-width", "9");
        ell.setAttribute("stroke-dasharray", "17 8");
        ell.setAttribute("clip-path", "url(#" + clipId + ")");
        svg.appendChild(ell);
        d.appendChild(svg);
      }
      d.style.color = c.color;
      var fs = c.fs;
      if (c.maxChars && c.text.length > c.maxChars) fs = fs * c.maxChars / c.text.length;
      d.style.fontSize = fs + "em";
      d.style.fontWeight = String(c.weight);
      if (c.italic) d.style.fontStyle = "italic";
      if (c.font) d.style.fontFamily = c.font;
      d.style.justifyContent = c.align === "right" ? "flex-end" : (c.align === "center" ? "center" : "flex-start");
      if (c.pad && c.align === "left") d.style.paddingLeft = c.pad + "%";
      if (c.pad && c.align === "right") d.style.paddingRight = c.pad + "%";
      if (!c.ringSvg) d.textContent = c.text;
      if (c.dyn) {
        /* dynamic-number chips: the viewer's figure can be wider/taller
           than the baked one it covers — never clip it */
        d.style.overflow = "visible";
        dynList.push({ node: d, dyn: c.dyn, fs: fs, fitChars: c.fitChars, land: land, pv: pv });
      }
      if (c.pick || c.pickText) {
        /* recap pick chips: photo + caption resolved from the
           viewer's Dream Board at activation (refreshPickBeat) */
        pickList.push({ node: d, cat: c.pick || c.pickText, img: !!c.pick, fs: fs, fitChars: c.fitChars, land: land, pv: pv });
      }
      if (c.boardNote) {
        /* S07 typical-board note (7 Dec 2026): a static-text chip
           whose visibility refreshPickBeat owns — it shows only on
           the no-picks path, where the pick chips beside it resolve
           from TYPICAL_BOARD instead of the viewer's board. */
        pickList.push({ node: d, note: true, fs: fs, land: land, pv: pv });
      }
      holder.appendChild(d);
      return 1;
    }
    chipBeatData().forEach(function (b) {
      var holder = el("div", "nchip-beat");
      holder.hidden = true;
      var made = 0;
      var dynList = [];
      var pickList = [];
      var collageList = [];
      b.chips.forEach(function (c) { made += addChip(holder, c, dynList, pickList, collageList, b.id); });
      /* S07 V6.1.1 flash beat: one sub-holder per step; the beat
         cycles them inside its window (refreshFlashBeat). */
      var flashSubs = null;
      if (b.flashSteps) {
        flashSubs = [];
        b.flashSteps.forEach(function (st) {
          var sub = el("div", "nchip-sub");
          sub.style.position = "absolute"; sub.style.inset = "0";
          sub.hidden = true;
          var sd = [], sp2 = [], sc = [];
          var smade = 0;
          st.chips.forEach(function (c) { smade += addChip(sub, c, sd, sp2, sc, b.id + "/" + st.key); });
          if (smade) {
            holder.appendChild(sub);
            flashSubs.push({ key: st.key, node: sub, dynList: sd.length ? sd : null, pickList: sp2.length ? sp2 : null, collageList: sc.length ? sc : null });
            made += smade;
          }
        });
        if (!flashSubs.length) flashSubs = null;
      }
      if (made) {
        chipFrameEl.appendChild(holder);
        chipBeatEls.push({ id: b.id, sec: b.sec, from: b.from, fromES: (typeof b.fromES === "number") ? b.fromES : null, to: b.to, toES: (typeof b.toES === "number") ? b.toES : null, aspect: b.aspect || null, postInsert: !!b.postInsert, typicalOk: !!b.typicalOk, node: holder, dynList: dynList.length ? dynList : null, pickList: pickList.length ? pickList : null, collageList: collageList.length ? collageList : null, flashSubs: flashSubs });
      }
    });
    /* Item 14: board state is known by chip-build time on a fresh
       start (link-carried board) and on a restored session — start
       the recap-photo preloads now. */
    preloadPickImages();
    /* E2 fix (16 Dec 2026): the calc reveal's first-paint oversize —
       fitTextChipP measures with the canvas font, so a chip fitted
       before the Montserrat faces arrive is measured against fallback
       metrics and renders wide for the first frames once the real
       face swaps in (Rob's recording: "$633.60" bursting its box at
       the 2b seam, snapping right ~0.5s later). Force the used faces
       now and re-fit the active beat the moment they land. */
    try {
      if (document.fonts && document.fonts.load) {
        var flE2 = ["900 italic 40px Montserrat", "800 italic 40px Montserrat", "900 40px Montserrat", "800 40px Montserrat"];
        Promise.all(flE2.map(function (f) { return document.fonts.load(f).catch(function () {}); }))
          .then(function () { try { syncChips(); } catch (e) { /* best-effort */ } });
      } else if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () { try { syncChips(); } catch (e) { /* best-effort */ } });
      }
    } catch (e) { /* font priming is best-effort */ }
  }

  /* Position #chip-frame over the video's rendered picture (the element
     box letterboxes under object-fit: contain). Guarded throughout: the
     headless shims have no geometry APIs, and chips there are asserted
     on content/visibility, not pixels. */
  function layoutChipFrame() {
    if (!chipLayerEl || !chipFrameEl || !video) return;
    if (!video.getBoundingClientRect || !chipLayerEl.getBoundingClientRect) return;
    try {
      var vr = video.getBoundingClientRect(), lr = chipLayerEl.getBoundingClientRect();
      if (!vr.width || !vr.height || !lr.width) return;
      var vw = video.videoWidth || 1280, vh = video.videoHeight || 720;
      var scale = Math.min(vr.width / vw, vr.height / vh);
      var pw = vw * scale, ph = vh * scale;
      chipFrameEl.style.left = (vr.left - lr.left + (vr.width - pw) / 2) + "px";
      chipFrameEl.style.top = (vr.top - lr.top + (vr.height - ph) / 2) + "px";
      chipFrameEl.style.width = pw + "px";
      chipFrameEl.style.height = ph + "px";
      chipFrameEl.style.fontSize = (ph / 100) + "px";
    } catch (e) { /* geometry is best-effort; chips hide rather than misplace */ }
  }

  /* B39 dynamic chip text: the viewer's stored calculator result —
     the same value the retired I-12 recap card used to read. Returns null when the
     viewer has no result (skipped or never reached the calculator);
     refreshDynBeat then renders the typical member's pair instead
     (P-2, 6 Dec 2026 — the dark path is retired, and the v5 film's
     neutralized zones mean no baked example can stand in its place). */
  function calcResultMonthly() {
    var calc = S.answers && S.answers.calculator_spend;
    if (!calc) return null;
    var mo = calc.backMonthly != null ? calc.backMonthly : calc.floorBackMonthly;
    return (mo != null && mo > 0) ? mo : null;
  }
  /* B53: the average member's monthly Perks figure — the retired
     I-12 card's branch point, kept as Rob ruled (2 Dec 2026): below
     it, the reveal carries the start-not-finish line; at/above it,
     the line never appears. */
  var CALC_AVERAGE_MONTHLY = 52.80;
  function dynChipText(kind, mo) {
    if (kind === "calcMo") return fmtMoney(mo);
    if (kind === "calcYr") return fmtYearlyFromMonthly(mo);
    if (kind === "calcMoLine") return fmtMoney(mo) + " A MONTH × 12";
    if (kind === "calcStartLine") return mo < CALC_AVERAGE_MONTHLY ? "THAT'S WHERE YOU START — NOT WHERE YOU FINISH." : "";
    return "";
  }
  /* Sets a dynamic beat's texts. With a stored result the chips carry
     the viewer's own figures; without one (P-2/P-3, 6 Dec 2026) they
     carry the typical member's $52.80 anchor (quoted to the cent) and
     the typicalLabel / skipNote chips wake — the beat is always
     viable, and calcStartLine stays dark on the typical path on its
     own (52.80 is not below the 52.80 average). */
  /* Recap-reliability fix (17 Dec 2026): ONE derivation source for
     every recap surface. The value an interaction's recap surfaces
     speak and print resolves through this single lookup — answerMeta
     first, the capture store (S.answers) as the D5 fallback
     (recordAnswer writes the same value object to both stores,
     keyed "belief" (I-01) and "scarcities" (I-04)) — so the opening
     swap's spoken line and the answers roll's printed card can never
     disagree. The split this replaces (beliefLineKey reading
     answerMeta alone while the roll re-derived from S.answers) was
     the latent contradiction of Randy Robson's catch family. */
  function storedAnswerValue(itId) {
    var meta = S.answerMeta && S.answerMeta[itId];
    var v = meta && meta.value;
    if (!v) {
      var cap = itId === "I-01" ? "belief" : (itId === "I-04" ? "scarcities" : null);
      if (cap && S.answers) v = S.answers[cap] || null;
    }
    return v || null;
  }
  function storedAnswerText(itId) {
    /* The D5 derivation now lives in storedAnswerValue (above) —
       the one lookup every recap surface resolves through. */
    var v = storedAnswerValue(itId);
    if (itId === "I-01") {
      if (v && v.label) return v.label;
      /* No belief answer on record in either store: the answer
         line renders NOTHING (recap-reliability fix, 17 Dec 2026).
         The old fallback sentence was fit-shrunk into an
         18-character seat at ~1.6vw for 1.2s — unreadable on a
         phone, and a recap assertion for a viewer who never gave
         an answer. Rob's ruling: the neutral line is removed, not
         resized — the beat carries its question header alone. */
      return "";
    }
    if (itId === "I-04") {
      /* No lid answer on record at all: assert nothing. ("None of
         them" below is the summary of an actual stored "none"
         answer, never a fallback for missing data.) */
      if (!v) return "";
      if (v.response !== "none" && v.labels && v.labels.length) return v.labels.join(" \u00b7 ");
      /* The end-screen recap's own summary of the no-lid state
         (summarizeAnswer: "None of them") — a viewer who answered
         "none of them" painted blank here before this fix too. */
      return langES() ? "" : "None of them";
    }
    return "";
  }
  function refreshDynBeat(b) {
    if (!b.dynList) return true;
    /* ES skip (Kevin, 29 Dec 2026): the Section 7 figure chips are
       English lines laid over the film — on a Spanish link the chip
       layer stays dark; the Spanish film carries its own card. */
    if (langES()) {
      b.dynList.forEach(function (dc) {
        if (dc.node) { dc.node.textContent = ""; dc.node.style.display = "none"; }
      });
      return false;
    }
    var real = calcResultMonthly();
    var typical = real == null;
    var mo = typical ? CALC_AVERAGE_MONTHLY : real;
    var anyVisible = false;
    b.dynList.forEach(function (dc) {
      /* S07 V5: seat the chip for the stage's current mode first
         (portrait override or authored geometry). */
      var onP = dc.pv ? pvMode(dc) : false;
      var txt;
      /* S07 V6.1.1: the answers-roll chips resolve the viewer's
         stored interaction answers (the same stored values the
         end-screen recap reads). */
      if (dc.dyn === "beliefAnswer") txt = storedAnswerText("I-01");
      else if (dc.dyn === "lidAnswer") txt = storedAnswerText("I-04");
      /* H2 fix (16 Dec 2026): the belief roll step's header — the
         film's own I-01 question, verbatim from its card. The lid
         step's question is baked into the film; the belief step's
         ground is bare swirl, which is why Rob's watch showed one
         small answer line alone on an empty screen. Spanish keeps
         its established behavior (no header) until the ES film's
         wording is verified. */
      else if (dc.dyn === "beliefQ") txt = langES() ? "" : "DO YOU STILL BELIEVE THE DREAM IS POSSIBLE?";
      else if (dc.dyn === "typicalLabel") txt = typical ? "TYPICAL MEMBER" : "";
      /* Skipped path only: a solid cover over the film card's baked
         "YOUR NUMBER" header — it renders (as a blank navy box in
         the card's own #000A3B) exactly when the TYPICAL MEMBER
         label does, so the two headers never stack. On the
         personal path it resolves empty and never renders. */
      else if (dc.dyn === "yourNumberCover") txt = typical ? " " : "";
      else if (dc.dyn === "skipNote") txt = typical ? "YOU SKIPPED THE CALCULATOR \u2014 SO HERE'S THE TYPICAL MEMBER'S NUMBER." : "";
      /* On the typical path the number chips quote the $52.80 anchor
         figure itself, to the cent ($52.80 / $633.60): it is a quoted
         statistic, not a viewer result, so the whole-dollar display
         rounding that governs viewer pairs does not apply to it. */
      else if (typical && dc.dyn === "calcMo") txt = "$52.80";
      else if (typical && dc.dyn === "calcMoLine") txt = "$52.80 A MONTH \u00d7 12";
      else if (typical && dc.dyn === "calcYr") txt = "$633.60";
      else txt = dynChipText(dc.dyn, mo);
      if (txt) anyVisible = true;
      if (dc.node.textContent !== txt) dc.node.textContent = txt;
      /* A dyn chip whose text resolves empty (B53's start-not-finish
         line in an at/above-average world) must not render at all —
         .nchip is display:flex, so the hidden attribute cannot do it. */
      dc.node.style.display = txt ? "" : "none";
      var fs = (onP && dc.pv.fs) ? dc.pv.fs : dc.fs;
      var fc = (onP && dc.pv.fitChars != null) ? dc.pv.fitChars : dc.fitChars;
      if (fc && txt.length > fc) fs = fs * fc / txt.length;
      dc.node.style.fontSize = fs + "em";
      if (onP) fitTextChipP(dc.node);
    });
    /* V6.1.1: the return now reports whether ANY chip resolved
       visible, so a beat whose only content is a missing stored
       answer stays dark. The calc beats are unaffected — their
       figures always resolve (typical fallback). */
    return anyVisible;
  }

  /* Recap pick beats: the viewer's own Dream Board photo + name over
     the film's stock recap cards. Resolved at activation from the
     stored board (same source the end-screen recap reads). Returns
     false when the viewer has no gallery photo pick for a beat's
     category — the beat then stays dark and the baked card stands.
     Caption formats are each card's own: the ride card reads
     "THE {LABEL} YOU PICKED", the home card "THE {LABEL}". */
  var PICK_CAPTION_FORMATS = { ride: "THE {label} YOU PICKED", home: "THE {label}", calendar: "{label}", escape: "{label}", legacy: "{label}" };
  /* S07 TYPICAL BOARD (Rob, 7 Dec 2026): a viewer who skipped the
     Dream Board entirely used to meet empty photo mats and a bare
     "YOUR DREAM BOARD" ground in the close — it read as a mistake.
     Mirroring the TYPICAL MEMBER number treatment that already
     covers a skipped calculator, the pick beats now resolve from
     this typical board when the viewer has NO board material of
     any kind (no photo, text or upload pick in any category — the
     same test viewerHasBoardPicks makes). Ride + home are the old
     baked demo pair of record (the F-150 and the lake house); the
     other three are plain gallery picks. A viewer with ANY pick of
     their own never sees these — their beats resolve exactly as
     before, and a category they left empty on a partial board
     stays dark as it does today. The board-focus beats carry a
     boardNote chip that shows only on this path, saying plainly
     that these were picked for them. Captions on this path never
     claim "YOU PICKED" (the ride format drops it; the other
     formats are bare labels already).
     PATH FIX (7 Dec 2026, Rob's catch): the photo values below are
     the gallery items' canonical file URLs on the media worker —
     the same source the Dream Board itself loads. They originally
     carried repo-relative "assets/dreamboard/..." paths; when the
     gallery JPGs moved to R2 and the Pages tree was slimmed, those
     paths 404'd and the fallback painted titles with no photos
     (the build drive only asserted the backgroundImage string, so
     it passed while Rob's phone showed blanks). */
  var TYPICAL_BOARD = {
    calendar: { photo: "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/calendar/never-miss-a-game.jpg", label: "Never miss a game again", typical: true },
    escape: { photo: "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/escape/beach-week-grandkids.jpg", label: "A beach week with the grandkids", typical: true },
    home: { photo: "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/home/home-03.jpg", label: "Lake house at sunset", typical: true },
    ride: { photo: "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/ride/trucks/trucks-01.jpg", label: "F-150 King Ranch", typical: true },
    legacy: { photo: "https://thewayout-media.thewayoutlife.workers.dev/assets/dreamboard/legacy/college-paid-for-grandkids.jpg", label: "College paid for \u2014 every grandkid", typical: true }
  };
  /* Item 14 fix (8 Dec 2026): a pick chip's photo is only resolved
     when its beat activates (refreshPickBeat sets the CSS background
     at activation), so the image fetch STARTED at beat start and the
     film's white mat showed through until the photo landed — the
     white flash on the recap ride/home beats, worst on the first
     pick beat of the sequence. Preload every photo the recap can
     paint — the viewer's own board picks, plus the typical board a
     board-skipper will be shown — as soon as the board state is
     known: at chip build (fresh start / restored session) and the
     moment the board answer is recorded. Refs are kept so the
     decoded images stay in cache. */
  var pickPreloads = [], pickPreloadSeen = {};
  function preloadPickImages() {
    var urls = [];
    var board = (S.answers && S.answers.dream_board && S.answers.dream_board.board) || {};
    for (var k in board) { var e = board[k]; if (e && e.photo) urls.push(e.photo); }
    for (var t in TYPICAL_BOARD) { if (TYPICAL_BOARD[t] && TYPICAL_BOARD[t].photo) urls.push(TYPICAL_BOARD[t].photo); }
    urls.forEach(function (u) {
      if (!u || pickPreloadSeen[u]) return;
      pickPreloadSeen[u] = true;
      try { var im = new Image(); im.src = u; pickPreloads.push(im); } catch (e) { /* best-effort */ }
    });
  }
  function refreshPickBeat(b) {
    if (!b.pickList) return true;
    /* ES skip (Kevin, 29 Dec 2026): the recap pick captions ("THE
       {label}" over the viewer's Dream Board picks) and the
       skipped-board note exist only in English — on a Spanish link
       these beats stay dark; the Spanish film carries its own card. */
    if (langES()) return false;
    var board = (S.answers && S.answers.dream_board && S.answers.dream_board.board) || {};
    var noPicks = !viewerHasBoardPicks();
    var notes = [];
    for (var i = 0; i < b.pickList.length; i++) {
      var pc = b.pickList[i];
      if (pc.note) { notes.push(pc); continue; }
      /* S07 V5: seat the chip for the stage's current mode first. */
      var onP = pc.pv ? pvMode(pc) : false;
      var entry = board[pc.cat];
      if ((!entry || !entry.photo) && noPicks) entry = TYPICAL_BOARD[pc.cat] || entry;
      if (!entry || !entry.photo) return false;
      if (pc.img) {
        var url = 'url("' + entry.photo + '")';
        if (pc.node.style.backgroundImage !== url) pc.node.style.backgroundImage = url;
        if (pc.pv) {
          /* Portrait pick photos keep the full-bleed cover treatment;
             the ride cards instead get a wide window inside the
             film's tall mat (see the S07_PV geometry), so the whole
             vehicle reads — cover in the tall box center-cropped the
             truck's front and rear. (A pv.contain entry, if one is
             ever added, switches that chip to contain on its mat
             color.) */
          if (onP && pc.pv.contain) {
            pc.node.style.backgroundSize = "contain";
            pc.node.style.backgroundColor = pc.pv.bgc || "";
            pc.node.style.borderRadius = "20px";
          } else {
            pc.node.style.borderRadius = "";
            pc.node.style.backgroundSize = "";
            pc.node.style.backgroundColor = "";
          }
        }
      } else {
        var fmt = PICK_CAPTION_FORMATS[pc.cat] || "THE {label}";
        if (entry.typical && pc.cat === "ride") fmt = "THE {label}";
        var txt = fmt.replace("{label}", String(entry.label || "").toUpperCase());
        if (pc.node.textContent !== txt) pc.node.textContent = txt;
        var fs = (onP && pc.pv.fs) ? pc.pv.fs : pc.fs;
        var fc = (onP && pc.pv.fitChars != null) ? pc.pv.fitChars : pc.fitChars;
        if (fc && txt.length > fc) fs = fs * fc / txt.length;
        pc.node.style.fontSize = fs + "em";
        if (onP) fitTextChipP(pc.node);
      }
    }
    for (var n = 0; n < notes.length; n++) {
      notes[n].node.style.display = noPicks ? "" : "none";
      if (notes[n].pv) {
        var onN = pvMode(notes[n]);
        notes[n].node.style.fontSize = ((onN && notes[n].pv.fs) ? notes[n].pv.fs : notes[n].fs) + "em";
      }
    }
    return true;
  }

  /* S07 V6.1.1 collage chips (the bestcase-goals beat + the flash
     beat's collage step): the saved-board mosaic — the same
     renderer the close cover and the end-screen recap use — fills
     the chip stage at activation. Returns false when the viewer
     has no board material: the beat/step then stays dark and the
     film's own card stands. */
  function refreshCollageBeat(b, typicalOk) {
    if (!b.collageList) return true;
    var ok = false;
    b.collageList.forEach(function (cc) {
      /* C2 fix (16 Dec 2026): seat the collage for the stage's mode
         and mark portrait instances, so the mosaic renders as a tall
         board that fills the portrait frame instead of the landscape
         16/9 strip stranded at the top (Rob's circled frame). */
      if (cc.pv) {
        var onC = pvMode(cc);
        try { cc.node.classList.toggle("pv", !!onC); } catch (e) { /* best-effort */ }
        if (!onC) cc.node.style.height = "";
      }
      if (cc.populated) { ok = true; return; }
      /* D7 fix (16 Dec 2026): with typicalOk (the flash beat's
         call path only), a viewer with no board of their own gets
         the collage step from the typical board — the same
         typical material the flash's pick steps already resolve
         — so the flash shows its sixth step. The bestcase-goals
         beat calls without the flag and keeps its established
         behavior: no board of their own, no collage. */
      var board = null;
      if (viewerHasBoardPicks()) board = (S.answers && S.answers.dream_board && S.answers.dream_board.board) || {};
      /* ES skip (Kevin, 29 Dec 2026): the typical board's captions
         exist only in English — on a Spanish link the collage step
         stays dark for a viewer with no board of their own. A real
         board renders as picked, in the board's own words. */
      else if (typicalOk && !langES()) board = TYPICAL_BOARD;
      if (!board) return;
      var col = savedCollageEl(board);
      if (col) { cc.node.appendChild(col); cc.populated = true; ok = true; }
    });
    return ok;
  }

  /* S07 V6.1.1 flash beat (79.20-82.37): the viewer's own material
     cycles over the film's neutral ground — skipping any step whose
     material the viewer doesn't have. Returns false when nothing is
     available (the neutral ground stands, as filmed).
     C1 restructure (16 Dec 2026, Rob's staging watch): the six
     ~0.53s steps stacked and ghosted on the empty swirl and broke
     his no-flash rule (no visual under a good second). The steps are
     now three — the two answers composed on one step, the number,
     and the board collage (the ride/home photos live in its tiles) —
     so every step holds >= ~1.06s and each element still shows
     exactly once. */
  function refreshFlashBeat(b, t) {
    if (!b.flashSubs) return true;
    var avail = [];
    b.flashSubs.forEach(function (sub) {
      var ok = true;
      if (sub.dynList) ok = refreshDynBeat({ dynList: sub.dynList });
      if (ok && sub.pickList) ok = refreshPickBeat({ pickList: sub.pickList });
      if (ok && sub.collageList) ok = refreshCollageBeat({ collageList: sub.collageList }, true);
      if (ok) avail.push(sub);
    });
    if (!avail.length) return false;
    /* Rob, 15 Dec 2026: each available step shows ONCE, held evenly
       across the whole window. The old fixed 0.53s step wrapped
       modulo the available count, so a short list (the demo path's
       number + ride + home) cycled twice inside the window — every
       dream flashing up two times in quick succession. Now the
       window is divided by the number of available steps and the
       index never wraps: each step earns the full stretch it is
       given, and the last step holds to the window's end. Any step
       count behaves: 6 steps ~0.53s each (as before), 3 steps
       ~1.06s each, 2 steps ~1.58s each, 1 step the whole window. */
    var fw = s07BeatWin(b);
    var step = (fw[1] - fw[0]) / avail.length;
    var idx = Math.floor((t - fw[0]) / step);
    if (idx >= avail.length) idx = avail.length - 1;
    if (idx < 0) idx = 0;
    b.flashSubs.forEach(function (sub) { sub.node.hidden = sub !== avail[idx]; });
    return true;
  }

  function syncChips() {
    if (!chipLayerEl || !chipFrameEl) return;
    var active = null, activeFrom = 0;
    var sp = $("screen-player");
    if (sp && !sp.hidden && $("overlay").hidden && !S.finished && video && S.manifest) {
      var sec = currentSection();
      if (sec) {
        var t = video.currentTime;
        for (var i = 0; i < chipBeatEls.length; i++) {
          var b = chipBeatEls[i];
          /* [from, to): abutting beats (the s06 v6 demo set) hand over
             cleanly at their shared boundary — with <= the outgoing
             beat double-drew one rAF tick over the incoming picture,
             one of the visible flicker sources (6 Dec 2026). */
          /* D10 (16 Dec 2026): a beat may carry a Spanish start
             (fromES) — the ES cut's own timing for the same picture,
             the beat-level analogue of the interactions' timingES.
             On Spanish links fromES governs the start; every other
             link keeps from, byte-identical in behaviour. */
          var bf = (langES() && typeof b.fromES === "number") ? b.fromES : b.from;
          /* D10 v3 (16 Dec 2026): a beat may also carry a Spanish end
             (toES) — the ES entrance-cover beat ends when the Spanish
             film cuts to the settled diagram. Every other link keeps
             to, byte-identical in behaviour. */
          var bt = (langES() && typeof b.toES === "number") ? b.toES : b.to;
          /* S07 films: translate the beat window onto the playing
             film's timeline — the variant deltas when a variant is
             latched, and the manifest's insertion shift on every
             EN path (variant or base film). s07BeatShift returns 0
             for ES/CA, whose films carry no insertion. */
          if (b.sec === "s07") { var sh = s07BeatShift(b); if (sh) { bf += sh; bt += sh; } }
          if (b.sec === sec.id && t >= bf && t < bt) {
            /* Aspect gate (15 Dec 2026): a beat measured for one
               aspect never paints on the other aspect's file. */
            if (b.aspect && b.aspect !== playingAspect()) continue;
            /* B120: passage beats inside the v14 insert exist only
               on paths that carry the insertion (EN films). */
            if (b.postInsert && !s07InsertApplies()) continue;
            if (b.dynList && !refreshDynBeat(b)) continue;
            if (b.pickList && !refreshPickBeat(b)) continue;
            if (b.collageList && !refreshCollageBeat(b, b.typicalOk)) continue;
            if (b.flashSubs && !refreshFlashBeat(b, t)) continue;
            active = b; activeFrom = bf; break;
          }
        }
      }
    }
    var key = active ? active.id : "";
    /* D2 fix (16 Dec 2026): frame-presented gate. A beat CHANGE
       paints only once a frame from at/near the new beat's start
       has actually been PRESENTED (pfCT, fed by
       requestVideoFrameCallback in bindVideo). At the
       belief-answer seam the settle freeze can release on
       'seeked'/'canplay' while the phone still presents the
       belief card's tail; the playhead had already crossed into
       the next beat, so card 1's chips painted over the card.
       Holding the outgoing beat until the presented frame
       catches up sequences the two the way the viewer sees
       them. Where no frame has ever been presented-tracked
       (pfCT -1: test shims), the gate is inert. It also stands
       down while paused: a paused seek presents its target
       frame, and with no further timeupdate coming, a held
       switch would strand the outgoing beat on screen. */
    /* Cycle-3 tightening of the D2 gate: after a belief-swap
       landing the seek presents the landing frame (resumeAt 9.87),
       which sits only 0.03s before card 1's beat start (9.90) —
       inside the 0.05 tolerance above, so the gate waved card 1's
       chips through while a phone was still presenting the YES
       card's last frame with the audio already running: the layers
       stacked. For the first beat at/after a swap landing, the
       tolerance is ZERO — the chips wait until a frame from the
       beat itself has been presented. */
    var chipTol = 0.05;
    if (chipStrictFrom >= 0 && active && activeFrom >= chipStrictFrom - 0.01 && activeFrom <= chipStrictFrom + 1.0) chipTol = 0;
    if (active && key !== chipActiveId && video && !video.paused && pfCT >= 0 && pfCT < activeFrom - chipTol) return;
    if (chipStrictFrom >= 0 && active && activeFrom >= chipStrictFrom - 0.01 && pfCT >= activeFrom) chipStrictFrom = -1;
    if (key === chipActiveId) { if (active) { refreshDynBeat(active); refreshPickBeat(active); if (active.collageList) refreshCollageBeat(active, active.typicalOk); if (active.flashSubs) refreshFlashBeat(active, video ? video.currentTime : 0); layoutChipFrame(); } return; }
    chipActiveId = key;
    chipBeatEls.forEach(function (b) { b.node.hidden = b !== active; });
    chipLayerEl.hidden = !active;
    if (active) layoutChipFrame();
  }

  /* ---------------- acronym stacks (B37) ----------------
     Rob (30 Nov 2026): the RLAA line names the discipline fast —
     "RLAA. Read, listen, associate, and take massive action." He wants
     it to HIT visually: the letters stacked BIG and vertical on a navy
     panel, each RLAA word appearing beside its letter at the moment
     the narration speaks it.
     Passive like the chips: pointer-events none, below the card
     overlay, purely a function of currentTime — seeks, pauses and
     playback rate all stay honest, and the stack can never trap or
     block the viewer.
     RESTRUCTURE (7 Dec 2026): the RLAA block moved from s05's head into
     s04 (Step 2, after the library/MFC line, before the hunger passage),
     so this beat is keyed to s04. Cues are MEASURED word onsets from
     word-timestamped ASR (whisper-medium) of the shipped audio,
     block-relative: RLAA 7.40 · Read 8.24 · Listen 8.70 · Associate
     9.32 · Action 10.86 ("take massive action"); the line ends ~11.02,
     so the stack clears at 11.15. The block starts at the insertion
     point below (s04-local), so every cue is insertion + block-relative.
     The NET beat was REMOVED in the same pass: its line ("We call it
     net learning, no extra time") is in the script but is NOT spoken
     in the current film audio — verified by two ASR passes (one at
     +12 dB) and an RMS-envelope match against a known bed-only pause.
     There is no spoken anchor for a NET stack in this cut; restore the
     beat only if the line is ever recorded in. */
  var ACRO_BEATS = [
    { id: "rlaa", sec: "s04", from: 115.667, to: 119.417, rows: [
      { letter: "R", word: "Read", at: 116.507 },
      { letter: "L", word: "Listen", at: 116.967 },
      { letter: "A", word: "Associate", at: 117.587 },
      { letter: "A", word: "Action", at: 119.127 }
    ] }
  ];
  var acroLayerEl = null, acroFrameEl = null, acroBeatEls = [], acroStateKey = "__none__";
  function buildAcro() {
    acroLayerEl = $("acro-layer");
    acroFrameEl = $("acro-frame");
    if (!acroLayerEl || !acroFrameEl) return;
    ACRO_BEATS.forEach(function (b) {
      var holder = el("div", "acro-beat acro-" + b.id);
      holder.hidden = true;
      var stack = el("div", "acro-stack");
      var rowEls = [];
      b.rows.forEach(function (r) {
        var row = el("div", "acro-row");
        row.appendChild(el("span", "acro-letter", r.letter));
        var w = null;
        if (r.word) { w = el("span", "acro-word", r.word); w.hidden = true; row.appendChild(w); }
        stack.appendChild(row);
        rowEls.push({ row: row, word: w });
      });
      if (b.caption) stack.appendChild(el("div", "acro-caption", b.caption));
      holder.appendChild(stack);
      acroFrameEl.appendChild(holder);
      acroBeatEls.push({ id: b.id, sec: b.sec, from: b.from, to: b.to, rows: b.rows, node: holder, rowEls: rowEls });
    });
  }
  /* Same picture-box math as layoutChipFrame, for #acro-frame. */
  function layoutAcroFrame() {
    if (!acroLayerEl || !acroFrameEl || !video) return;
    if (!video.getBoundingClientRect || !acroLayerEl.getBoundingClientRect) return;
    try {
      var vr = video.getBoundingClientRect(), lr = acroLayerEl.getBoundingClientRect();
      if (!vr.width || !vr.height || !lr.width) return;
      var vw = video.videoWidth || 1280, vh = video.videoHeight || 720;
      var scale = Math.min(vr.width / vw, vr.height / vh);
      var pw = vw * scale, ph = vh * scale;
      acroFrameEl.style.left = (vr.left - lr.left + (vr.width - pw) / 2) + "px";
      acroFrameEl.style.top = (vr.top - lr.top + (vr.height - ph) / 2) + "px";
      acroFrameEl.style.width = pw + "px";
      acroFrameEl.style.height = ph + "px";
      acroFrameEl.style.fontSize = (ph / 100) + "px";
    } catch (e) { /* geometry is best-effort; the stack hides rather than misplace */ }
  }
  function syncAcro() {
    if (!acroLayerEl || !acroFrameEl) return;
    var beat = null, mask = "";
    var sp = $("screen-player");
    if (sp && !sp.hidden && $("overlay").hidden && !S.finished && video && S.manifest) {
      var sec = currentSection();
      if (sec) {
        var t = video.currentTime;
        for (var i = 0; i < acroBeatEls.length; i++) {
          var b = acroBeatEls[i];
          if (b.sec === sec.id && t >= b.from && t < b.to) { beat = b; break; }
        }
        if (beat) {
          for (var j = 0; j < beat.rows.length; j++) {
            mask += (beat.rows[j].word && t >= beat.rows[j].at) ? "1" : "0";
          }
        }
      }
    }
    var key = beat ? beat.id + ":" + mask : "";
    if (key === acroStateKey) { if (beat) layoutAcroFrame(); return; }
    acroStateKey = key;
    acroBeatEls.forEach(function (b) {
      var on = b === beat;
      b.node.hidden = !on;
      if (on) {
        for (var j = 0; j < b.rowEls.length; j++) {
          var lit = mask.charAt(j) === "1";
          if (lit) b.rowEls[j].row.classList.add("lit"); else b.rowEls[j].row.classList.remove("lit");
          if (b.rowEls[j].word) b.rowEls[j].word.hidden = !lit;
        }
      }
    });
    acroLayerEl.hidden = !beat;
    if (beat) layoutAcroFrame();
  }

  /* ---------------- Section 6 stacking redesign (B39) ----------------
     Rob (30 Nov 2026): the baked chain graphic (ROB / YOU / … / CURLY
     STOOGE in a straight line, Larry and Moe missing entirely) is
     replaced by a full-frame animated scene in the film's art style,
     covering the baked chain for its whole window. Narration staging
     (word-timestamped ASR of the shipped s06, see B39 log; Cut D,
     1 Dec 2026: every staging time below shifted -4.76s with the B12
     splice — the scene itself is untouched; combined-pass remap,
     2 Dec 2026: every staging time below shifted +0.151s with the
     s06 ONLY splice at 19.50-21.10; trim-pass remap, 2 Dec 2026
     evening: every staging time below shifted +0.528s with the
     "just four people" splice at 17.55-19.42; boundary re-split
     ship, 3 Dec 2026: every staging time below shifted -1.95s with
     the s06 head re-split):
       31.56 scene cuts in (navy graphic bg) — "You don't build this
             alone. You build it as a team." → chain alone: inviter and
             viewer in the line, real names on their slots.
       34.21 "And here's how we build." → Larry, Moe and Curly appear
             at the RIGHT as named circles, connector lines running
             FROM the inviter's circle to each — the inviter's contacts.
       35.87 "We build your first team with you, never alone." → the
             three MOVE down into the chain below the viewer.
       38.17 settled hold ("Because this is what this community is
             really about.") until the scene cuts to Chris at 42.05.
     Names: inviter/viewer from the player's stores (fallbacks ROB /
     YOU); Larry/Moe/Curly are the fixed example contacts, first names
     only beside avatars per Rob's name-format split. Pure function of
     currentTime like the chips and acronym stacks — seek-safe, never
     blocks the film or a card. */
  var DEMO_FROM = 31.93, DEMO_TO = 42.47;   /* +0.37 — A9 pause insert (3 Dec 2026) */
  var demoLayerEl = null, demoFrameEl = null, demoSceneEl = null, demoStateKey = "__init__";
  var AVATAR_SVG = "data:image/svg+xml," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#5EA2EC'/><stop offset='1' stop-color='#2456D8'/></linearGradient></defs><rect width='100' height='100' fill='url(#g)'/><circle cx='38' cy='33' r='13' fill='#EAF2FE'/><path d='M13 84c3-15 13-22 25-22s22 7 25 22z' fill='#EAF2FE'/><rect x='64' y='50' width='25' height='42' rx='5' fill='#0F2D5F'/><rect x='67.5' y='55' width='18' height='25' rx='2' fill='#9CC2F7'/><circle cx='76.5' cy='86' r='2.4' fill='#9CC2F7'/></svg>");

  function demoStageAt(t) {
    if (t < DEMO_FROM || t > DEMO_TO) return "";
    if (t < 34.58) return "s1";
    if (t < 36.24) return "s2";
    if (t < 38.54) return "s3";
    return "s4";
  }

  function buildDemo() {
    demoLayerEl = $("demo-layer");
    demoFrameEl = $("demo-frame");
    if (!demoLayerEl || !demoFrameEl) return;
    /* Idempotent (B40 item 2b): rebuilt when a resume restores the
       viewer's identity, so the scene's labels carry the real names. */
    demoFrameEl.replaceChildren();
    demoSceneEl = null;
    demoStateKey = "__init__";
    var inv = (inviterFirstName() || "ROB").toUpperCase();
    var vie = viewer.name ? viewer.name.split(" ")[0].toUpperCase() : "YOU";
    var scene = el("div", "scene");
    if (document.createElementNS) {
      var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "scene-lines");
      svg.setAttribute("viewBox", "0 0 1600 900");
      svg.setAttribute("preserveAspectRatio", "none");
      var spine = document.createElementNS("http://www.w3.org/2000/svg", "line");
      spine.setAttribute("x1", "720"); spine.setAttribute("y1", "40");
      spine.setAttribute("x2", "720"); spine.setAttribute("y2", "800");
      spine.setAttribute("class", "spine");
      svg.appendChild(spine);
      [171, 270, 369].forEach(function (yy) {
        var ln = document.createElementNS("http://www.w3.org/2000/svg", "line");
        ln.setAttribute("x1", "795"); ln.setAttribute("y1", "270");
        ln.setAttribute("x2", "1069"); ln.setAttribute("y2", String(yy));
        ln.setAttribute("class", "br");
        svg.appendChild(ln);
      });
      /* Portrait fan (15 Dec 2026): in the tall frame the middle branch
         row IS the inviter's label row — Moe's node sat on the sender's
         name and the diagonals crossed it. The .brp set runs from the
         same junction (795,270 — below the portrait label band) down to
         the re-seated portrait mover centers; CSS shows .brp and hides
         .br only while the scene carries .pf. */
      [293, 342, 392].forEach(function (yy) {
        var ln = document.createElementNS("http://www.w3.org/2000/svg", "line");
        ln.setAttribute("x1", "795"); ln.setAttribute("y1", "270");
        ln.setAttribute("x2", "1069"); ln.setAttribute("y2", String(yy));
        ln.setAttribute("class", "brp");
        svg.appendChild(ln);
      });
      scene.appendChild(svg);
    }
    var centers = [7, 18.5, 30, 41.5, 53, 64.5, 76, 87.5];
    centers.forEach(function (cy, i) {
      var slot = el("div", "scene-slot" + (i === 2 || i === 4 ? " ring" : "") + (i >= 5 ? " ph" : ""));
      slot.style.left = "41.8%";
      slot.style.top = (cy - 5.7) + "%";
      if (i < 5) {
        var img = el("img", "scene-av");
        img.src = AVATAR_SVG;
        img.alt = "";
        slot.appendChild(img);
      }
      if (i === 2 || i === 4) {
        var lab = el("span", "scene-label");
        lab.textContent = i === 2 ? inv : vie;
        slot.appendChild(lab);
      }
      scene.appendChild(slot);
    });
    ["Larry", "Moe", "Curly"].forEach(function (nm, i) {
      var mv = el("div", "scene-mover m" + (i + 1));
      var img = el("img", "scene-av");
      img.src = AVATAR_SVG;
      img.alt = "";
      mv.appendChild(img);
      var lab = el("span", "scene-label");
      lab.textContent = nm;
      mv.appendChild(lab);
      scene.appendChild(mv);
    });
    demoFrameEl.appendChild(scene);
    demoSceneEl = scene;
  }

  /* Same picture-box math as layoutAcroFrame, for #demo-frame. */
  function layoutDemoFrame() {
    if (!demoLayerEl || !demoFrameEl || !video) return;
    if (!video.getBoundingClientRect || !demoLayerEl.getBoundingClientRect) return;
    try {
      var vr = video.getBoundingClientRect(), lr = demoLayerEl.getBoundingClientRect();
      if (!vr.width || !vr.height || !lr.width) return;
      var vw = video.videoWidth || 1280, vh = video.videoHeight || 720;
      var scale = Math.min(vr.width / vw, vr.height / vh);
      var pw = vw * scale, ph = vh * scale;
      demoFrameEl.style.left = (vr.left - lr.left + (vr.width - pw) / 2) + "px";
      demoFrameEl.style.top = (vr.top - lr.top + (vr.height - ph) / 2) + "px";
      demoFrameEl.style.width = pw + "px";
      demoFrameEl.style.height = ph + "px";
      demoFrameEl.style.fontSize = (ph / 100) + "px";
    } catch (e) { /* geometry is best-effort; the scene hides rather than misplace */ }
  }

  function syncDemo() {
    if (!demoLayerEl || !demoFrameEl || !demoSceneEl) return;
    var stage = "";
    var sp = $("screen-player");
    if (sp && !sp.hidden && $("overlay").hidden && !S.finished && video && S.manifest) {
      var sec = currentSection();
      if (sec && sec.id === "s06") stage = demoStageAt(video.currentTime);
    }
    if (stage === demoStateKey) { if (stage) layoutDemoFrame(); return; }
    demoStateKey = stage;
    demoLayerEl.hidden = !stage;
    if (stage) {
      demoSceneEl.className = "scene " + stage + (portraitStageActive() ? " pf" : "");
      layoutDemoFrame();
    }
  }

  /* ---- B39 Addendum 2 stacking scene: RETIRED (S07 V6.1.1, 6 Dec 2026) ----
     The DOM stack overlay (windows 161.46-196.80) predated the
     film's own re-rendered stack: over the v6.1 film it painted on
     top of the worst-case card and collided with the film's baked
     stack (its internal person labels doubling the film's). The
     v6.1 film's in-film stack — spine, pulsing next-spot ring,
     landings YOU 190.24 / FRIEND 199.42 / LARRY 201.20 / MOE
     202.32 / CURLY 203.24, first names only — is the one of
     record, so the overlay is deleted outright: buildStack /
     syncStack / layoutStackFrame and every call site are gone.
     The #stack-layer element in index.html stays in the DOM,
     hidden forever. */

  /* ---------------- B38: standby priming + promotion ----------------
   * Diagnosis: player-section-buffering-diagnosis-20261130.md. The old
   * preload element was load()-only — iOS downloads almost nothing for
   * a paused element, so every boundary paid a full cold load on the
   * critical path. Now the standby is PLAYED muted (the only signal
   * iOS honors) until its buffer covers the whole section, then paused;
   * at the boundary the two elements swap roles and the outgoing frame
   * stays up until the incoming element fires 'playing'. Any doubt —
   * standby not ready, fullscreen native player up — falls back to
   * exactly today's cold load.
   * B51 (buffering-diagnosis-20261202.md): the all-or-nothing bar was
   * itself the top stall cause — a standby at 99% buffered was thrown
   * away and the boundary cold-loaded anyway. Readiness is now
   * PARTIAL: the first STANDBY_HEAD_SECONDS buffered from 0 promotes,
   * and the promoted element keeps buffering as it plays.
   * B66 (section-pool, Rob 6 Dec 2026): two elements were not enough —
   * at a forward settle the outgoing element was immediately re-primed
   * with the NEXT section, throwing away the buffer of the section
   * just left, so going BACK (menu jump, Back-15s across the seam)
   * cold-loaded a section the viewer had already played — a visible
   * ~0.5s black/buffer pause in both directions, every time. The stage
   * now pools THREE elements (prev / current / next — never more, for
   * mobile Safari's decoder limits): at a forward settle the outgoing
   * element becomes the PREV holder with its buffer intact, and the
   * old prev holder (outside the window) recycles as the next standby;
   * at a backward settle the mirror image runs. Returning to a pooled
   * section promotes its retained element — no src change, no load(). */
  var standby = { idx: -1, ready: false };
  /* Stall hardening (16 Dec 2026, Rob's iPhone recording): the
     next-section prime ran at full tilt while Section 6 played and
     starved the PLAYING film near its end (Orrin's closing frame
     sat frozen under the spinner for ~6s). The prime must yield:
     whenever the playing element's buffered head drops below 5s,
     both pooled primes pause; they resume only when the playing
     head is comfortable again (> 10s) or playback stops. Near a
     section's end the head can never exceed the remaining seconds,
     so the prime simply finishes during the boundary gate — a
     short honest wait there instead of a frozen film mid-sentence,
     which is exactly Rob's buffer-over-drag ruling. */
  var primeYielded = false;
  function yieldPrimesNow() {
    primeYielded = true;
    try { if (preloadVideo) preloadVideo.pause(); } catch (e) { /* best-effort */ }
    try { if (prevVideo) prevVideo.pause(); } catch (e) { /* best-effort */ }
  }
  function standbyYieldCheck() {
    if (!video || !playIntent || video.paused || video.ended) {
      if (primeYielded) { primeYielded = false; playStandby(); playPrev(); }
      return;
    }
    var head = 0;
    try { head = bufferedAhead(video, video.currentTime || 0); } catch (e) { head = 0; }
    /* E1 fix (16 Dec 2026, Rob's staging watch): the yield hysteresis
       starved the next section's prime for most of Section 6 — the
       resume bar (head > 10) rarely clears on a just-in-time link, so
       at the boundary the gate had to pull its whole head under the
       spinner (~13s over S6's frozen closing card). When the playing
       film's own buffer already covers everything left of it, the
       prime cannot starve it: release the yield for the rest of the
       section so the prime finishes BEFORE the boundary. The resume
       bar also narrows (10 -> 7) so the prime makes progress in the
       stretches where the playing film holds any real cushion.
       REWIND FIX (17 Dec 2026): the resume bar narrows again, 7 -> 5
       (the engage floor itself). The 5-7 band is exactly where a
       just-in-time link lives, and a yield latched by a 'waiting'
       event (any stall, any seek) could hold there for the rest of
       a section — the prime frozen while the film demonstrably had
       a working cushion. The engage side (head < 5) is untouched:
       it, not the resume bar, is what protects the playing film. */
    var covered = false;
    try {
      var durE = video.duration || 0, ctE = video.currentTime || 0;
      if (durE && head >= (durE - ctE) - 1) covered = true;
    } catch (e) { /* best-effort */ }
    if (!primeYielded && head < 5 && !covered) {
      yieldPrimesNow();
      logEvent("prime_yield", { section: currentSection() ? currentSection().id : "", head: Math.round(head * 10) / 10 });
    } else if (primeYielded && (head >= 5 || covered)) {
      primeYielded = false;
      playStandby(); playPrev();
    }
  }
  var prevHeld = { idx: -1, ready: false };
  var STANDBY_HEAD_SECONDS = 12;   /* E1 fix (16 Dec 2026): was 25 — a prime that had pulled 12-24s of head was still 'not ready' and the boundary gate re-pulled from there; 12s of head is the runway the gate itself was built on. */
  var swapPending = false;
  var swapKind = null, swapOutgoing = null;

  function primeStandby(idx) {
    standby.idx = idx; standby.ready = false;
    if (!preloadVideo || !S.manifest || idx < 0 || idx >= S.manifest.sections.length) return;
    var sec = S.manifest.sections[idx];
    try {
      preloadVideo.muted = true;
      var want = mediaUrl(sec);
      var have = (preloadVideo.getAttribute && preloadVideo.getAttribute("src")) || preloadVideo.src || "";
      if (have !== want && !String(have).endsWith(want)) {
        preloadVideo.src = want;
        preloadVideo.load();
      }
      playStandby();
    } catch (e) { /* priming is best-effort */ }
  }

  function playStandby() {
    if (!preloadVideo || standby.idx < 0 || standby.ready) return;
    if (primeYielded) return;   // the playing film owns the pipe
    /* B95: a cold start gate owns the pipe until it releases. */
    if (gateHold && gateHold.mode === "cold" && gateHold.idx === S.sectionIndex) return;
    var ov = $("overlay");
    if (ov && !ov.hidden) return;   // a card holds ALL media still
    /* The standby is a picture buffer only — it must NEVER be an
       audible source beside the active film. */
    try { preloadVideo.muted = true; } catch (e) { /* shim */ }
    try { var p = preloadVideo.play(); if (p && p.catch) p.catch(function () {}); } catch (e) { /* best-effort */ }
  }

  function checkStandby() {
    if (standby.ready || standby.idx < 0 || !preloadVideo) return;
    var el = preloadVideo, done = false;
    try {
      if (el.duration && el.buffered && el.buffered.length) {
        /* B51: partial readiness — a head buffer of STANDBY_HEAD_SECONDS
           (or the whole section, when shorter) is enough to promote. */
        var need = Math.min(el.duration - 0.5, STANDBY_HEAD_SECONDS);
        for (var i = 0; i < el.buffered.length; i++) {
          if (el.buffered.start(i) <= 0.05 && el.buffered.end(i) >= need) done = true;
        }
      }
      if (!done && el.readyState >= 3 && el.duration && el.currentTime >= el.duration - 0.6) done = true;
    } catch (e) { /* shim elements report nothing — never ready, cold path */ }
    if (done) {
      standby.ready = true;
      try { el.pause(); } catch (e) { /* best-effort */ }
    }
  }

  /* B66: the prev slot mirrors the standby machine — the element is
     pointed at a section and (when it did not just play that section
     as the active element) primed by muted play until its head is
     buffered, then paused with the buffer retained. */
  function primePrev(idx) {
    prevHeld.idx = idx; prevHeld.ready = false;
    if (!prevVideo || !S.manifest || idx < 0 || idx >= S.manifest.sections.length) return;
    var sec = S.manifest.sections[idx];
    try {
      prevVideo.muted = true;
      var want = mediaUrl(sec);
      var have = (prevVideo.getAttribute && prevVideo.getAttribute("src")) || prevVideo.src || "";
      if (have !== want && !String(have).endsWith(want)) {
        prevVideo.src = want;
        prevVideo.load();
      }
      playPrev();
    } catch (e) { /* priming is best-effort */ }
  }

  function playPrev() {
    if (!prevVideo || prevHeld.idx < 0 || prevHeld.ready) return;
    if (primeYielded) return;   // the playing film owns the pipe
    /* B95: a cold start gate owns the pipe until it releases. */
    if (gateHold && gateHold.mode === "cold" && gateHold.idx === S.sectionIndex) return;
    var ov = $("overlay");
    if (ov && !ov.hidden) return;   // a card holds ALL media still
    try { prevVideo.muted = true; } catch (e) { /* shim */ }
    try { var p = prevVideo.play(); if (p && p.catch) p.catch(function () {}); } catch (e) { /* best-effort */ }
  }

  function checkPrev() {
    if (prevHeld.ready || prevHeld.idx < 0 || !prevVideo) return;
    var el = prevVideo, done = false;
    try {
      if (el.duration && el.buffered && el.buffered.length) {
        var need = Math.min(el.duration - 0.5, STANDBY_HEAD_SECONDS);
        for (var i = 0; i < el.buffered.length; i++) {
          if (el.buffered.start(i) <= 0.05 && el.buffered.end(i) >= need) done = true;
        }
      }
      if (!done && el.readyState >= 3 && el.duration && el.currentTime >= el.duration - 0.6) done = true;
    } catch (e) { /* shim elements report nothing — never ready, cold path */ }
    if (done) {
      prevHeld.ready = true;
      try { el.pause(); } catch (e) { /* best-effort */ }
    }
  }

  /* Portrait wiring guard (13 Dec 2026): the aspect choice is made at
     section start, so a pooled element may only promote when the file
     it carries is the file mediaUrl chooses NOW for this section. A
     viewer who rotated since the element was primed (or since it last
     played this section) declines the promotion and takes the cold
     path, which loads the currently-chosen file. With no rotation the
     src always matches and behavior is exactly as before. */
  function primedSrcMatches(elm, idx) {
    try {
      if (!elm || !S.manifest || !S.manifest.sections[idx]) return true;
      var want = mediaUrl(S.manifest.sections[idx]);
      var have = (elm.getAttribute && elm.getAttribute("src")) || elm.src || "";
      if (!have) return true;
      return have === want || String(have).endsWith(want);
    } catch (e) { return true; }
  }

  /* B116 (20 Dec 2026): a section start is a hard sync point. The
     active element may be PLAYING — playhead advanced — well before
     the official start: the standby prime free-runs while it buffers
     (B38), and Rob's B115 iPhone recording proves the seam still
     bites through it: the Section 1 element started silently under
     the I-00 validation clip and its audio only arrived ~5s in,
     mid-sentence ("For most of history" was the first film line
     heard; "The American dream..." never sounded), while his other
     watch heard the film's head as a stray syllable before the
     start. The same-tick un-mute + seek + play() at promotion and
     release cannot re-sync an element on iOS: the seek is
     asynchronous and can be dropped, and the un-mute was tied to no
     frame evidence at all. The rules now:
       - a promotion keeps the incoming element MUTED through the
         seek and play(); settleSwap — which B115 already gates on
         presented-frame evidence — performs the un-mute;
       - a gate release that does not promote arms the same wait
         against the element's first presented frame directly;
       - the un-mute first re-seeks if the playhead has drifted more
         than 0.5s from the start position, and a plain 1200ms
         one-shot fallback un-mutes regardless, so a start can never
         be left muted by a failure in the evidence machinery. */
  var startUnmute = null;   // { el, startAt, timer, resought }
  function armStartUnmute(el, startAt) {
    cancelStartUnmute();
    if (!el) return;
    var rec = startUnmute = { el: el, startAt: startAt, timer: null, resought: false };
    rec.timer = setTimeout(function () {
      if (startUnmute !== rec) return;
      startUnmute = null;
      finishStartUnmute(rec, "fallback-1200ms");
    }, 1200);
    if (rec.timer && typeof rec.timer.unref === "function") rec.timer.unref();
  }
  function cancelStartUnmute() {
    if (startUnmute && startUnmute.timer) clearTimeout(startUnmute.timer);
    startUnmute = null;
  }
  function finishStartUnmute(rec, how) {
    try {
      var el = rec.el;
      if (!el || el !== video) return;
      var drift = Math.abs((el.currentTime || 0) - rec.startAt);
      if (drift > 0.5 && !rec.resought) {
        /* The start seek did not land: issue it again and give it a
           short settle before sounding — un-muting first is what
           put the film's head in the wrong place. */
        rec.resought = true;
        try { el.currentTime = rec.startAt; } catch (e) { /* shim */ }
        startUnmute = rec;
        rec.timer = setTimeout(function () {
          if (startUnmute !== rec) return;
          startUnmute = null;
          finishStartUnmute(rec, "reseek-settle");
        }, 600);
        if (rec.timer && typeof rec.timer.unref === "function") rec.timer.unref();
        return;
      }
      el.muted = false;
      try { logEvent("start_unmute", { how: how, at: Math.round((el.currentTime || 0) * 10) / 10 }); } catch (e) { /* shim */ }
    } catch (e) { /* shim */ }
  }
  function settleStartUnmute(how) {
    var rec = startUnmute;
    if (!rec) return;
    startUnmute = null;
    if (rec.timer) clearTimeout(rec.timer);
    finishStartUnmute(rec, how);
  }
  /* Gate releases that take the cold / fallback path have no swap
     to settle: wait for the active element's first presented frame
     at/after the start position directly (rVFC where offered; the
     1200ms fallback in armStartUnmute backstops engines without). */
  function armGateStartUnmute(startAt) {
    var el = video;
    if (!el) return;
    armStartUnmute(el, startAt);
    var rec = startUnmute;
    if (!rec || typeof el.requestVideoFrameCallback !== "function") return;
    var onFrame = function (now, meta) {
      if (startUnmute !== rec) return;
      var mt = meta && typeof meta.mediaTime === "number" ? meta.mediaTime : null;
      if (mt !== null && mt < startAt - 0.3) {
        /* A frame from before the start position — wait for the
           frame the start actually presents. */
        try { el.requestVideoFrameCallback(onFrame); } catch (e) { /* fallback remains */ }
        return;
      }
      settleStartUnmute("presented-frame");
    };
    try { el.requestVideoFrameCallback(onFrame); } catch (e) { /* fallback remains */ }
  }

  function tryPromote(idx, startAt) {
    if ((!standby.ready && !gateForcePromote) || standby.idx !== idx || !preloadVideo) return false;
    /* A swap under the iOS native fullscreen player would yank the
       viewer out of it — cold-load instead, exactly as today. */
    if (video.webkitDisplayingFullscreen || video.webkitPresentationMode === "fullscreen") return false;
    if (!primedSrcMatches(preloadVideo, idx)) return false;
    var incoming = preloadVideo, outgoing = video;
    /* Stall hardening (16 Dec 2026): a promotion that cannot show a
       frame yet is declined, frame or no buffer claims — the caller
       takes the standby-wait / cold path under the hold card
       instead of swapping a black element onto the stage. */
    try { if (incoming.readyState < 2) return false; } catch (e) { /* shim */ }
    try { outgoing.pause(); } catch (e) { /* best-effort */ }
    video = incoming; preloadVideo = outgoing;
    swapPending = true; swapKind = "fwd"; swapOutgoing = outgoing;
    try {
      incoming.classList.add("promoting");
      incoming.hidden = false;
      /* B116: the incoming element stays MUTED through the seek and
         play() below; settleSwap un-mutes it on presented-frame
         evidence (armStartUnmute). Un-muting in this same tick is
         what let a primed element sound from wherever its playhead
         had wandered to. */
      try { incoming.muted = true; } catch (e) { /* shim */ }
      applySpeed();
      var g = guardFor(incoming);
      if (g) { g.max = startAt; g.lastCT = startAt; }
      incoming.currentTime = startAt;
      filmHasPlayed = true;
      armStartUnmute(incoming, startAt);
      var p = incoming.play(); if (p && p.catch) p.catch(function () {});
    } catch (e) { /* any failure leaves the outgoing frame up; play nudges continue */ }
    return true;
  }

  /* B66: the backward promotion — the prev holder already carries the
     target section (it played it, or was primed with it), so returning
     is a role swap with NO src change and NO load(): the retained
     buffer starts it instantly. Same fullscreen guard as forward. */
  function tryPromotePrev(idx, startAt) {
    if (!prevVideo || prevHeld.idx !== idx || !prevHeld.ready) return false;
    if (video.webkitDisplayingFullscreen || video.webkitPresentationMode === "fullscreen") return false;
    if (!primedSrcMatches(prevVideo, idx)) return false;
    var incoming = prevVideo, outgoing = video;
    try { if (incoming.readyState < 2) return false; } catch (e) { /* shim */ }
    try { outgoing.pause(); } catch (e) { /* best-effort */ }
    video = incoming; prevVideo = outgoing;
    swapPending = true; swapKind = "back"; swapOutgoing = outgoing;
    try {
      incoming.classList.add("promoting");
      incoming.hidden = false;
      /* B116: the incoming element stays MUTED through the seek and
         play() below; settleSwap un-mutes it on presented-frame
         evidence (armStartUnmute). Un-muting in this same tick is
         what let a primed element sound from wherever its playhead
         had wandered to. */
      try { incoming.muted = true; } catch (e) { /* shim */ }
      applySpeed();
      var g = guardFor(incoming);
      if (g) { g.max = startAt; g.lastCT = startAt; }
      incoming.currentTime = startAt;
      filmHasPlayed = true;
      armStartUnmute(incoming, startAt);
      var p = incoming.play(); if (p && p.catch) p.catch(function () {});
    } catch (e) { /* any failure leaves the outgoing frame up; play nudges continue */ }
    return true;
  }

  function settleSwap() {
    if (!swapPending) return;
    /* B115: name every promotion settle in the event log — with the
       gate_release / gate_release_refused events above, the
       on-device log (?debug=1) now names the exact release path. */
    try { logEvent("promotion_settled", { kind: swapKind }); } catch (e) { /* shim */ }
    swapPending = false;
    var outgoing = swapOutgoing; swapOutgoing = null;
    var kind = swapKind; swapKind = null;
    if (video.classList) video.classList.remove("promoting");
    /* B116: the swap settled on a presented frame at the start
       position — the start is real now, so the active element may
       sound (finishStartUnmute re-seeks first if its playhead
       drifted from the swap's start position). */
    settleStartUnmute("presented-frame");
    /* Stall hardening (16 Dec 2026): a settled promotion HAS proven
       playable — record it, so the playback watchdog's one reload
       recovery is armed for the promoted element (its loadeddata
       fired while it was still the standby and never set this). */
    try { if (video.readyState >= 2) wdCanplaySeen = true; } catch (e) { /* shim */ }
    if (outgoing && outgoing !== video) {
      try { outgoing.pause(); } catch (e) { /* best-effort */ }
      outgoing.hidden = true;
    }
    /* B66 rotation — only when the pool is exactly where the promotion
       left it (an interleaved load re-points the roles; then the
       legacy settle below runs instead and the pool re-forms at the
       next clean boundary). */
    var rotated = false;
    if (kind === "back" && outgoing && outgoing === prevVideo && preloadVideo) {
      /* The outgoing element holds the section AFTER the current one:
         it becomes the next standby (buffer rides along — a later
         advance re-promotes it with no load). The element that was
         priming two-ahead falls out of the window and recycles into
         the prev slot, primed with the section before the current. */
      var recycled = preloadVideo;
      preloadVideo = outgoing;
      standby.idx = S.sectionIndex + 1; standby.ready = false;
      primeStandby(S.sectionIndex + 1);
      prevVideo = recycled;
      prevHeld.idx = -1; prevHeld.ready = false;
      primePrev(S.sectionIndex - 1);
      rotated = true;
    } else if (kind !== "back" && outgoing && outgoing === preloadVideo && prevVideo) {
      /* Forward: the outgoing element holds the section just left —
         it becomes the prev holder, buffer intact. The old prev
         holder falls out of the window and recycles as next standby. */
      var oldPrev = prevVideo;
      prevVideo = outgoing;
      prevHeld.idx = S.sectionIndex - 1; prevHeld.ready = true;
      preloadVideo = oldPrev;
      primeStandby(S.sectionIndex + 1);
      rotated = true;
    }
    if (!rotated) primeStandby(S.sectionIndex + 1);
    /* B66: the header/progress flip lands WITH the new picture. */
    applySectionLabel();
  }

  /* B115 seam fix (20 Dec 2026): a promotion settles on a PRESENTED
     frame, not on the 'playing' event. iOS fires 'playing' for
     audio-only playback — the promoted element can be sounding with
     no picture presented — and the old settle hid the outgoing frame
     on that signal alone, leaving the ~0.5s black beat the
     picture-lost ladder then had to fight (the ghosting/doubled
     captions in Rob's I-00 recordings). The outgoing frame now stays
     visible until the incoming element presents a frame at/after
     the swap's start position (requestVideoFrameCallback where the
     engine offers it, the decoded-frame counter otherwise). If no
     frame evidence arrives within ~600ms, the settle falls back to
     the legacy immediate path, so the existing hold-card / watchdog
     machinery owns the failure instead of a frozen swap. */
  var settleWatch = null;
  function armSettleWatch() {
    if (!swapPending || settleWatch) return;
    var el = video;
    var startAt = 0;
    try { startAt = el.currentTime || 0; } catch (e) { /* shim */ }
    try { var gg = guardFor(el); if (gg && typeof gg.lastCT === "number" && gg.lastCT >= 0) startAt = gg.lastCT; } catch (e) { /* shim */ }
    var base = -1;
    try {
      if (typeof el.webkitDecodedFrameCount === "number") base = el.webkitDecodedFrameCount;
      else if (el.getVideoPlaybackQuality) base = el.getVideoPlaybackQuality().totalVideoFrames;
    } catch (e) { base = -1; }
    var w = settleWatch = { since: Date.now(), startAt: startAt, baseCount: base, rearmed: false };
    if (typeof el.requestVideoFrameCallback === "function") {
      var onFrame = function (now, meta) {
        if (settleWatch !== w) return;
        var mt = meta && typeof meta.mediaTime === "number" ? meta.mediaTime : null;
        if (mt !== null && mt < w.startAt - 0.3 && !w.rearmed) {
          /* A frame from before the start position — the tail of
             the primed loop. Wait for one more. */
          w.rearmed = true;
          try { el.requestVideoFrameCallback(onFrame); } catch (e) { /* counter/fallback paths remain */ }
          return;
        }
        finishSettleWatch("presented-frame");
      };
      try { el.requestVideoFrameCallback(onFrame); } catch (e) { /* counter/fallback paths remain */ }
    }
    var iv = setInterval(function () {
      if (settleWatch !== w) { clearInterval(iv); return; }
      if (!swapPending) { settleWatch = null; clearInterval(iv); return; }
      var n = -1;
      try {
        if (typeof el.webkitDecodedFrameCount === "number") n = el.webkitDecodedFrameCount;
        else if (el.getVideoPlaybackQuality) n = el.getVideoPlaybackQuality().totalVideoFrames;
      } catch (e) { n = -1; }
      if (n >= 0 && w.baseCount >= 0 && n > w.baseCount) { clearInterval(iv); finishSettleWatch("decoded-frame"); return; }
      if (Date.now() - w.since >= 600) { clearInterval(iv); finishSettleWatch("fallback-600ms"); }
    }, 50);
    if (iv && typeof iv.unref === "function") iv.unref();
  }
  function finishSettleWatch(how) {
    if (!settleWatch) return;
    settleWatch = null;
    if (!swapPending) return;
    try { logEvent("swap_settled", { how: how }); } catch (e) { /* shim */ }
    settleSwap();
  }

  /* ---------------- B95 (staging, 15 Dec 2026): start gate + settle freeze ----------------
   * Rob's ruling after his venue-5G re-watch of the s07 portrait
   * staging: the recap beats arrived half-painted (doubled cards,
   * ghost text, figures mid-render) because the section started —
   * and his seeks landed — with almost no buffer under them. His
   * words: "I would rather have a couple of seconds of buffering
   * and have the video look good than have it look like that", and
   * his design: viewers watch in sequence, so give the next section
   * its buffer time WHILE the current one plays.
   * The pool (B38/B51/B66) already primes the next section during
   * the current one; what was missing is the floor under a start:
   *   (a) STANDBY-WAIT — at a boundary where the standby is already
   *       pointed at the incoming section but has not reached the
   *       25s readiness bar, the old code cold-loaded the active
   *       element and threw the standby's partial buffer away. Now
   *       the outgoing frame holds, the standby keeps priming, and
   *       it promotes the moment its head clears the gate floor.
   *   (b) START GATE — every non-promoted start (boundary standby-
   *       wait, cold entry, resume, menu jump, the ?section door)
   *       holds playback until the playing element carries
   *       GATE_HEAD_SECONDS of contiguous buffer ahead of the start
   *       position. The cold path primes the B38 way — muted play,
   *       playhead held in a short loop at the anchor — because a
   *       paused element downloads almost nothing on iOS. While the
   *       gate holds: the spinner (the player's existing loading
   *       treatment) is up from the first moment, the timed overlay
   *       layers are frozen, triggers/marks stand down (the
   *       timeupdate guard in bindVideo), and the stall watchdog
   *       stands down so it cannot "recover" the prime loop into a
   *       reload that would destroy the buffer being built.
   *   (c) SETTLE FREEZE — the same layer freeze on every seek and
   *       stall of the active element, released once on the settled
   *       frame. See the 'seeking' binding in bindVideo.
   * Thresholds: the gate floor is 12s of head. At the capped
   * delivery rates (portrait v5 peaks 8 Mbps, averages ~2.7 Mbps)
   * 12s in hand absorbs roughly 10-25s of stall-free playback on a
   * congested link while the stream refills ahead of the playhead —
   * it covers Section 7's whole opening run to the first recap card
   * (7.7s) with margin, and on a healthy link the standby's 25s
   * head (or a few seconds of priming during the previous section /
   * start screen) clears it with no visible wait at all. Failsafes
   * keep a starving link from locking the presentation: 30s of
   * waiting releases with >= 3s of head, 60s with >= 1s; below that
   * the honest spinner stays up rather than a degraded picture. */
  var GATE_HEAD_SECONDS = 6;   /* E1 fix (16 Dec 2026): was 12 — on Rob's link the gate's 12s head took ~13s to pull at the 6->7 boundary; 6s of head plus the failsafes is the honest floor, and the end-of-section prime release (standbyYieldCheck) makes the gate the rare path, not the every-time path. */
  var GATE_MIN_RELEASE_SECONDS = 2;
  var GATE_SOFT_WAIT_MS = 30000;
  var GATE_HARD_WAIT_MS = 60000;
  var GATE_ABSOLUTE_WAIT_MS = 90000;
  var GATE_LOOP_SECONDS = 0.35;
  var gateHold = null;   // { idx, startAt, anchor, mode, since, bufferReady, suspended, readyLogged }
  var gateTimer = null;
  var gateForcePromote = false;
  /* B114 (19 Dec 2026): true once the film has really played on this
     page load (set at playVideo's play and at each promotion's play).
     Until then a section start takes the first-start branch in
     loadSection: the head primes on the standby, never on video-main. */
  var filmHasPlayed = false;
  var settleFreeze = false;
  var FREEZE_LAYER_IDS = ["chip-layer", "acro-layer", "demo-layer", "stack-layer", "tieback-caption"];

  function bufferedAhead(el, pos) {
    try {
      if (!el || !el.buffered || !el.buffered.length) return 0;
      for (var i = 0; i < el.buffered.length; i++) {
        var st = el.buffered.start(i), en = el.buffered.end(i);
        if (pos >= st - 0.1 && pos <= en) return Math.max(0, en - pos);
        if (pos < st && st - pos <= 0.25) return Math.max(0, en - pos);
      }
    } catch (e) { /* shim elements report nothing */ }
    return 0;
  }

  function freezeLayers() {
    if (settleFreeze) return;
    settleFreeze = true;
    for (var i = 0; i < FREEZE_LAYER_IDS.length; i++) {
      var n = $(FREEZE_LAYER_IDS[i]);
      if (n) n.style.visibility = "hidden";
    }
  }
  function unfreezeLayers() {
    if (!settleFreeze) return;
    settleFreeze = false;
    for (var i = 0; i < FREEZE_LAYER_IDS.length; i++) {
      var n = $(FREEZE_LAYER_IDS[i]);
      if (n) n.style.visibility = "";
    }
    /* Land every layer on the settled playhead in one pass — the
       same sync set the old 'seeking' handler used to fire early. */
    syncChips(); syncAcro(); syncDemo(); syncCloseCover(); syncCloseSwap();
  }

  function gateShowWait() { var sp = $("spinner"); if (sp) sp.hidden = false; }

  function armGate(mode, idx, startAt) {
    gateHold = { idx: idx, startAt: startAt, anchor: startAt, mode: mode,
                 since: Date.now(), bufferReady: false, suspended: false, readyLogged: false };
    freezeLayers();
    if (playIntent) gateShowWait();
    if (gateTimer) clearInterval(gateTimer);
    gateTimer = setInterval(gateTick, 250);
    if (gateTimer && typeof gateTimer.unref === "function") gateTimer.unref();
    logEvent("start_gate_armed", { section: S.manifest.sections[idx].id, mode: mode });
    gateTick();
  }
  function clearGate() {
    gateHold = null;
    if (gateTimer) { clearInterval(gateTimer); gateTimer = null; }
  }
  /* playVideo() lands here while the gate holds and the head is not
     there yet: keep the wait honest (spinner up, layers frozen) and
     make sure the watcher is driving the prime. */
  function gateEngage() {
    if (!gateHold) return;
    gateHold.suspended = false;
    freezeLayers();
    gateShowWait();
    gateTick();
  }
  function gateTick() {
    var g = gateHold;
    if (!g) { if (gateTimer) { clearInterval(gateTimer); gateTimer = null; } return; }
    if (g.idx !== S.sectionIndex || S.finished) { clearGate(); unfreezeLayers(); hideSpinner(); return; }
    var el = g.mode === "standby" ? preloadVideo : video;
    if (!el) return;
    var ov = $("overlay");
    var cardUp = !!(ov && !ov.hidden);
    if (!cardUp && !g.bufferReady) {
      if (g.mode === "standby") {
        /* Wedge fix: the standby prime keeps running while the
           gate is suspended (a pause during the prime). The standby
           element is hidden and muted, so priming it never fights
           the viewer's pause — it only lets the buffer reach the
           floor the failsafes and the release wait on. Cold mode
           below keeps the suspended behavior: its prime plays the
           VISIBLE element, which a deliberate pause must stop. */
        playStandby();
        /* B116: hold the gated standby's playhead in the same
           anchor loop the cold prime uses below. The free-running
           prime let the standby wander seconds into the section
           while its buffer built; the release's seek back to the
           start then had seconds to undo, and on iOS it could be
           dropped outright — the film effectively started
           mid-sentence. Looping at the anchor keeps the element
           within GATE_LOOP_SECONDS of the start while the buffer
           still builds ahead of the playhead. (Ordinary next-section
           priming during playback is untouched.) */
        if (preloadVideo) {
          var gct = 0;
          try { gct = preloadVideo.currentTime || 0; } catch (e) { gct = 0; }
          if (gct > g.anchor + GATE_LOOP_SECONDS) { try { preloadVideo.currentTime = g.anchor; } catch (e) { /* best-effort */ } }
        }
      } else if (!g.suspended) {
        /* Cold prime: muted play is the only download signal iOS
           honors (the B38 lesson); the playhead loops in a short
           window at the anchor while the buffer builds ahead of it.
           An external landing (a resume position, a jump's land())
           re-anchors the gate instead of fighting the seek. */
        try { el.muted = true; } catch (e) { /* shim */ }
        if (el.paused) { var p = el.play(); if (p && p.catch) p.catch(function () {}); }
        var ct = el.currentTime || 0;
        /* An external landing re-anchors the gate AND its
           release target, so the release starts where the viewer
           actually landed, not where the gate first armed. */
        if (ct < g.anchor - 0.5 || ct > g.anchor + 2) { g.anchor = ct; g.startAt = ct; }
        else if (ct > g.anchor + GATE_LOOP_SECONDS) { try { el.currentTime = g.anchor; } catch (e) { /* best-effort */ } }
      }
    }
    var head = bufferedAhead(el, g.anchor);
    var dur = 0;
    try { dur = el.duration || 0; } catch (e) { /* shim */ }
    if (!g.bufferReady) {
      if (head >= GATE_HEAD_SECONDS || (dur && g.anchor + head >= dur - 0.5)) {
        g.bufferReady = true;
      } else {
        /* Wedge fix (15 Dec 2026): the failsafes run on wall-clock
           from gate start, unconditionally. This block used to
           require playIntent && !suspended, so a viewer who rewound
           and paused during the prime (Rob, at the S6->S7 boundary)
           starved it forever: bufferReady could never set, the gate
           never released, and the transport never recovered. The
           90s absolute tier releases on time alone. Setting
           bufferReady only ARMS the release — the release itself
           still waits for play intent (the check at the foot of
           this tick and playVideo's gate path), so a deliberate
           pause is respected, never overridden; it just cannot
           hold the gate hostage. */
        var waited = Date.now() - g.since;
        if ((waited >= GATE_HARD_WAIT_MS && head >= 1) ||
            (waited >= GATE_SOFT_WAIT_MS && head >= GATE_MIN_RELEASE_SECONDS) ||
            waited >= GATE_ABSOLUTE_WAIT_MS) {
          g.bufferReady = true;
          logEvent("start_gate_failsafe_release", { section: currentSection().id, head: Math.round(head * 10) / 10, waitedMs: waited });
        }
      }
      if (g.bufferReady) {
        logEvent("start_gate_ready", { section: currentSection().id, mode: g.mode, head: Math.round(head * 10) / 10, waitedMs: Date.now() - g.since });
        if (g.mode === "cold") {
          /* Park the primed element exactly on the anchor until the
             real start — the buffer stays, the picture holds. */
          try { el.pause(); } catch (e) { /* best-effort */ }
          try { el.currentTime = g.anchor; } catch (e) { /* best-effort */ }
        }
      }
    }
    if (g.bufferReady && playIntent && !g.suspended && !cardUp) gateRelease();
  }
  function gateRelease() {
    var g = gateHold;
    if (!g) return;
    /* B115 seam fix (20 Dec 2026): the release itself holds the line
       the seam findings named. While a card is open or an interaction
       is pending (its lead-in still sounding), the gate may not
       release or promote — the same two checks completeSection
       already makes. gateRelease previously trusted caller-side
       flags only, and on Rob's iPhone a release fired under the
       I-00 card: the film started from t=0 underneath it, the
       validation clip was never cut, and the card's own proceed
       found the film already running mid-passage. A refused release
       leaves the gate armed (gateHold and its timer are NOT
       cleared); the card's proceed starts the film the moment the
       card closes. The refusal is logged once per arm so the
       on-device event log (?debug=1) names this path. */
    var ovR = $("overlay");
    if ((ovR && !ovR.hidden) || S.pendingInteraction) {
      if (!g.refusedLogged) {
        g.refusedLogged = true;
        try { logEvent("start_gate_release_refused_card", { section: S.manifest.sections[g.idx] ? S.manifest.sections[g.idx].id : "", pending: S.pendingInteraction ? (S.pendingInteraction.id || "") : "" }); } catch (e) { /* shim */ }
      }
      return;
    }
    clearGate();
    hideSpinner();
    unfreezeLayers();
    try { logEvent("start_gate_release", { section: S.manifest.sections[g.idx] ? S.manifest.sections[g.idx].id : "", mode: g.mode }); } catch (e) { /* shim */ }
    /* B115: the gate path obeys audio focus, like every other
       playVideo entry — the film never starts over a player-owned
       voice. (playVideo's own stop sits behind its gate branch,
       which returns through here first; a stray release can now
       never overlap a sounding validation clip.) Swap beats are
       playVideo's designed exception and cannot exist while a
       gate holds, but the same check is mirrored for safety. */
    var gateSwapUnderlay = (typeof closeSwap !== "undefined" && closeSwap.active) ||
      (typeof senderSwap !== "undefined" && senderSwap.active);
    if (!gateSwapUnderlay) stopAuxAudio();
    if (g.mode === "standby") {
      /* Stall hardening (16 Dec 2026): never force-promote a standby
         element that holds no displayable frame at the start
         position. On Rob's iPhone the starved prime reported
         buffered ranges yet had no frame; the forced promotion put
         a black element on stage in a "playing" state and nothing
         recovered it for 60+ seconds. No frame: take the cold load
         under the hold card instead. */
      var framed = false;
      try { framed = !!(preloadVideo && preloadVideo.readyState >= 2 && bufferedAhead(preloadVideo, g.startAt) > 0.25); } catch (e) { framed = false; }
      var ok = false;
      if (framed) {
        gateForcePromote = true;
        try { ok = tryPromote(g.idx, g.startAt); } catch (e) { /* fall through to the cold load */ }
        gateForcePromote = false;
      }
      if (!ok) {
        /* Promotion declined (the iOS native player is up, or the
           primed file no longer matches the variant choice): take
           the cold load — the gate has already done the waiting the
           ruling asks for, so the start proceeds on it. */
        if (activeSeek()) { activeSeek().max = 0; activeSeek().lastCT = -1; }
        showHoldCard();
        video.src = mediaUrl(currentSection());
        video.load();
        /* B116 (20 Dec 2026): no un-mute in this tick — every gate
           release now un-mutes on presented-frame evidence via
           armGateStartUnmute (armed just before playVideo below),
           the same rule the promotions follow. A real start still
           never leaves the film muted: the 1200ms fallback inside
           armStartUnmute guarantees the un-mute lands. */
        if (g.startAt > 0) {
          if (activeSeek()) { activeSeek().max = g.startAt; activeSeek().lastCT = g.startAt; }
          try { video.currentTime = g.startAt; } catch (e) { /* shim */ }
        }
      }
    } else {
      /* B116: no un-mute in this tick either — armGateStartUnmute
         below owns it for every release path. */
      /* Stall hardening (16 Dec 2026): re-assert the gate's start
         position at release — a seek issued to an element whose
         metadata had not landed is dropped by some engines, and
         the release must start where the gate promised. */
      try { if (Math.abs((video.currentTime || 0) - g.startAt) > 0.5 && video.readyState >= 1) video.currentTime = g.startAt; } catch (e) { /* shim */ }
    }
    /* B116: whatever path the release took — promotion, fallback
       load, cold start — the un-mute waits for the first presented
       frame at the start position. (A promotion already armed its
       own wait in tryPromote; this re-arms the same record against
       the now-active element, and settleSwap may consume it first —
       whichever evidence arrives first wins, the other no-ops.) */
    armGateStartUnmute(g.startAt);
    playVideo();
  }

  /* Spinner: shown only when a stall outlasts ~700ms — a primed cut
     never flashes it, a real stall still gets its signal. */
  var spinnerTimer = null;
  function armSpinner() {
    if (spinnerTimer) return;
    spinnerTimer = setTimeout(function () {
      spinnerTimer = null;
      var sp = $("spinner"); if (sp) sp.hidden = false;
    }, 700);
    if (spinnerTimer && typeof spinnerTimer.unref === "function") spinnerTimer.unref();
  }
  function hideSpinner() {
    if (spinnerTimer) { clearTimeout(spinnerTimer); spinnerTimer = null; }
    var sp = $("spinner"); if (sp) sp.hidden = true;
  }

  /* ---------------- hold card + stall watchdog (16 Dec 2026) ----------------
   * Rob's iPhone recordings, same staging watch, twice: (1) at the
   * S6->S7 boundary the start gate held on the signpost card; his
   * rewind re-entered Section 6 through a cold src swap that threw
   * the outgoing frame away, and the picture never came back.
   * (2) Inside Section 6 the next-section prime starved the playing
   * film (frozen frame, spinner, ~6s); at the boundary the gate's
   * wall-clock failsafe then force-promoted a standby element that
   * held buffered ranges but NO displayable frame — black stage,
   * DOM chips painting over it, transport claiming "playing", and
   * 60+ seconds of black-plus-spinner with no recovery: the
   * playback watchdog stands down during any gate, and its one
   * reload is gated on wdCanplaySeen, which a promoted standby
   * never sets (its loadeddata fired while it was the standby).
   * The fixes, structurally:
   *   - HOLD CARD: any path that swaps the active element's src
   *     first snapshots the outgoing frame onto a stage-sized
   *     canvas (or shows the section title when no frame exists);
   *     the card hides when the new element's first frame lands.
   *     A viewer is never left looking at a frameless element.
   *   - FRAME GUARDS: promotions (direct, prev, gate-forced) are
   *     declined unless the incoming element can show a frame.
   *   - STALL WATCHDOG: an independent 1s interval that does NOT
   *     stand down for the gate. With play intent and no card up:
   *     a frozen playhead or a frameless element (readyState < 2)
   *     climbs a ladder — ~4s nudge play() (plus load() when the
   *     element has no source), ~8s reload the section media at
   *     the intended position, ~14s re-set the src and reload,
   *     ~20s TERMINAL: spinner off, pause on the current frame if
   *     one exists, else the hold card's title — a stable visible
   *     state with working controls; tapping play re-enters
   *     playVideo() cleanly. While a start gate holds, the same
   *     interval watches the PRIMING element's buffer: 10s with
   *     no buffer progress re-primes it once; 10 more seconds end
   *     the gate onto the hold card in the same terminal state.
   *     HARD CEILING: 20 seconds from stall detection to a visible
   *     frame or a stable visible state — no spinner on black,
   *     ever, indefinitely. */
  var holdCardEl = null, holdCanvas = null, holdTitleEl = null;
  function holdCardBuild() {
    if (holdCardEl) return holdCardEl;
    try {
      var stage = document.querySelector ? document.querySelector(".stage") : null;
      if (!stage || !document.createElement) return null;
      var d = document.createElement("div");
      d.id = "hold-card";
      d.style.cssText = "position:absolute;inset:0;z-index:2;background:#0D1F39;display:none;";
      var cv = document.createElement("canvas");
      cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:none;";
      var t = document.createElement("div");
      t.style.cssText = "position:absolute;inset:0;display:none;align-items:flex-start;justify-content:center;text-align:center;padding:72px 24px 24px;color:#F5F6F8;font-family:Montserrat,system-ui,sans-serif;font-weight:800;font-size:22px;letter-spacing:.04em;";
      d.appendChild(cv); d.appendChild(t);
      var sp = $("spinner");
      if (sp && sp.parentNode === stage) stage.insertBefore(d, sp); else stage.appendChild(d);
      holdCardEl = d; holdCanvas = cv; holdTitleEl = t;
    } catch (e) { /* hold card is best-effort */ }
    return holdCardEl;
  }
  function showHoldCard() {
    var hc = holdCardBuild();
    if (!hc) return;
    var snapped = false;
    try {
      if (video && video.readyState >= 2 && video.videoWidth) {
        holdCanvas.width = video.videoWidth; holdCanvas.height = video.videoHeight;
        holdCanvas.getContext("2d").drawImage(video, 0, 0);
        snapped = true;
      }
    } catch (e) { snapped = false; }
    holdCanvas.style.display = snapped ? "block" : "none";
    holdTitleEl.style.display = snapped ? "none" : "flex";
    if (!snapped) {
      var sec = null;
      try { sec = currentSection(); } catch (e) { sec = null; }
      holdTitleEl.textContent = sec ? (langES() ? ("Sección " + sec.n + " de 7" + (secTitle(sec) ? " — " + secTitle(sec) : "")) : ("Section " + sec.n + " of 7" + (sec.title ? " — " + sec.title : ""))) : "";
    }
    hc.style.display = "block";
  }
  function hideHoldCard() { if (holdCardEl) holdCardEl.style.display = "none"; }

  var SW_CEILING_TICKS = 20;
  var swLastCT = -1, swStallTicks = 0, swStep = 0;
  var swGateHead = -1, swGateStaleTicks = 0, swGateReloaded = false;
  function swReset() { swLastCT = -1; swStallTicks = 0; swStep = 0; swGateHead = -1; swGateStaleTicks = 0; swGateReloaded = false; }

  /* Picture-presence tracking (D4 fix, 16 Dec 2026). The stall
     watchdog detects a frozen playhead or a starved buffer; it
     cannot see the failure Rob's phone hit in Section 7 — the
     playhead advancing, audio playing, chips painting, readyState
     high, and NO frame being presented (the video layer stopped
     compositing; the film underneath was intact). pfStamp (wall
     clock) records the last presented-frame evidence on the
     active element from any source; pfCT records the media time
     of the last frame presented via requestVideoFrameCallback
     (-1 where the engine offers none). */
  var pfStamp = 0, pfCT = -1, pfCount = -1, pfTicks = 0, pfStep = 0;
  function pfNote(ct) { pfStamp = Date.now(); if (typeof ct === "number" && ct >= 0) pfCT = ct; }
  function pfSampleCounters(el) {
    try {
      if (!el) return;
      var n = -1;
      if (typeof el.webkitDecodedFrameCount === "number") n = el.webkitDecodedFrameCount;
      else if (el.getVideoPlaybackQuality) n = el.getVideoPlaybackQuality().totalVideoFrames;
      if (n >= 0) { if (pfCount >= 0 && n !== pfCount) pfStamp = Date.now(); pfCount = n; }
    } catch (e) { /* counters are best-effort */ }
  }
  function swReloadAt(pos) {
    try {
      var restored = false;
      video.addEventListener("loadedmetadata", function () {
        if (restored) return; restored = true;
        try { video.currentTime = pos; } catch (e) { /* position restore is best-effort */ }
      });
      video.load();
    } catch (e) { /* reload is best-effort */ }
  }
  function swTerminal() {
    hideSpinner();
    /* D4: readyState >= 2 only claims a frame is DECODED. When
       frame tracking has data and no frame has been presented
       recently, there is no frame to pause on — show the hold
       card instead of leaving a dead picture up. With no
       tracking data (test shims), the legacy rule stands. */
    var hasFrame = video && video.readyState >= 2;
    if (hasFrame && pfStamp > 0 && Date.now() - pfStamp > 2500) hasFrame = false;
    if (hasFrame) { hideHoldCard(); try { video.pause(); } catch (e) { /* best-effort */ } }
    else showHoldCard();
    playIntent = false;
    setPlayUI(false);
    try { logEvent("stall_watchdog_terminal", { section: currentSection() ? currentSection().id : "" }); } catch (e) { /* shim */ }
    try { firePlaybackProblem("stall_terminal"); } catch (e) { /* shim */ }
    swReset();
  }
  function stallWatchTick() {
    if (!video || !S.manifest || S.finished) return;
    var scr = $("screen-player");
    if (!scr || scr.hidden) return;
    var ov = $("overlay");
    if ((ov && !ov.hidden) || S.pendingInteraction) { swReset(); return; }
    if (gateHold) {
      /* Gate watch: is the priming element's buffer growing? A
         deliberate pause (no play intent) is respected, exactly as
         the gate's own release respects it. REWIND FIX (17 Dec
         2026): the stale windows double (10 -> 20 ticks each). On a
         merely slow link the priming head can grow slower than the
         0.25s-per-10s progress bar for long stretches; the old
         windows re-primed (a load() that discards the head the gate
         is waiting on) at ~10s and terminated the gate at ~20s —
         converting a slow crossing into a much longer one. Rob's
         ruling is buffer-over-drag: a longer honest wait beats a
         recovery that restarts the download. The gate's own
         wall-clock failsafes (30/60/90s) still bound the wait. */
      if (!playIntent) { swGateStaleTicks = 0; swGateHead = -1; return; }
      var el = gateHold.mode === "standby" ? preloadVideo : video;
      if (!el) return;
      var head = 0;
      try { head = bufferedAhead(el, gateHold.anchor); } catch (e) { head = 0; }
      if (swGateHead < 0 || head > swGateHead + 0.25) { swGateHead = head; swGateStaleTicks = 0; return; }
      swGateStaleTicks++;
      if (swGateStaleTicks >= 20 && !swGateReloaded) {
        swGateReloaded = true; swGateStaleTicks = 0;
        try { logEvent("stall_watchdog_gate_reprime", { section: currentSection().id, mode: gateHold.mode }); } catch (e) { /* shim */ }
        try {
          if (gateHold.mode === "standby") { preloadVideo.src = mediaUrl(currentSection()); preloadVideo.load(); playStandby(); }
          else { video.load(); var gp = video.play(); if (gp && gp.catch) gp.catch(function () {}); }
        } catch (e) { /* best-effort */ }
      } else if (swGateStaleTicks >= 20 && swGateReloaded) {
        var gi = gateHold.idx;
        clearGate(); unfreezeLayers();
        showHoldCard(); hideSpinner();
        playIntent = false; setPlayUI(false);
        try { logEvent("stall_watchdog_gate_terminal", { section: S.manifest.sections[gi] ? S.manifest.sections[gi].id : "" }); } catch (e) { /* shim */ }
        try { firePlaybackProblem("start_gate_timeout"); } catch (e) { /* shim */ }
        swReset();
      }
      return;
    }
    if (!playIntent) { swReset(); return; }
    if (video.ended || video.paused || video.seeking) { swStallTicks = 0; swLastCT = -1; return; }
    var ct = 0, rs = 0;
    try { ct = video.currentTime || 0; rs = video.readyState; } catch (e) { return; }
    var frameless = rs < 2;
    var frozen = !frameless && swLastCT >= 0 && Math.abs(ct - swLastCT) < 0.05;
    /* D4: picture lost — the clock advances and the buffer is
       healthy, but no frame has been presented for over 2.5 s
       and the presented frame (when tracked) lags the playhead.
       The frozen/frameless checks cannot see this state; it is
       exactly how Rob's Section 7 recording failed (audio,
       playhead and chips alive over a dead picture from ~37 s
       to the end of the recording). The ladder mirrors the
       stall ladder's shape: re-assert the stage (including
       force-settling a swap whose 'playing' never arrived),
       then reload at the position, then reset the source,
       then the terminal state. A hidden (backgrounded) page is
       exempt — the OS owns its frames, and the tracker
       re-baselines when the viewer returns. */
    pfSampleCounters(video);
    var picLost = !document.hidden && pfStamp > 0 && ct > 0.25 &&
      (Date.now() - pfStamp > 2500) &&
      !(swLastCT >= 0 && Math.abs(ct - swLastCT) < 0.05) &&
      !(pfCT >= 0 && pfCT >= ct - 0.05);
    if (picLost) {
      swLastCT = ct;
      pfTicks++;
      var psecId = "";
      try { psecId = currentSection().id; } catch (e) { psecId = ""; }
      if (pfTicks >= 3 && pfStep < 1) {
        pfStep = 1;
        try { logEvent("picture_lost_nudge", { section: psecId, at: Math.round(ct * 10) / 10, rs: rs }); } catch (e) { /* shim */ }
        try { if (swapPending) settleSwap(); } catch (e) { /* best-effort */ }
        try { video.hidden = false; } catch (e) { /* best-effort */ }
        try { if (preloadVideo && preloadVideo !== video) preloadVideo.hidden = true; } catch (e) { /* best-effort */ }
        try { if (prevVideo && prevVideo !== video) prevVideo.hidden = true; } catch (e) { /* best-effort */ }
        try { var vp = video.play(); if (vp && vp.catch) vp.catch(function () {}); } catch (e) { /* best-effort */ }
      } else if (pfTicks >= 6 && pfStep < 2) {
        pfStep = 2;
        showHoldCard();
        try { logEvent("picture_lost_reload", { section: psecId, at: Math.round(ct * 10) / 10, rs: rs }); } catch (e) { /* shim */ }
        swReloadAt(ct);
      } else if (pfTicks >= 12 && pfStep < 3) {
        pfStep = 3;
        showHoldCard();
        try { logEvent("picture_lost_srcreset", { section: psecId, at: Math.round(ct * 10) / 10, rs: rs }); } catch (e) { /* shim */ }
        try { video.src = mediaUrl(currentSection()); } catch (e) { /* best-effort */ }
        swReloadAt(ct);
      } else if (pfTicks >= SW_CEILING_TICKS) {
        swTerminal();
      }
      return;
    }
    pfTicks = 0; pfStep = 0;
    if (!frameless && !frozen) { swReset(); swLastCT = ct; return; }
    swLastCT = ct;
    swStallTicks++;
    var secId = "";
    try { secId = currentSection().id; } catch (e) { secId = ""; }
    if (swStallTicks >= 4 && swStep < 1) {
      swStep = 1;
      try { logEvent("stall_watchdog_nudge", { section: secId, at: Math.round(ct * 10) / 10, rs: rs }); } catch (e) { /* shim */ }
      try { if (video.networkState === 0 || video.networkState === 3) video.load(); var np = video.play(); if (np && np.catch) np.catch(function () {}); } catch (e) { /* best-effort */ }
    } else if (swStallTicks >= 8 && swStep < 2) {
      swStep = 2;
      showHoldCard();
      try { logEvent("stall_watchdog_reload", { section: secId, at: Math.round(ct * 10) / 10, rs: rs }); } catch (e) { /* shim */ }
      swReloadAt(ct);
    } else if (swStallTicks >= 14 && swStep < 3) {
      swStep = 3;
      showHoldCard();
      try { logEvent("stall_watchdog_srcreset", { section: secId, at: Math.round(ct * 10) / 10, rs: rs }); } catch (e) { /* shim */ }
      try { video.src = mediaUrl(currentSection()); } catch (e) { /* best-effort */ }
      swReloadAt(ct);
    } else if (swStallTicks >= SW_CEILING_TICKS) {
      swTerminal();
    }
  }


  /* One binding for BOTH stage elements: events from the standby feed
     only the standby machine; events from the active element drive the
     player, whichever physical element that currently is. */
  function bindVideo(el) {
    /* D4: presented-frame callbacks for the picture-presence
       tracker — registered once per element; the loop re-arms
       itself and stamps only while this element is the active
       one, so standby/previous elements never feed it. */
    if (!el._pfBound) {
      el._pfBound = 1;
      if (typeof el.requestVideoFrameCallback === "function") {
        var pfLoop = function (now, meta) {
          if (el === video) pfNote(meta && typeof meta.mediaTime === "number" ? meta.mediaTime : el.currentTime);
          try { el.requestVideoFrameCallback(pfLoop); } catch (e) { /* engine dropped the callback */ }
        };
        try { el.requestVideoFrameCallback(pfLoop); } catch (e) { /* best-effort */ }
      }
    }
    el.addEventListener("timeupdate", function () {
      if (el === preloadVideo) { checkStandby(); return; }
      if (el === prevVideo) { checkPrev(); return; }
      if (el !== video) return;
      /* B95: while the start gate holds this section, the priming
         element's ticks drive nothing — no label flip, no triggers,
         no chips, no watched-marks. The gate watcher owns the
         element until release. */
      if (gateHold && gateHold.idx === S.sectionIndex) return;
      if (settleFreeze && el.readyState >= 3 && !el.seeking) unfreezeLayers();
      /* B66: a frame is displayable at the playhead (readyState >= 2)
         — the header may flip now if it is still waiting on the cold
         path (loadeddata/playing are the other two arrival signals).
         A non-numeric readyState exists only in test shims; real
         engines always report a number. */
      if (labelPending && (typeof el.readyState !== "number" || el.readyState >= 2)) applySectionLabel();
      checkTriggers(); updateProgress();
      /* B95: while a seek/stall settle is frozen, the timed layers
         do not repaint — they land once, on the settled frame. */
      if (!settleFreeze) { syncChips(); syncAcro(); syncDemo(); syncCloseCover(); syncCloseSwap(); }
      if (activeSeek() && S.manifest) {
        var secNow = currentSection();
        if (secNow && (activeSeek().max || 0) > (S.sectionMarks[secNow.id] || 0)) S.sectionMarks[secNow.id] = activeSeek().max;
        var nowMs = Date.now();
        if (nowMs - lastProgressSave > 3000) { lastProgressSave = nowMs; saveProgress(); reportProgress(false); }
      }
    });
    el.addEventListener("seeking", function () {
      if (el !== video) return;
      /* Wedge fix: a seek landing on the active element while a
         standby gate holds the incoming section is aimed at the
         OUTGOING film — the only picture this element can show.
         Cancel the gate and re-enter the outgoing section at the
         seek target (mirroring jumpToSection's watermark restore);
         the cold gate loadSection arms adopts the landing through
         its re-anchor, so the viewer ends where they scrubbed. */
      if (gateHold && gateHold.mode === "standby" && gateHold.idx === S.sectionIndex) {
        var seekT = 0;
        try { seekT = el.currentTime || 0; } catch (e) { /* shim */ }
        var outIdx = gateHold.idx - 1;
        clearGate(); unfreezeLayers(); hideSpinner(); showHoldCard();
        if (outIdx >= 0) {
          loadSection(outIdx);
          var secOut = S.manifest.sections[outIdx];
          var markOut = Math.max(S.sectionMarks[secOut.id] || 0, sectionStartOffset(secOut));
          var landT = Math.min(seekT, markOut);
          if (activeSeek()) { activeSeek().max = markOut; activeSeek().lastCT = landT; }
          try { el.currentTime = landT; } catch (e) { /* shim */ }
          /* Stall hardening (16 Dec 2026): the seek above is issued
             to an element whose metadata may not have landed (the
             re-entry just reloaded it) — engines that drop an early
             seek get it re-applied once metadata arrives. */
          try {
            var vm = video, lt = landT, relanded = false;
            vm.addEventListener("loadedmetadata", function () {
              if (relanded) return; relanded = true;
              try { if (Math.abs((vm.currentTime || 0) - lt) > 0.5) vm.currentTime = lt; } catch (e) { /* best-effort */ }
            });
          } catch (e) { /* best-effort */ }
          updateForwardBtn(); updateProgress();
          playVideo();
        }
        return;
      }
      /* B95 settle freeze: the seek target's frame is not
         displayable yet, so the target time's chips must not paint
         over the held frame — that half-settled composite is the
         exact defect in Rob's 15 Dec recording. The layers freeze;
         'seeked'/'canplay'/'playing' release them onto the real
         frame. (During a start gate the freeze is already up.) */
      if (!gateHold) freezeLayers();
    });
    el.addEventListener("seeked", function () {
      if (el !== video) return;
      if (settleFreeze && !gateHold && el.readyState >= 3) unfreezeLayers();
      /* REWIND FIX (17 Dec 2026): a settled seek is a new incident.
         The old playback watchdog's stall/recovery counters reset —
         a stall after a deliberate rewind starts the ladder at the
         nudge instead of inheriting a count earned minutes earlier
         (drive-verified: pre-rewind stalls armed the buffer-
         destroying reload for the post-rewind approach). And the
         pooled primes are re-kicked the moment the film settles:
         both plays self-guard on the yield, the overlay and
         readiness, so this only resumes a prime the state allows. */
      wdLastCT = -1; wdStallTicks = 0; wdRecoveries = 0;
      if (!gateHold) { playStandby(); playPrev(); }
    });
    el.addEventListener("loadedmetadata", function () {
      if (el === preloadVideo) { checkStandby(); return; }
      if (el === prevVideo) { checkPrev(); return; }
      if (el !== video) return;
      layoutChipFrame(); layoutAcroFrame(); layoutDemoFrame();
    });
    el.addEventListener("loadeddata", function () {
      if (el !== video) return;
      wdCanplaySeen = true;
      hideHoldCard();
      /* B66: the cold path's first frame has arrived — the header may
         flip now, with the picture. */
      if (labelPending) applySectionLabel();
    });
    el.addEventListener("ended", function () { if (el === video) onEnded(); });
    el.addEventListener("waiting", function () { if (el === video) { armSpinner(); if (!gateHold) freezeLayers(); yieldPrimesNow(); } });
    el.addEventListener("playing", function () {
      if (el === preloadVideo) { checkStandby(); return; }
      if (el === prevVideo) { checkPrev(); return; }
      if (el !== video) return;
      if (!gateHold) hideSpinner();
      if (swapPending) armSettleWatch();
      try { if (el.readyState >= 2) hideHoldCard(); } catch (e) { /* shim */ }
      if (labelPending) applySectionLabel();
      if (settleFreeze && !gateHold && el.readyState >= 3) unfreezeLayers();
    });
    el.addEventListener("canplay", function () {
      if (el === preloadVideo) { checkStandby(); return; }
      if (el !== video) return;
      if (!gateHold) hideSpinner();
      wdCanplaySeen = true;
      if (settleFreeze && !gateHold && el.readyState >= 3) unfreezeLayers();
    });
    el.addEventListener("progress", function () {
      if (el === preloadVideo) { checkStandby(); return; }
      if (el === prevVideo) checkPrev();
    });
    el.addEventListener("error", function () {
      if (el !== video) return;
      logEvent("playback_error", { section: S.manifest ? currentSection().id : null });
      firePlaybackProblem("media_error" + (el.error && el.error.code ? " code " + el.error.code : ""));
      wdStallTicks = Math.max(wdStallTicks, 3);
    });
  }

  /* B66: the section header + progress flip WITH the picture, never
     ahead of it. loadSection only marks the label pending; it is
     applied by settleSwap (a promotion's 'playing'), or by the active
     element's first-frame / playing events on the cold path. */
  var labelPending = false;
  function applySectionLabel() {
    if (!labelPending) return;
    labelPending = false;
    if (!S.manifest) return;
    var sec = currentSection();
    var total = S.manifest.sections.length;
    var lbl = $("section-label");
    if (lbl && sec) lbl.textContent = langES()
      ? "Sección " + sec.n + " de " + total + " — " + secTitle(sec)
      : "Section " + sec.n + " of " + total + " — " + secTitle(sec);
    updateProgress();
  }

  function loadSection(idx) {
    S.sectionIndex = idx;
    /* B41: a genuine section change (completion advance, menu jump,
       resume) abandons any pending card — its lead-in callback checks
       pendingInteraction before rendering, so a stale card can never
       appear over the new section. */
    S.pendingInteraction = null;
    /* B35: every legitimate entry raises the reached frontier —
       completeSection's advance, a resume, a sections-menu jump, a
       boundary-crossing Back 15s. Nothing else calls loadSection. */
    if (idx > S.furthestSection) S.furthestSection = idx;
    wdLastCT = -1; wdStallTicks = 0; wdRecoveries = 0; wdCanplaySeen = false;
    swReset();
    var sec = currentSection();
    /* Portrait wiring (13 Dec 2026): the stage wears the aspect of the
       file THIS section start chose — with a 9:16 file the stage's
       portrait-film rules size the video box to the tall picture so it
       fills a portrait screen instead of letterboxing inside the 16:9
       box; with any other file the class comes off and the stage is
       exactly as before. Set here, once per section start, alongside
       the src choice itself — rotation mid-section changes neither. */
    try {
      var stageEl2 = document.querySelector ? document.querySelector(".stage") : null;
      if (stageEl2 && stageEl2.classList) {
        if (portraitFileFor(sec)) stageEl2.classList.add("portrait-film");
        else stageEl2.classList.remove("portrait-film");
        /* H5 fix (16 Dec 2026): the screen-level companion class —
           the CSS lifts a portrait stage in plain browser view so
           the film's bottom edge (speaker names) clears the mobile
           browser toolbar. */
        var spEl2 = $("screen-player");
        if (spEl2 && spEl2.classList) spEl2.classList.toggle("portrait-stage", !!portraitFileFor(sec));
      }
      /* Aspect-gated chips (15 Dec 2026): record the aspect of the
         file this section start chose, from the same portraitFileFor
         decision that dressed the stage — syncChips reads it to keep
         landscape-measured beats off the portrait file (and the
         reverse). */
      chipAspectNow = portraitFileFor(sec) ? "portrait" : "landscape";
    } catch (e) { /* stage dressing is best-effort */ }
    /* B27: the start skip (if any) — the watermark initializes AT the
       offset, so the skipped head is treated as already-watched
       territory: the viewer can rewind into it freely (backward is
       always free) but the section simply starts past it. */
    var startAt = sectionStartOffset(sec);
    /* B38: a ready standby for THIS section promotes in place
       — no fresh load on the critical path, the outgoing frame held
       until the incoming element plays. (B51: "ready" = head buffered,
       not necessarily the whole section.) Anything else takes the cold
       path below: exactly the pre-B38 behavior (guard reset, fresh
       src + load, start skip applied to the element). */
    var promoted = tryPromotePrev(idx, startAt) || tryPromote(idx, startAt);
    if (promoted) {
      /* B95: a promotion already carries the pool's primed head —
         past the gate floor by construction — so no gate arms; any
         stale gate from an earlier start is dropped. */
      if (gateHold) { clearGate(); unfreezeLayers(); }
    } else if (standby.idx === idx && preloadVideo && primedSrcMatches(preloadVideo, idx)) {
      /* B95 standby-wait: the pool is already priming THIS section
         on the standby element (the ordinary boundary on a slow
         link — it simply has not reached readiness yet). Do NOT
         cold-load the active element over it: that would throw the
         partial buffer away and double the download. The outgoing
         frame stays up, the seek-guard reset matches the cold path,
         and the start gate promotes the standby the moment its head
         clears the floor. */
      if (activeSeek()) { activeSeek().max = 0; activeSeek().lastCT = -1; }
      armGate("standby", idx, startAt);
    } else if (!filmHasPlayed && preloadVideo) {
      /* B114 (19 Dec 2026): the first start of a page load never
         primes on video-main. The B95 cold prime played the visible
         element in a muted 0.35s loop, and the only thing between
         that loop and the speaker was a same-tick JS muted assignment
         on an element with no muted content attribute — on iOS the
         loop's first syllable (Section 1 opens on "The" at t=0.00)
         could sound before the intro card, on both of Rob's watches.
         Now video-main still loads the section paused, so its held
         first frame dresses the start state exactly as before, but
         the gate's head is built on the hidden, markup-muted standby
         and the gate arms in standby mode; the release promotes the
         standby, and promotion unmutes it explicitly. The main
         element's first-ever play is the real, intended start. If
         promotion is declined at release, the standby fallback cold
         load unmutes video-main and starts it there instead. */
      if (activeSeek()) { activeSeek().max = 0; activeSeek().lastCT = -1; }
      showHoldCard();
      video.src = mediaUrl(sec);
      video.load();
      if (startAt > 0) {
        if (activeSeek()) { activeSeek().max = startAt; activeSeek().lastCT = startAt; }
        try { video.currentTime = startAt; } catch (e) { /* shim */ }
      }
      primeStandby(idx);
      armGate("standby", idx, startAt);
    } else if (!promoted) {
      /* Seek guard: the watermark belongs to the section — a new
         section starts at 0, so nothing watched elsewhere can be
         jumped to here. */
      if (activeSeek()) { activeSeek().max = 0; activeSeek().lastCT = -1; }
      /* Stall hardening (16 Dec 2026): the src swap discards the
         outgoing frame the moment load() runs — hold that frame
         (or the section title card) on stage until the new
         section's first frame lands. Never a black stage. */
      showHoldCard();
      video.src = mediaUrl(sec);
      video.load();
      if (startAt > 0) {
        if (activeSeek()) { activeSeek().max = startAt; activeSeek().lastCT = startAt; }
        try { video.currentTime = startAt; } catch (e) { /* shim */ }
      }
      /* B95: the cold path arms the start gate — playVideo() will
         hold on the spinner until the primed head is real. */
      armGate("cold", idx, startAt);
    }
    updateForwardBtn();
    /* B66: no immediate header flip — see applySectionLabel above.
       (Rob's recording, 6 Dec 2026: the header named the new section
       ~1s before its picture arrived.) */
    labelPending = true;
    updateProgress();
    /* B38: prime the NEXT section for real (muted play until its head
       is buffered — B51). Skipped after a promotion — the outgoing element is
       still on screen holding the last frame; settleSwap primes the
       following section once it hides. */
    if (!promoted && !(gateHold && gateHold.mode === "standby")) {
      primeStandby(idx + 1);
      /* B66: fill the pool's back window on cold entries too (resume,
         menu jumps) — unless the prev holder already carries the
         section before this one. */
      if (prevHeld.idx !== idx - 1) primePrev(idx - 1);
    }
    /* B40 (freeze addendum, Rob 30 Nov 2026): the recap beat's assets
       preload WITH the section — the close-swap response clip is
       fetched the moment s07 loads, ~40 seconds before it plays, so
       the film never waits on a fetch at the beat. (The cover's board
       photos are the Dream Board gallery's own URLs, already in the
       browser cache from the board build.) */
    if (sec.id === "s07" && typeof window.Audio === "function") {
      try { var pre = new window.Audio(); pre.preload = "auto"; pre.src = CLOSE_SWAP.src; } catch (e) { /* best-effort */ }
    }
    logEvent("section_started", { section: sec.id, n: sec.n });
    ltEvent("section_reached", { section: sec.id });
    /* B31 close pass: entering any section restores the film audio and
       drops the play-over cover — a seek or section change can never
       leave the film stuck muted or covered. */
    restoreFilmAudio();
    hideCloseCover();
    closeCoverDismissed = false;
    closeSwap.done = false;
    closeSwap.clipPlayed = false;
    closeSwap.dreamChain = false;
    /* Signposts REMOVED (Rob, 16 Dec 2026): the inter-section part
       cards (section name + runtime, film paused under the card) are
       friction at every boundary — his ruling, after Muse's and
       Gemini's sales verdicts agreed the cards and their clocks break
       the presentation's momentum. No card is ever offered: a section
       entered at its start simply plays, and the next section starts
       directly when the current one ends. The manifest's signpost
       data stays in the data; it never renders. */
    signpostPending = null;
    senderSwap.done = false;
    senderSwap.clipPlayed = false;
    if (recapSwap.active) cancelRecapSwap();
    recapSwap.done = false;
    recapSwap.clipPlayed = false;
    recapSwap.phase = null;
    if (beliefSwap.active) cancelBeliefSwap();
    beliefSwap.done = false;
    beliefSwap.clipPlayed = false;
    beliefSwap.lineKey = null;
    beliefSwap.win = null;
    beliefSwap.phase = null;
    beliefSwap.line = null;
    beliefSwap.omitPhase = null;
    beliefSwap.omitDone = false;
    avgSkip.done = false;
    if (hookTie.active) cancelHookTieback();
    hookTie.done = false;
    hookTie.clipPlayed = false;
    if (sec.id === "s07") { preloadDreamChain(); preloadRecapSwap(); preloadBeliefSwap(); preloadHookTieback(); }
    /* Recap-reliability fix (17 Dec 2026): the s07 swaps' clips
       start warming one section early, on their kept elements — by
       the time Section 7 opens, the derived variant has had a whole
       section to become provably ready. */
    if (sec.id === "s06") { preloadRecapSwap(); preloadBeliefSwap(); preloadHookTieback(); }
  }

  function updateProgress() {
    /* B66: while a section change awaits its picture, the bar holds
       with the header — both flip together in applySectionLabel. */
    if (labelPending) return;
    var total = S.manifest.sections.length;
    var pct = total ? (S.sectionIndex / total) * 100 : 0;
    if (video.duration && video.currentTime) {
      pct = ((S.sectionIndex + video.currentTime / video.duration) / total) * 100;
    }
    $("progress-fill").style.width = Math.min(100, pct) + "%";
  }

  function completeSection() {
    /* Advance choke point (27 Nov 2026, section-skip fix): never advance
       while an interaction card is open. The card owns the flow; its close
       path hides the overlay first and then advances — exactly once. Any
       other caller arriving with a card up (a late 'ended', the watchdog's
       tail path) is a stray and must not move the film behind the viewer.
       B41: the same holds while an interaction is PENDING (fired, its
       lead-in clip playing, card not yet rendered) — the pending card
       owns the advance. */
    if (!$("overlay").hidden) return;
    if (S.pendingInteraction) return;
    var sec = currentSection();
    logEvent("section_completed", { section: sec.id, n: sec.n });
    emitEvent("section_completed", { section: sec.n });
    reportProgress(true); // B44: section boundary — pin the server record here
    if (S.sectionIndex >= S.manifest.sections.length - 1) { finish(); return; }
    loadSection(S.sectionIndex + 1);
    playVideo();
  }

  /* ---------------- B67: on-video transport (Rob, 11 Dec 2026) ----
   * The deck's Play/Pause button is removed; transport lives on the
   * film itself (the #transport-overlay in the stage): a big center
   * Play/Pause, Back 15s left, Forward 15s right. setPlayUI() is the
   * ONE place the play-state surfaces update — the overlay's center
   * button and the board-mode circular toggle (B63.3) mirror the
   * same state, exactly as the removed deck button's label used to.
   * Visibility: the overlay is up in the pre-play start state
   * (startArmed — the big Play IS the start button now), stays up
   * while paused, and fades out a few seconds into playback; a tap
   * on the film brings it back. It stands down whenever a card owns
   * the stage, while a signpost is up, and after the film finishes —
   * the same stand-downs the deck transport always had. */
  var startArmed = false;
  var transportFadeTimer = null;
  function transportAllowed() {
    var sp = $("screen-player");
    if (!sp || sp.hidden) return false;
    var ov = $("overlay");
    if (ov && !ov.hidden) return false;
    if (typeof signpostActive !== "undefined" && signpostActive) return false;
    if (S.pendingInteraction && !hookChainState) return false;
    if (S.finished) return false;
    return true;
  }
  function transportSwapActive() {
    return (typeof beliefSwap !== "undefined" && beliefSwap && beliefSwap.active) ||
      (typeof recapSwap !== "undefined" && recapSwap && recapSwap.active) ||
      (typeof hookTie !== "undefined" && hookTie && hookTie.active) ||
      (typeof closeSwap !== "undefined" && closeSwap && closeSwap.active) ||
      (typeof senderSwap !== "undefined" && senderSwap && senderSwap.active);
  }
  function showTransport() {
    var t = $("transport-overlay");
    if (!t) return;
    if (!startArmed && !transportAllowed()) { hideTransport(); return; }
    t.classList.add("on");
    var spOn = $("screen-player"); if (spOn && spOn.classList) spOn.classList.remove("chrome-idle");
    armTransportFade();
  }
  function hideTransport() {
    var t = $("transport-overlay");
    if (t) { t.classList.remove("on"); t.classList.remove("start"); }
    var spOff = $("screen-player"); if (spOff && spOff.classList) spOff.classList.add("chrome-idle");
    if (transportFadeTimer) { clearTimeout(transportFadeTimer); transportFadeTimer = null; }
  }
  function armTransportFade() {
    if (transportFadeTimer) { clearTimeout(transportFadeTimer); transportFadeTimer = null; }
    if (startArmed) return; // the start state never fades — the big Play IS the door
    var t = $("transport-overlay");
    if (!t || !t.classList.contains("on")) return;
    var pausedNow = hookChainState ? !!hookChainState.paused : (!video || video.paused);
    if (pausedNow) return; // paused: the controls stay up
    transportFadeTimer = setTimeout(hideTransport, 2600);
    if (transportFadeTimer && typeof transportFadeTimer.unref === "function") transportFadeTimer.unref();
  }
  function setPlayUI(playing) {
    /* B63.3: the board's circular toggle mirrors the same state. */
    var bb = $("btn-playpause-board"); if (bb) bb.textContent = playing ? "❚❚" : "▶";
    var tp = $("btn-t-play"); if (tp) tp.textContent = playing ? "❚❚" : "▶";
    if (playing) armTransportFade();
    else if (!transportSwapActive()) showTransport();
  }
  /* The transport toggle: the EXACT logic the deck's Play/Pause
     button always ran (hook-chain branch first, then the card
     stand-downs and the validation proceed), now called by the
     overlay's center button and the board toggle. While the start
     state is armed, a tap runs beginPlayback() instead — the hook /
     welcome-chain / play sequence the start button used to run
     immediately. */
  function transportToggle() {
    if (startArmed) {
      startArmed = false;
      var to = $("transport-overlay");
      if (to) to.classList.remove("start");
      if (S.sectionIndex === 0) { beginPlayback(); return; }
      /* B82: armed start state on a later section (the jumpToSection
         leak) — the hook/welcome sequence belongs to Section 1 only;
         fall through to the normal toggle for the current section. */
    }
    /* B95: while the start gate holds this section, the film is
       not playing in any sense the viewer means — the muted prime
       loop merely leaves the element un-paused. A tap here is the
       start tap: route it to playVideo, whose gate branch engages
       (or releases) the gate. Without this, the paused-check below
       would call pauseVideo and suspend the gate the tap meant to
       start. */
    if (gateHold && gateHold.idx === S.sectionIndex) { playVideo(); return; }
    /* Item 3 fix (8 Dec 2026): while the spoken hook chain is live,
       the toggle pauses/resumes the CHAIN — the hook is Audio
       elements, not the video. This branch runs BEFORE the pending
       stand-down below; once the chain finishes (the choice card is
       up) hookChainState is null and the normal card rules apply. */
    if (hookChainState) {
      if (hookChainState.paused) { hookChainState.resume(); setPlayUI(true); }
      else { hookChainState.pause(); setPlayUI(false); }
      return;
    }
    if (!$("overlay").hidden || S.pendingInteraction) {
      /* B41: a PENDING card (lead-in playing) counts as a card up —
         the film is intentionally paused for the direct-address
         moment, and a Play tap must not resume it into the section
         tail. B40: Play while a card is up means "keep going"
         wherever the card has a defined forward action — a visible
         validation Continue runs. A question still awaiting its
         answer has no forward action: Play stays a no-op there by
         design, so a tap can never skip a question. */
      var vbox = $("overlay").querySelector(".validation");
      if (vbox && vbox.querySelector("button.btn-primary")) {
        cardSafetyProceed();
      }
      return;
    }
    if (video.paused) playVideo(); else pauseVideo();
  }
  /* What begins when the viewer taps the big Play (before B67 this
     ran on the start screen's Watch tap): the opening hook when the
     manifest carries one and this session has not fired it — Section
     1 is loaded and held at its start while the spoken hook plays
     and its card is answered; the card's close starts the film. With
     no hook pending, the B31 welcome stitch (the narrator says the
     viewer's name, then the inviter's, THEN the film starts); with
     neither, the film starts immediately. */
  function beginPlayback() {
    if (S.sectionIndex === 0 && hookIt() && !S.fired["I-00"]) { startHook(); return; }
    var welcomeUrls = [spokenUrl("welcome_hi"), spokenUrl("welcome_sent")].filter(Boolean);
    if (!welcomeUrls.length) { playVideo(); return; }
    playSpokenChain(welcomeUrls, function () { playVideo(); });
  }
  function enterStartState() {
    startArmed = true;
    var to = $("transport-overlay");
    if (to) { to.classList.add("start"); to.classList.add("on"); }
  }

  /* Quickstart (30 Dec 2026; corrected the same day after Kevin's
     team test): the one-tap start for links carrying quickstart=1.
     The first build ALSO started the opening on page arrival
     (quickstartBegin); Kevin's test — iPhone and Pixel sizes,
     English and Spanish, reproduced every time — showed what that
     does on a real browser: play() without a tap is refused, the
     hook chain's rejection-advance burned the welcome stitch and
     the spoken question SILENTLY (each refused clip just advances),
     and the viewer landed on the question card having heard nothing;
     the old fallback never fired because the rendered card counted
     as owning the stage. So there is NO arrival start: the start
     screen's Watch button stays the entry point, and its tap runs
     beginPlayback() inside the gesture (see the btn-start handler)
     — welcome stitch / hook / film, with sound, skipping the B67
     porch start state and any second Play tap.
     The watchdog below is the net for the tap itself being refused
     sound. It listens for AUDIBLE progress — the film playing, or
     an opening voice clip actually advancing (a rejected play()
     leaves its element paused at 0) — instead of the old stage-
     ownership test. If nothing has sounded and nothing is still in
     flight, it recovers to the B67 start state, first clearing and
     re-arming a hook card that rendered over a voice that never
     played (the escapeCardBack pattern), so the big Play re-runs
     the whole opening inside a fresh tap. While the B95 gate drives
     (playIntent set, buffer building) it waits on the gate's own
     failsafe horizon rather than recovering under it. */
  function armQuickstartFallback() {
    var waited = 0, heard = false;
    var t = setInterval(function () {
      waited += 500;
      var sounding = !!(video && !video.paused && !video.ended) ||
        !!(hookAudio && !hookAudio.paused && hookAudio.currentTime > 0.03) ||
        !!(spokenAudio && !spokenAudio.paused && spokenAudio.currentTime > 0.03);
      if (sounding) heard = true;
      if (heard) { clearInterval(t); return; }
      if (gateHold && playIntent) {
        if (waited >= 100000) { clearInterval(t); quickstartRecover(); }
        return;
      }
      /* A voice chain still in flight gets its room: the hook chain
         caps itself at 120s, and a clip still loading or sounding
         its leash is a chain still trying. The silent burn this
         guards against is finished in about a second, so once
         nothing is live and nothing has sounded, a short grace for
         the film's first play to register is all that remains. */
      if (hookChainState || (spokenAudio && !spokenAudio.paused)) {
        if (waited >= 125000) { clearInterval(t); quickstartRecover(); }
        return;
      }
      if (waited >= 2500) { clearInterval(t); quickstartRecover(); }
    }, 500);
    if (t && typeof t.unref === "function") t.unref(); // Node test rigs: never hold the process open
  }
  function quickstartRecover() {
    /* A hook card already rendered over the silent burn is cleared
       and re-armed — otherwise beginPlayback would skip the hook as
       already fired and the viewer would never hear the question.
       A card mid-validation — its box unhidden with the Continue
       button up, the player's own card-safety test — is the viewer's
       own tap-driven flow (their taps carry activation and the film
       start on its close will sound): it is left exactly as it
       stands. (The unanswered card carries an EMPTY hidden
       validation box in its DOM; presence alone is not validation.) */
    var hit = hookIt();
    var ov = $("overlay");
    if (hit && S.fired[hit.id] && !S.pendingInteraction && ov && !ov.hidden) {
      var vbox = ov.querySelector(".validation");
      if (vbox && !vbox.hidden && vbox.querySelector("button.btn-primary")) return;
      stopNarration();
      stopHookChain();
      stopSpokenAudio();
      hideHookStage();
      ov.hidden = true;
      ov.replaceChildren();
      S.currentCard = null;
      delete S.fired[hit.id];
    }
    if (!startArmed) {
      enterStartState();
      try { logEvent("quickstart_fallback", { section: "s01" }); } catch (e) { /* shim */ }
    }
  }

  function playVideo() {
    playIntent = true;
    /* B95 start gate: a section start with a gate armed does not
       play on hope — it plays when the buffer is real (gateRelease
       re-enters here with the gate cleared), and waits on the
       spinner until then (gateEngage). Mid-section resumes never
       see this: the gate exists only between loadSection and the
       section's first settled play. */
    if (gateHold && gateHold.idx === S.sectionIndex) {
      if (gateHold.bufferReady) { gateRelease(); return; }
      gateEngage();
      return;
    }
    /* AUDIO FOCUS (5 Dec 2026, Rob live): the film may not start or
       resume over a player-owned voice clip. Every auxiliary voice
       (narration, spoken names, the dream-name chain) is stopped
       first — the one exception is a swap beat (close / sender),
       where the film is deliberately playing MUTED under the clip
       that owns the audio. */
    var swapUnderlay = (typeof closeSwap !== "undefined" && closeSwap.active) ||
      (typeof senderSwap !== "undefined" && senderSwap.active);
    if (!swapUnderlay) stopAuxAudio();
    /* Signposts removed (Rob, 16 Dec 2026): maybeShowSignpost() is a
       permanently-closed gate — it discards any pending offer and
       returns false, so playback proceeds directly into the section. */
    if (maybeShowSignpost()) return;
    /* B32: re-assert the chosen speed on every play — some engines
       reset playbackRate when a new section's media loads. */
    applySpeed();
    /* B31 (6b): session_started fires once, on the first actual play. */
    if (!ltSessionStarted) { ltSessionStarted = true; ltEvent("session_started", {}); }
    /* Kevin (29 Dec 2026): play_started rides the same first play. */
    if (!playStartedSent) firePlayStarted();
    filmHasPlayed = true;
    var p = video.play();
    if (p && p.catch) p.catch(function () { /* autoplay policy — user can tap play */ });
    setPlayUI(true);
    /* B38: any play of the film also resumes standby priming (a card
       opening pauses the standby; its close path lands here). B66:
       the prev holder's priming resumes on the same path. */
    playStandby();
    playPrev();
  }

  function pauseVideo() {
    playIntent = false;
    /* B95: a deliberate pause suspends the gate (its prime pauses
       with the film; the next playVideo re-engages it). */
    if (gateHold) { gateHold.suspended = true; hideSpinner(); }
    video.pause();
    setPlayUI(false);
    /* B32: a pause is a natural leaving point — snapshot progress. */
    saveProgress();
    /* B44: the same snapshot rides to the CRM, immediately. */
    reportProgress(true);
  }

  function checkTriggers() {
    if (!$("overlay").hidden || S.finished) return;
    if (S.pendingInteraction) return; // B41: a pending card owns the flow
    var sec = currentSection();
    if (!sec || !video.duration) return;
    for (var i = 0; i < sec.interactions.length; i++) {
      var it = sec.interactions[i];
      if (S.fired[it.id]) continue;
      var due = false;
      var tm = timingFor(it);
      if (tm.mode === "at") due = video.currentTime >= tm.atSeconds;
      else if (tm.mode === "endMinus") due = (video.duration - video.currentTime) <= tm.secondsBeforeEnd;
      if (due) {
        /* Closing restructure (Rob, 15 Dec 2026): a fork interaction is
           never fired mid-film. The film plays its COMPLETE close first
           — the question, the benediction, the music tail and the motto
           end card — and the choice card opens only once the film has
           ended (onEnded's safety net fires it there). Leaving S.fired
           unset here is what lets that net fire it. */
        if (it.type === "fork") break;
        fireInteraction(it); break;
      }
    }
  }

  function onEnded() {
    /* A section that finishes naturally is watched to its full duration. */
    if (video.ended && video.duration && activeSeek()) activeSeek().max = video.duration;
    /* Section-skip fix (27 Nov 2026): every boundary interaction fires
       0.1–0.2s BEFORE the section's end (endMinus), so the card opens with
       the media a few frames from the end — and on phones the pipeline can
       still deliver 'ended' after the pause. While a card is open it owns
       the advance: ignore 'ended' here, or the next section loads and
       plays behind the card and the viewer's submit then skips past it
       (Randy's live report: heard the next section, never saw it).
       B41: the same race exists one step earlier, while the card is
       still PENDING (lead-in clip playing, overlay still hidden) —
       stand down identically; the pending card's close advances. */
    if (!$("overlay").hidden) return;
    if (S.pendingInteraction) return;
    // Safety net: an unfired interaction at a section boundary fires before advancing.
    var sec = currentSection();
    for (var i = 0; i < sec.interactions.length; i++) {
      if (!S.fired[sec.interactions[i].id]) { fireInteraction(sec.interactions[i]); return; }
    }
    /* Closing restructure (Rob, 15 Dec 2026): the fork can also stand
       marked fired without a recorded choice (a restored save whose
       position sat past the old mid-film trigger). The choice is the
       presentation's one ask — if it was never answered, its card
       opens here, at the film's end, before any advance. */
    for (var j = 0; j < sec.interactions.length; j++) {
      var fit = sec.interactions[j];
      if (fit.type === "fork" && !(fit.capture && S.answers[fit.capture])) { fireInteraction(fit); return; }
    }
    completeSection();
  }

  /* Watchdog tick (1s): only acts while the player screen is up, no card is
     open, and the film is supposed to be playing. A healthy film advances
     currentTime every tick and resets the stall counter. */
  function watchdogTick() {
    if (!video || !S.manifest || S.finished) return;
    if ($("screen-player").hidden || !$("overlay").hidden || S.pendingInteraction) { wdLastCT = -1; wdStallTicks = 0; return; }
    if (!playIntent || video.ended) return;
    standbyYieldCheck();
    /* B95: while the start gate holds, the muted prime loop is
       intentional motion, not a stall — the watchdog stands down
       so its reload recovery can never destroy the buffer the
       gate is building. */
    if (gateHold) return;
    var dur = video.duration, ct = video.currentTime;
    if (!dur || isNaN(dur)) return;
    if (wdLastCT >= 0 && ct - wdLastCT >= 0.2) { wdLastCT = ct; wdStallTicks = 0; return; }
    wdLastCT = ct;
    wdStallTicks++;
    // Stalled inside the trigger window: 'ended' may never arrive after a
    // stalled tail, so deliver the boundary outcome directly. B93
    // (15 Dec 2026): the window is the last 0.3s and needs 3 stall ticks,
    // not 1.5s and 2 — the old window could deliver the end while a
    // section's closing words were still playing (Rob's live catch:
    // Chris Brady's Section 7 benediction cut mid-sentence on a tail
    // stall). The benediction's last word decays ~0.5s before the EN
    // file's end (~1.0s ES, ~0.4s CA), so a 0.3s window keeps the early
    // fire inside the final music tail of every variant, after speech.
    if (dur - ct <= 0.3 && wdStallTicks >= 3) { wdStallTicks = 0; onEnded(); return; }
    // Mid-section stall: nudge play, then keep nudging — never a
    // silent dead-end. REWIND FIX (17 Dec 2026): the attempt-2
    // video.load() reload is GONE. A load() discards the element's
    // ENTIRE buffer; for a download-starvation stall (the ordinary
    // kind on a thin link) that is pure loss — drive-verified on
    // Rob's rewind route: the reload fired mid-Section-6 on the
    // second stall (once on the post-rewind approach) and cost
    // ~4-5s of rebuffering each time, and it raced the 16 Dec
    // stall watchdog's own ladder, which fired in the same second.
    // Reload-class recovery now belongs to that watchdog alone
    // (it stands down during gates and respects seeking); this
    // older watchdog keeps its nudge and its tail-window rescue.
    if (wdStallTicks >= 4) {
      wdStallTicks = 0;
      wdRecoveries++;
      logEvent("playback_stall_recovery", { section: currentSection().id, at: Math.round(ct * 10) / 10, attempt: wdRecoveries });
      playVideo();
    }
  }

  /* ---------------- opening hook (I-00, 7 Dec 2026) ----------------
   * Rob's pre-s01 hook: a spoken, personalized opening (his script of
   * record, hook-spec-rob-20261207.md) played over a statement-style
   * stage, ending in the I-00 choice card. The hook is NOT a section:
   * it lives in the manifest's top-level "hook" block, runs in the
   * pause window between the start tap and Section 1 (s01 is loaded
   * and held at its start), and its card is an ordinary interaction
   * in every framework sense — recordAnswer, validations, the
   * auto-continue watcher, the card-safety net — with timing mode
   * "prelude": closing it starts the film instead of advancing a
   * section. While the spoken hook plays, the interaction is PENDING
   * (the B41 pattern), so the transport, the watchdog and the section
   * triggers all stand down exactly as they do for a lead-in clip.
   * The welcome stitch does NOT run on a hook start — the hook's own
   * spoken line carries both names (the stitch remains the opening
   * for any manifest without a hook block, byte-identical). */
  function hookIt() {
    var h = S.manifest && S.manifest.hook;
    if (!(h && h.id && h.spoken && h.spoken.body)) return null;
    /* ES ship: a Spanish link renders the hook's pull card from the
       ES fields (question/options/validations/audio) on a shallow
       copy — the spoken chain and stage key off langES() themselves,
       and every framework consumer (recordAnswer, auto-continue,
       card safety) sees the one object startHook rendered with. */
    if (langES() && h.questionES) {
      var loc = Object.assign({}, h);
      loc.question = h.questionES;
      if (h.optionsES) loc.options = h.optionsES;
      if (h.validationsES) loc.validations = h.validationsES;
      if (h.audioES) loc.audio = h.audioES;
      return loc;
    }
    return h;
  }

  /* The hook chain player: the dream-chain pattern (advance on each
     clip's own 'ended'; a per-clip leash of real duration + 3s once
     metadata is known, 8s before that; a 120s total cap) sized for a
     ~60s spoken passage instead of a 3s name line. The LAST clip is
     the body (or the single fallback line): while it plays, its
     currentTime drives the statement-stage cues via onBodyTick. A
     clip that errors advances silently — a missing name clip costs
     nothing and can never wedge the opening. */
  var hookAudio = null, hookChainState = null;
  function stopHookChain() {
    var st = hookChainState;
    hookChainState = null;
    if (st) st.cancel();
    if (hookAudio) {
      try { hookAudio.pause(); } catch (e) { /* already gone */ }
      hookAudio = null;
    }
  }
  /* HARD STOP for a narration clip (Rob, 7 Dec 2026 — two voices
     heard over each other when a choice was tapped while the hook
     card's question was still sounding): stopNarration's pause alone
     leaves a mid-clip element whose pending play() can still sound
     it late on some browsers. This silences the clip outright —
     pause, rewind, and release the source — so it can never sound
     again, late or otherwise. */
  function silenceNarrationHard() {
    var a = narrationAudio;
    stopNarration();
    if (a) {
      try { a.pause(); } catch (e) { /* already gone */ }
      try { a.currentTime = 0; } catch (e) { /* not seekable yet */ }
      try { a.removeAttribute("src"); a.load(); } catch (e) { /* best-effort */ }
    }
  }
  function playHookChain(urls, onBodyTick, done) {
    /* AUDIO FOCUS: the hook takes the audio from every other voice,
       including the hook's own tie-back clip — one hook voice at a
       time, always. */
    stopNarration();
    stopSpokenAudio();
    stopDreamChain();
    stopHookChain();
    stopHookTiebackClip();
    var state = { finished: false, cap: null, leash: null, tickTimer: null, cancel: null,
      /* Item 3 fix (8 Dec 2026): pause/resume for the hook chain.
         Every chain timer carries a deadline so pause() can bank
         its REMAINING time and resume() can re-arm from exactly
         there; the current clip's advance/tick closures are kept on
         the state so resume can re-arm them against the same clip. */
      paused: false, curAdvance: null, curTick: null, pendingAdvance: false,
      capDeadline: 0, leashDeadline: 0, tickDeadline: 0,
      capRemain: null, leashRemain: null, tickRemain: null,
      pause: null, resume: null };
    hookChainState = state;
    function clearTimers() {
      if (state.cap) { clearTimeout(state.cap); state.cap = null; }
      if (state.leash) { clearTimeout(state.leash); state.leash = null; }
      if (state.tickTimer) { clearTimeout(state.tickTimer); state.tickTimer = null; }
    }
    function armCap(ms) {
      if (state.cap) clearTimeout(state.cap);
      state.capDeadline = Date.now() + ms;
      state.cap = setTimeout(finishOnce, ms);
      if (state.cap && typeof state.cap.unref === "function") state.cap.unref();
    }
    function armLeash(ms) {
      if (state.leash) clearTimeout(state.leash);
      state.leashDeadline = Date.now() + ms;
      state.leash = setTimeout(function () { if (state.curAdvance) state.curAdvance(); }, ms);
      if (state.leash && typeof state.leash.unref === "function") state.leash.unref();
    }
    function armTick(ms) {
      if (state.tickTimer) clearTimeout(state.tickTimer);
      state.tickDeadline = Date.now() + ms;
      state.tickTimer = setTimeout(function () { if (state.curTick) state.curTick(); }, ms);
      if (state.tickTimer && typeof state.tickTimer.unref === "function") state.tickTimer.unref();
    }
    state.pause = function () {
      if (state.finished || state.paused) return;
      state.paused = true;
      var now = Date.now();
      state.capRemain = state.cap ? Math.max(0, state.capDeadline - now) : null;
      state.leashRemain = state.leash ? Math.max(0, state.leashDeadline - now) : null;
      state.tickRemain = state.tickTimer ? Math.max(0, state.tickDeadline - now) : null;
      clearTimers();
      if (hookAudio) { try { hookAudio.pause(); } catch (e) { /* already gone */ } }
    };
    state.resume = function () {
      if (state.finished || !state.paused) return;
      state.paused = false;
      if (state.capRemain != null) { armCap(state.capRemain); state.capRemain = null; }
      if (state.pendingAdvance) {
        /* A clip tried to advance while paused (error/play-reject):
           honour it now instead of replaying a dead clip. */
        state.pendingAdvance = false;
        state.leashRemain = null; state.tickRemain = null;
        if (state.curAdvance) state.curAdvance();
        return;
      }
      if (state.leashRemain != null) { armLeash(state.leashRemain); state.leashRemain = null; }
      if (state.tickRemain != null && state.curTick) { armTick(state.tickRemain); state.tickRemain = null; }
      if (hookAudio) {
        var p = hookAudio.play();
        if (p && p.catch) p.catch(function () { /* resume rejected: the re-armed leash still advances the chain */ });
      }
    };
    state.cancel = function () {
      if (state.finished) return;
      state.finished = true;
      clearTimers();
      if (hookAudio) { try { hookAudio.pause(); } catch (e) { /* already gone */ } hookAudio = null; }
    };
    function finishOnce() {
      if (state.finished) return;
      state.finished = true;
      clearTimers();
      if (hookAudio) { try { hookAudio.pause(); } catch (e) { /* already gone */ } hookAudio = null; }
      if (hookChainState === state) hookChainState = null;
      if (done) done();
    }
    armCap(120000);
    var lastIdx = (urls || []).length - 1;
    function step(list, idx) {
      if (state.finished) return;
      if (!list.length) { finishOnce(); return; }
      if (typeof window.Audio !== "function") { finishOnce(); return; }
      try {
        var a = new window.Audio(list[0]);
        hookAudio = a;
        var advanced = false;
        var advance = function () {
          if (state.finished || advanced) return;
          /* Item 3: an advance that fires while the chain is paused
             (a late error / play-reject) is banked, not run — resume
             honours it instead of stepping under a frozen stage. */
          if (state.paused) { state.pendingAdvance = true; return; }
          advanced = true;
          if (state.leash) { clearTimeout(state.leash); state.leash = null; }
          if (state.tickTimer) { clearTimeout(state.tickTimer); state.tickTimer = null; }
          state.curTick = null;
          if (hookAudio === a) { try { a.pause(); } catch (e) { /* already gone */ } hookAudio = null; }
          step(list.slice(1), idx + 1);
        };
        state.curAdvance = advance;
        state.curTick = null;
        armLeash(8000);
        a.addEventListener("loadedmetadata", function () {
          if (a.duration && isFinite(a.duration)) {
            /* While paused, bank the real leash as remaining time
               instead of arming a timer that would fire frozen. */
            if (state.paused) { state.leashRemain = a.duration * 1000 + 3000; return; }
            armLeash(a.duration * 1000 + 3000);
          }
        });
        a.addEventListener("ended", function () {
          if (advanced) return;
          advanced = true;
          if (state.leash) { clearTimeout(state.leash); state.leash = null; }
          if (state.tickTimer) { clearTimeout(state.tickTimer); state.tickTimer = null; }
          state.curTick = null;
          step(list.slice(1), idx + 1);
        });
        a.addEventListener("error", advance);
        if (idx === lastIdx && onBodyTick) {
          var tickFn = function () {
            /* Item 3: while paused the tick loop stops dead (the
               stage line freezes with the voice); resume re-arms it
               via state.curTick. */
            if (state.finished || advanced || state.paused) return;
            try { onBodyTick(a.currentTime || 0, a); } catch (e) { /* cues are cosmetic */ }
            armTick(200);
          };
          state.curTick = tickFn;
          armTick(150);
        }
        var p = a.play();
        if (p && p.catch) p.catch(advance);
      } catch (e) { step(list.slice(1), idx + 1); }
    }
    step((urls || []).slice(), 0);
  }

  /* Assembly (the spoken-names rule — SILENT SKIP everywhere): the
     greeting clip exists only for a viewer whose first name is in the
     clips index AND whose hook_hi clip was rendered into the bank;
     the inviter stem likewise. A known name with an unknown inviter
     gets the generic stem ("Someone flagged this for you"); a viewer
     with neither gets the single pre-rendered fallback line, exactly
     as the dream bank falls back to fallback-board.mp3. A clip the
     bank doesn't hold errors and advances — the body always plays. */
  /* I-00 v8 (8 Dec 2026): the link's country picks the Dream wording —
     Canada hears "North American Dream" in the hook's full/fallback
     clips and on its stage lines. */
  function hookCountryCA() { return countryCA(); }
  /* CA variant: the tab title and social meta follow the link's country
     (index.html ships the US wording statically). */
  if (countryCA()) {
    document.title = document.title.split("American Dream").join("North American Dream");
    ["description", "og:description", "twitter:description"].forEach(function (k) {
      var sel = k.indexOf(":") >= 0 ? 'meta[property="' + k + '"]' : 'meta[name="' + k + '"]';
      if (k === "twitter:description") sel = 'meta[name="' + k + '"]';
      var m = document.querySelector(sel);
      if (m) m.setAttribute("content", (m.getAttribute("content") || "").split("American Dream").join("North American Dream"));
    });
    ["og:title", "twitter:title", "title"].forEach(function (k) {
      var m = document.querySelector(k === "og:title" ? 'meta[property="og:title"]' : 'meta[name="' + k + '"]');
      if (m) m.setAttribute("content", (m.getAttribute("content") || "").split("American Dream").join("North American Dream"));
    });
  }
  function hookStageLines(vis) {
    if (langES() && vis.linesES) return vis.linesES;
    if (hookCountryCA() && vis.linesCA) return vis.linesCA;
    return vis.lines || [];
  }

  /* Assembly (v8 — Rob's dictated hook, 8 Dec 2026): ONE flowing
     personalized piece. The greeting clip ("<Name> — hi <Name>.")
     plays only for a covered viewer name; the remainder is a single
     per-inviter render because the inviter is named twice inside it.
     No covered name: the fallback clip splices the neutral "Hi."
     greeting onto the same remainder. No known inviter either: the
     generic remainder (no second inviter mention). Canadian links
     take the -ca renders throughout. Cues are measured per delivered
     clip (the chain's LAST clip) and keyed in visuals.cuesByKey. */
  function hookChainUrls(h) {
    var cfg = h.spoken;
    var vis = h.visuals || {};
    var ca = hookCountryCA();
    var nk = spokenNameKey(), ik = spokenInviterKey();
    /* Ship config (Rob, 8 Dec 2026): neutralGeneric serves EVERY link the
       neutral variant — the "Hi." greeting + the generic "Someone" line
       (fbGeneric / fbGenericCA) — regardless of name/inviter coverage.
       The per-name and per-inviter renders stay in the build, dormant;
       the AI phase re-enables them by clearing this one flag. */
    var neutral = !!(cfg && cfg.neutralGeneric);
    var covered = !neutral && !!(nk && spoken.indexLoaded && spoken.names && spoken.names.indexOf(nk) >= 0 && cfg.hiTemplate);
    var knownInv = !neutral && !!(ik && cfg.inviterKeys && cfg.inviterKeys.indexOf(ik) >= 0);
    /* ES ship: a Spanish link whose viewer name the Spanish bank
       covers takes the hi-clip path (below); anyone else gets the
       single Spanish fallback splice ("Hola." + that inviter's full
       Spanish line), or the generic Spanish splice. Cues are the
       es: sets measured on the delivered clips of each chain. */
    if (langES() && cfg.fbTemplateES) {
      var urlsES, keyES;
      /* ES name bank (9 Dec 2026): a covered viewer name takes the
         hi-clip path, mirroring English — "Hola, <Name>." from the
         Spanish bank (hook-es/hi/, indexed by hiIndexES incl.
         accented alias keys) + the inviter's full Spanish line
         without its greeting; anyone else keeps the fb splice.
         Silent skip throughout: no index, no coverage, or a clip
         error leaves the fb path exactly as shipped. */
      var coveredES = !neutral && !!(nk && spokenES.loaded && spokenES.names &&
        spokenES.names.indexOf(nk) >= 0 && cfg.hiTemplateES);
      if (coveredES && knownInv) {
        urlsES = [cfg.hiTemplateES.replace("{name}", encodeURIComponent(nk)),
          cfg.fullTemplateES.replace("{inviter}", encodeURIComponent(ik))];
        keyES = "full-" + ik;
      } else if (coveredES) {
        urlsES = [cfg.hiTemplateES.replace("{name}", encodeURIComponent(nk)),
          cfg.fullGenericES];
        keyES = "full-generic";
      } else if (knownInv) {
        urlsES = [cfg.fbTemplateES.replace("{inviter}", encodeURIComponent(ik))];
        keyES = "fb-" + ik;
      } else {
        urlsES = [cfg.fbGenericES];
        keyES = "fb-generic";
      }
      var cuesES = null;
      if (vis.cuesByKey) cuesES = vis.cuesByKey["es:" + keyES] || null;
      if (!cuesES) cuesES = vis.cues || [];
      return { urls: urlsES, cues: cuesES };
    }
    var urls = [], key;
    if (covered && knownInv) {
      urls = [cfg.hiTemplate.replace("{name}", encodeURIComponent(nk)),
        (ca ? cfg.fullTemplateCA : cfg.fullTemplate).replace("{inviter}", encodeURIComponent(ik))];
      key = ik;
    } else if (covered) {
      urls = [cfg.hiTemplate.replace("{name}", encodeURIComponent(nk)),
        ca ? cfg.fullGenericCA : cfg.fullGeneric];
      key = "generic";
    } else if (knownInv) {
      urls = [(ca ? cfg.fbTemplateCA : cfg.fbTemplate).replace("{inviter}", encodeURIComponent(ik))];
      key = "fb-" + ik;
    } else {
      urls = [ca ? cfg.fbGenericCA : cfg.fbGeneric];
      key = "fb-generic";
    }
    var cues = null;
    if (vis.cuesByKey) cues = vis.cuesByKey[(ca ? "ca:" : "") + key] || null;
    if (!cues) cues = vis.cues || [];
    return { urls: urls, cues: cues };
  }

  /* The statement stage: navy ground, extra-bold italic lines in the
     house system, one blue word per line, the spoken numbers lighting
     as they are spoken. Lines and cue times are manifest data
     (hook.visuals), measured from the shipped body render's own word
     timestamps — the stage is a pure function of the body clip's
     currentTime, so a leash-advanced or erroring body can only make
     the stage plainer, never wrong. */
  var hookStageEl = null, hookCueState = null, hookStackLines = {};
  function buildHookStage(h) {
    hookStageEl = $("hook-stage");
    if (!hookStageEl) return;
    hookStageEl.replaceChildren();
    hookStageEl.classList.remove("no-kicker");
    hookStackLines = {};
    var vis = h.visuals || {};
    hookStageEl.appendChild(el("div", "hook-kicker", vis.kicker || "THE WAY OUT"));
    var holder = el("div", "hook-lines");
    hookStageLines(vis).forEach(function (ln) {
      var d = el("div", "hook-line");
      d.id = "hook-line-" + ln.id;
      /* Parts group into ROWS: a part flagged `block` OPENS a new
         row and the parts after it join that row until the next
         `block`. (The first build put display:block on the flagged
         span itself, which split every step across two lines —
         WEALTH / SAVINGS / WEALTH / THINKING — and let the tall
         stack overflow the lines holder over the kicker.) */
      var blocks = 0, row = null;
      (ln.parts || []).forEach(function (pt) {
        if (pt.block) blocks++;
        if (!row || pt.block) { row = el("div", "hook-row"); d.appendChild(row); }
        var s = el("span", pt.blue ? "hook-blue" : null, pt.t);
        if (pt.hot) { s.classList.add("hook-num"); s.classList.add("hook-hot-" + pt.hot); }
        row.appendChild(s);
      });
      if (blocks >= 3) { d.classList.add("hook-line-stack"); hookStackLines[ln.id] = true; }
      if (ln.id === "stats") d.classList.add("hook-line-stats");
      if (ln.id === "interactive") d.classList.add("hook-line-interactive"); // B67: pure-cqw fit (player.css)
      holder.appendChild(d);
    });
    hookStageEl.appendChild(holder);
    hookCueState = { applied: {}, line: null };
  }
  function showHookLine(id) {
    if (!hookStageEl || !hookCueState || hookCueState.line === id) return;
    hookCueState.line = id;
    /* The steps stack owns the stage alone: the kicker clears as
       the stack comes in (and returns with the next statement). */
    hookStageEl.classList.toggle("no-kicker", !!hookStackLines[id]);
    var kids = hookStageEl.querySelectorAll(".hook-line");
    for (var i = 0; i < kids.length; i++) {
      kids[i].classList.toggle("on", kids[i].id === "hook-line-" + id);
    }
  }
  function hookCueTick(h, cueSet) {
    var vis = h.visuals || {};
    var cues = cueSet || [];
    var lines = hookStageLines(vis);
    var firstLine = lines && lines[0] ? lines[0].id : null;
    return function (t) {
      if (!hookCueState) return;
      if (firstLine && !hookCueState.line) showHookLine(firstLine);
      cues.forEach(function (c, i) {
        if (hookCueState.applied[i] || t < c.at) return;
        hookCueState.applied[i] = true;
        if (c.line) showHookLine(c.line);
        if (c.hot && hookStageEl) {
          var ss = hookStageEl.querySelectorAll(".hook-hot-" + c.hot);
          for (var j = 0; j < ss.length; j++) ss[j].classList.add("hot");
        }
      });
    };
  }
  function showHookStage(h) {
    buildHookStage(h);
    if (hookStageEl) hookStageEl.hidden = false;
    var vis = h.visuals || {};
    var lines = hookStageLines(vis);
    if (lines && lines[0]) showHookLine(lines[0].id);
  }
  function hideHookStage() {
    if (hookStageEl) { hookStageEl.hidden = true; hookStageEl.classList.remove("no-kicker"); }
    hookCueState = null;
  }

  function startHook() {
    var it = hookIt();
    if (!it) return false;
    /* The B41 pending pattern, from the first frame: until the card
       renders, every transport and trigger stands down. */
    S.fired[it.id] = true;
    S.pendingInteraction = it;
    closeSpeedMenu();
    closeSectionsMenu();
    fsExitForCard();
    pauseVideo();
    saveProgress();
    logEvent("interaction_shown", { interaction: it.id, section: "pre-s01" });
    showHookStage(it);
    var asm = hookChainUrls(it);
    playHookChain(asm.urls, hookCueTick(it, asm.cues), function () {
      /* Item 3: the chain is over — the transport goes back to
         Play (the card's own close starts the film from here). */
      setPlayUI(false);
      if (S.pendingInteraction === it) renderInteraction(it);
    });
    /* Item 3 fix (8 Dec 2026): while the hook is sounding the
       transport button must SAY so — pauseVideo() above left it
       reading "▶ Play" for a film that isn't playing. The
       btn-playpause handler's hook branch owns it from here. */
    setPlayUI(true);
    return true;
  }

  /* ---------------- interaction framework ---------------- */

  function fireInteraction(it) {
    S.fired[it.id] = true;
    /* B41 (30 Nov 2026): from this moment until the card renders, the
       interaction is PENDING. The lead-in window below can last up to
       ~9s with the overlay still hidden — and on a phone the section's
       tail can still deliver 'ended' after the pause (the exact
       behaviour the 27 Nov fix guarded once a card was OPEN), or the
       viewer can tap Play. Either used to run onEnded's safety net and
       advance the section UNDER the incoming card: the card rendered
       over the wrong section with the film playing beneath it, its
       close skipped a second section, and dismissing it lost the
       answer (Troy Quinn: I-01 answered 7s after s02 loaded, s02 gone
       in 15s, I-04 never recorded; Charlotte Hohenstein: voice-over
       running under her cards, s03 crossed in ~32s with no I-09).
       While an interaction is pending, onEnded / completeSection /
       checkTriggers / the transport all stand down — the pending
       card's own close drives the advance, exactly once. */
    S.pendingInteraction = it;
    /* B35: a card opening folds any open drop-up menu away. */
    closeSpeedMenu();
    closeSectionsMenu();
    /* B32: a question coming due in fullscreen exits fullscreen to
       show the card; the answer's proceed returns (fsRestoreAfterCard
       in closeCardAndProceed). Position is untouched by the swap. */
    fsExitForCard();
    pauseVideo();
    saveProgress();
    /* While a card is open NO section media may play or advance: the main
       video is paused above, and the preload element stays load-only —
       pause it explicitly so the invariant holds even if a future change
       ever starts it. */
    if (preloadVideo) { try { preloadVideo.pause(); } catch (e) { /* shim */ } }
    if (prevVideo) { try { prevVideo.pause(); } catch (e) { /* shim */ } }
    logEvent("interaction_shown", { interaction: it.id, section: currentSection().id });
    /* B31 spoken names: a named lead-in clip plays in this pause window
       first (the direct-address moment), then the card opens exactly as
       before. No clip for this viewer -> the card opens immediately;
       a clip that errors or stalls can never wedge the flow (the
       player's timeout always proceeds). This point is only reached in
       normal forward flow (checkTriggers / the onEnded safety net), so
       clips never fire when scrubbing into a point. */
    var leadType = SPOKEN_FOR_INTERACTION[it.id];
    var leadUrl = leadType ? spokenUrl(leadType) : null;
    /* B111 (staging, Dream Board batch): if the name index failed or
       the name is not banked, the Dream Board lead-in still speaks — a
       generic render of the same line without the name — instead of
       the card opening in silence (diagnosis 18 Dec 2026, cause 3). */
    if (!leadUrl && it.id === "I-10" && !langES()) leadUrl = "assets/audio/lead-dreamboard-generic.mp3";
    if (leadUrl) {
      playSpokenClip(leadUrl, function () { if (S.pendingInteraction === it) renderInteraction(it); });
      return;
    }
    renderInteraction(it);
  }

  function renderInteraction(it) {
    if (S.pendingInteraction === it) S.pendingInteraction = null;
    /* B41: a card opening means the film is paused — enforce it here
       as well, so no path can ever render a card over playing film
       audio (card narration and the film must never overlap). */
    pauseVideo();
    /* B67: pauseVideo()'s play-state update would raise the
       transport overlay — a card owns the stage from here, so the
       overlay stands down as the card renders. */
    hideTransport();
    var render = RENDERERS[it.type];
    if (!render) { completeSection(); return; }
    render(it);
  }

  /* B63.3 (Rob's own board mock, 5 Dec 2026, 22:01): while the
     Dream Board card is up, the player's bottom row becomes the
     board's own transport — a circular play/pause toggle, the
     subject selector pill, and the Menu pill — and the Speed
     control moves INTO the Menu panel (it has no row button in
     Rob's mock). Every element keeps its id and handler; the
     board toggle forwards its taps to the real Play/Pause button,
     so the B40/B41 stand-down semantics ride along untouched.
     Any other card — and the board closing — restores the B63.2
     film row exactly. */
  var boardModeObserver = null;
  function setBoardMode(on) {
    /* The test rigs' DOM shim has no document.body — the class
       only drives CSS, so its absence there is harmless. */
    var rootEl = document.body || document.documentElement;
    if (rootEl && rootEl.classList) rootEl.classList.toggle("board-mode", !!on);
    var speed = $("speed-control"), menu = $("transport-menu"),
        foot = null,
        toggle = $("menu-toggle"),
        boardPlay = $("btn-playpause-board"),
        pill = $("board-subject-pill");
    if (on) {
      if (speed && menu && speed.parentNode !== menu) menu.appendChild(speed);
      if (toggle) toggle.textContent = "Menu ☰";
      if (boardPlay) { boardPlay.hidden = false; boardPlay.textContent = (video && video.paused) ? "▶" : "❚❚"; }
      if (pill) pill.hidden = false;
      if (!boardModeObserver) {
        var ov = $("overlay");
        if (ov && window.MutationObserver) {
          boardModeObserver = new MutationObserver(function () {
            if (ov.hidden) setBoardMode(false);
          });
          boardModeObserver.observe(ov, { attributes: true, attributeFilter: ["hidden"] });
        }
      }
    } else {
      /* The footer lookup is guarded the same way: the b31 rig's
         document has no querySelector. */
      try { foot = document.querySelector(".player-controls"); } catch (e) { foot = null; }
      if (speed && foot && speed.parentNode !== foot) {
        var sec = $("sections-control");
        if (sec && sec.parentNode === foot) foot.insertBefore(speed, sec);
        else foot.appendChild(speed);
      }
      if (toggle) toggle.textContent = "☰ Menu";
      if (boardPlay) boardPlay.hidden = true;
      if (pill) pill.hidden = true;
    }
  }

  /* CALCFIX (6 Dec 2026): while the Royal Calculator card is up, the
     player screen carries .calc-open — on phone widths the CSS stands
     the progress header and the transport row down so the card takes
     nearly the whole screen (Rob filmed a viewer trapped in the old
     card's small inner scroll window). Self-cleaning exactly like
     setBoardMode: a MutationObserver on the overlay removes the
     class the moment the card closes, whichever exit the viewer
     took, so no close path has to remember it. */
  var calcModeObserver = null;
  function setCalcMode(on) {
    var sp = $("screen-player");
    if (sp && sp.classList) {
      if (on) sp.classList.add("calc-open"); else sp.classList.remove("calc-open");
    }
    if (on && !calcModeObserver) {
      var ov = $("overlay");
      if (ov && window.MutationObserver) {
        calcModeObserver = new MutationObserver(function () {
          if (ov.hidden) setCalcMode(false);
        });
        calcModeObserver.observe(ov, { attributes: true, attributeFilter: ["hidden"] });
      }
    }
  }

  function openCard(it) {
    setBoardMode(!!(it && it.type === "dreamboard"));
    setCalcMode(!!(it && it.type === "calculator"));
    var overlay = $("overlay");
    overlay.replaceChildren();
    overlay.hidden = false;
    /* B35: the wrap holds the escape row OUTSIDE the card element.
       Renderers that rebuild the card mid-flow (the calculator
       readback, the Dream Board's steps) used to wipe the 26 Nov
       rewatch link clean off those cards; in the wrap it survives
       every phase of every card. */
    var wrap = el("div", "card-wrap");
    overlay.appendChild(wrap);
    var card = el("div", "card");
    /* Backward escape (Rob, live test 26 Nov as a section-restart
       link; REPLACED 30 Nov 2026, B35): Rob reached the Royal
       Calculator, realized he had missed something just before it,
       and was stuck — the old link restarted the whole section, far
       more than he wanted. Every card now carries one clear Back
       button that lands a short way before the card's trigger. */
    var rwRow = el("div", "rewatch-row");
    var rw = el("button", "btn btn-ghost card-back-btn", tx("\u2190 Back \u2014 rewatch that part"));
    rw.addEventListener("click", function () { escapeCardBack(it); });
    rwRow.appendChild(rw);
    /* I-00 hook: there is no film before the hook to rewatch — the
       card carries no Back row (manifest noBack). Every other card
       is unchanged. */
    if (!it.noBack) wrap.appendChild(rwRow);
    wrap.appendChild(card);
    /* B40 (30 Nov 2026): the guaranteed-exit row — the second wrap-level
       row, BELOW the card. It starts hidden; the card-safety watcher
       (below) reveals it when a card has been up too long without
       advancing. Living in the wrap like the Back row, it can never be
       rebuilt away by a renderer, and it sits OUTSIDE the card's
       scrolling box, so it can never be clipped off the bottom edge
       the way the close cards' own proceed buttons were (the trap Rob
       hit twice on 30 Nov — see the B40 build log).
       B43 (30 Nov 2026): the row now carries TWO different controls,
       never shown at once. The big Continue is ONLY the answered-card
       proceed backstop (the answer is already recorded; it runs the
       card's own forward action). The small ghost "Skip this question"
       is the unanswered-card escape — a separate, clearly secondary
       control, because Rob filled in the calculator, tapped the old
       fallback Continue expecting it to ENTER his numbers, and it
       silently threw the interaction away (see the watcher comment). */
    var fbRow = el("div", "card-fallback-row");
    fbRow.hidden = true;
    var fb = el("button", "btn btn-primary btn-big card-fallback-btn", tx("Continue \u25B6"));
    fb.hidden = true;
    fb.addEventListener("click", function () { cardSafetyProceed(); });
    fbRow.appendChild(fb);
    var skipBtn = el("button", "btn btn-ghost small card-skip-btn", tx("Skip this question"));
    skipBtn.hidden = true;
    skipBtn.addEventListener("click", function () { cardSafetySkip(); });
    fbRow.appendChild(skipBtn);
    wrap.appendChild(fbRow);
    startCardSafety();
    return { overlay: overlay, card: card };
  }

  /* How far before the trigger the card escape lands the viewer:
     enough to re-hear the lead-in they missed, never before the
     section's start offset. For the boundary cards (belief, Jar
     lids, calculator, fork) the trigger sits at the section's end,
     so the escape lands 20 seconds before the end of the section;
     for the mid-section close cards it lands 20 seconds before
     their pause point (the first close card's point is earlier than
     that, so it lands at the section start). */
  var CARD_ESCAPE_BACK_SECONDS = 20;

  function cardTriggerPos(it) {
    if (!it.timing) return 0;
    var tm = timingFor(it);
    if (tm.mode === "at") return tm.atSeconds || 0;
    if (tm.mode === "endMinus") return Math.max(0, (video.duration || 0) - (tm.secondsBeforeEnd || 0));
    return 0;
  }

  function escapeCardBack(it) {
    stopNarration();
    $("overlay").hidden = true;
    $("overlay").replaceChildren();
    S.currentCard = null;
    /* Re-arm ONLY this card: when the film plays forward into its
       trigger again, the card re-asks — the B32 resume rule for an
       open card. Recorded answers, every other card's state, the
       watermarks and the saved progress are NOT touched, and the
       escape lands strictly BEFORE the trigger, so answering the
       card remains the only way past it on the first pass. */
    delete S.fired[it.id];
    var sec = currentSection();
    var target = Math.max(sectionStartOffset(sec), cardTriggerPos(it) - CARD_ESCAPE_BACK_SECONDS);
    try { video.currentTime = target; } catch (e) { /* shim */ }
    saveProgress();
    updateForwardBtn();
    playVideo();
    /* B32: leaving the card resumes the film — the fullscreen return
       applies the same as a proceed. */
    fsRestoreAfterCard();
  }

  /* Narration clips (per-interaction recorded audio, same-folder assets —
     the only media the player loads besides its own sections). One shared
     element; fully guarded so headless or no-audio environments skip it. */
  var narrationAudio = null, narrationToken = 0, narrationFailed = false;
  /* B111 (staging, Dream Board batch, 18 Dec 2026): iOS audio unlock.
     iPhone Safari can reject play() on a FRESH Audio element created
     long after the last user gesture — the board-open walkthrough
     chains its clips off 'ended' events minutes after the Begin tap,
     and could arrive in silence (diagnosis 18 Dec 2026, cause 2). The
     narration and spoken channels now each own ONE persistent element,
     primed with a silent clip on the first user gesture, and every
     play reuses it. */
  var narrationEl = null, spokenEl = null, auxPrimed = false;
  var SILENT_WAV = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=";
  function getNarrationEl() {
    if (!narrationEl) { try { narrationEl = new window.Audio(); narrationEl.preload = "auto"; } catch (e) { narrationEl = null; } }
    return narrationEl;
  }
  function getSpokenEl() {
    if (!spokenEl) { try { spokenEl = new window.Audio(); spokenEl.preload = "auto"; } catch (e) { spokenEl = null; } }
    return spokenEl;
  }
  function primeAuxAudio() {
    if (auxPrimed || typeof window.Audio !== "function") return;
    auxPrimed = true;
    [getNarrationEl(), getSpokenEl()].forEach(function (elm) {
      if (!elm) return;
      try {
        elm.src = SILENT_WAV;
        var pr = elm.play();
        var settle = function () { if (elm.getAttribute("src") === SILENT_WAV) { try { elm.pause(); } catch (e) { /* best effort */ } } };
        if (pr && pr.then) pr.then(settle); else settle();
      } catch (e) { /* priming is best-effort */ }
    });
  }
  if (typeof window !== "undefined" && window.addEventListener) {
    ["pointerdown", "touchend", "click"].forEach(function (ev) {
      window.addEventListener(ev, primeAuxAudio, { capture: true, passive: true });
    });
  }
  function playNarration(src) {
    /* AUDIO FOCUS: a narration clip takes the audio from every other
       auxiliary voice before it makes a sound. */
    stopSpokenAudio();
    stopDreamChain();
    stopNarration();
    if (!src || typeof window.Audio !== "function") return;
    try {
      var narrEl = getNarrationEl();
      if (!narrEl) { narrationAudio = null; narrationFailed = true; return; }
      try { narrEl.pause(); } catch (e) { /* already gone */ }
      narrEl.src = src;
      narrationAudio = narrEl;
      narrationToken++;
      narrationFailed = false;
      var clip = narrationAudio, clipToken = narrationToken;
      /* Failure of THIS clip (load error / rejected play()) is recorded
         so the auto-continue watcher can tell a clip that will never
         sound apart from one that is merely still loading — the two
         need opposite handling (proceed promptly vs keep waiting). */
      clip.addEventListener("error", function () {
        if (narrationAudio === clip && narrationToken === clipToken) narrationFailed = true;
      });
      var p = clip.play();
      if (p && p.catch) p.catch(function () {
        if (narrationAudio === clip && narrationToken === clipToken) narrationFailed = true;
      });
    } catch (e) { narrationAudio = null; narrationFailed = true; }
  }
  function stopNarration() {
    narrationToken++;
    narrationFailed = false;
    if (narrationAudio) {
      try { narrationAudio.pause(); } catch (e) { /* already gone */ }
      narrationAudio = null;
    }
  }

  /* The single stop for every player-owned voice that is not the film
     itself. playVideo() runs this before the film (re)starts, and each
     voice player runs the other voices' stops before it starts — so
     two voices can never sound at once, at the start or at any
     boundary. (Swap beats are the designed exception: there the film
     is MUTED under the clip, so only one voice is audible.) */
  function stopAuxAudio() {
    stopNarration();
    stopSpokenAudio();
    stopDreamChain();
    stopRecapSwapClip();
    stopBeliefSwapClip();
    stopHookChain();
    stopHookTiebackClip();
  }

  /* Play clips back-to-back (e.g. the calculator readback chain).
     A hop advances on 'ended' — and also on failure: a clip whose
     load errors or whose play() is rejected (autoplay policy) never
     fires 'ended', and before B71 the chain stalled on it for good,
     silently dropping every remaining paragraph. The failure paths
     mirror playSpokenClip: an 'error' listener for load failures
     plus a tick watchdog for rejections, which surface only as
     narrationFailed (set by playNarration's catch). */
  function playNarrationChain(srcs) {
    var list = (srcs || []).filter(Boolean);
    if (!list.length) return;
    playNarration(list[0]);
    if (list.length > 1 && narrationAudio) {
      var rest = list.slice(1);
      var a = narrationAudio, token = narrationToken;
      var advanced = false, timer = null;
      function owns() { return token === narrationToken && narrationAudio === a; }
      function advance() {
        if (advanced) return;
        advanced = true;
        if (timer) { clearTimeout(timer); timer = null; }
        /* A superseded clip's late 'ended' must not advance a chain
           that no longer owns the audio. */
        if (owns()) playNarrationChain(rest);
      }
      a.addEventListener("ended", advance, { once: true });
      a.addEventListener("error", function () { if (owns()) advance(); });
      var tick = function () {
        timer = null;
        if (advanced || !owns()) return;
        if (narrationFailed) { advance(); return; }
        timer = setTimeout(tick, 200);
        if (timer && typeof timer.unref === "function") timer.unref();
      };
      timer = setTimeout(tick, 200);
      if (timer && typeof timer.unref === "function") timer.unref();
    }
  }

  /* ---------------- spoken names (B31 workstream 2) ----------------
   * Pre-rendered narrator name clips live on the clips host (config:
   * manifest presentation.spokenNames {baseUrl, indexUrl}). On load the
   * player fetches the index async; when the viewer's first name is in
   * it, that name's clips are prefetched quietly in the background. The
   * clips play ONLY in player-owned pause windows — the welcome stitch
   * before Section 1, a lead-in before each interaction card, the recap
   * lead-in, the FAQ landing — never over film narration. SILENT SKIP
   * is the rule everywhere: name/inviter missing from the index, the
   * index fetch failing, or a clip erroring all leave the existing
   * flow byte-identical. */
  var SPOKEN_CLIP_TYPES = ["lead_belief", "lead_lids", "lead_calculator", "lead_dreamboard", "lead_recap", "lead_faq", "welcome_hi", "lead_board_open"];
  var SPOKEN_FOR_INTERACTION = { "I-01": "lead_belief", "I-04": "lead_lids", "I-09": "lead_calculator", "I-10": "lead_dreamboard" };
  /* STAGING-ONLY override (19 Dec 2026, aria-lead-fix): the shared clips
     bank still serves lead_belief / lead_faq / lead_recap in the original
     male voice — only lead_dreamboard was converted to Aria (14 Dec ship).
     For the names listed here, staging serves Aria re-renders from this
     player's own staging assets instead, so the shared bank (and therefore
     the live player) stays untouched. Remove once the bank itself is
     converted. KEEP THIS BLOCK in any staging player redeploy. */
  var SPOKEN_OVERRIDES = {
    "orrin/lead_belief": "clips/names/orrin/lead_belief.mp3",
    "orrin/lead_faq": "clips/names/orrin/lead_faq.mp3",
    "orrin/lead_recap": "clips/names/orrin/lead_recap.mp3"
  };
  var spoken = {
    indexLoaded: false, names: null, inviters: null,
    prefetched: [], played: [], faqPlayed: false
  };
  function spokenNameKey() {
    var n = (viewer.name || "").trim().toLowerCase();
    return n ? n.split(/\s+/)[0] : "";
  }
  function spokenInviterKey() {
    var d = refDisplay().trim().toLowerCase();
    return d ? d.split(/\s+/)[0] : "";
  }
  function spokenConfig() {
    return (S.manifest && S.manifest.presentation && S.manifest.presentation.spokenNames) || null;
  }
  function spokenUrl(kind) {
    if (!spoken.indexLoaded) return null;
    var cfg = spokenConfig();
    if (!cfg || !cfg.baseUrl) return null;
    var base = String(cfg.baseUrl).replace(/\/?$/, "/");
    if (kind === "welcome_sent") {
      var ik = spokenInviterKey();
      return (ik && spoken.inviters && spoken.inviters.indexOf(ik) >= 0)
        ? base + "inviters/" + encodeURIComponent(ik) + "/welcome_sent.mp3" : null;
    }
    /* ES skip (Kevin, 29 Dec 2026): the personalized name clips exist
       only in English — on a Spanish link they are skipped outright
       rather than spoken in English. The welcome pair above is not a
       name clip and keeps its established behavior. */
    if (langES() && (kind === "lead_belief" || kind === "lead_lids" || kind === "lead_calculator" ||
        kind === "lead_dreamboard" || kind === "lead_board_open" || kind === "lead_faq" ||
        kind === "lead_recap")) return null;
    var nk = spokenNameKey();
    if (!nk || !spoken.names || spoken.names.indexOf(nk) < 0) return null;
    var ovr = SPOKEN_OVERRIDES[nk + "/" + kind];
    if (ovr) return ovr;
    return base + "names/" + encodeURIComponent(nk) + "/" + kind + ".mp3";
  }
  function initSpokenNames() {
    var cfg = spokenConfig();
    if (!cfg || !cfg.indexUrl || typeof window.fetch !== "function") return;
    var p;
    try { p = window.fetch(cfg.indexUrl); } catch (e) { return; }
    if (!p || typeof p.then !== "function") return;
    p.then(function (r) {
      if (!r || !r.ok) throw new Error("spoken index http");
      return r.json();
    }).then(function (idx) {
      /* A response that isn't the clips index (wrong shape) is a
         silent skip, exactly like a failed fetch. */
      if (!idx || !Array.isArray(idx.names) || !Array.isArray(idx.inviters)) return;
      spoken.names = idx.names;
      spoken.inviters = idx.inviters;
      spoken.indexLoaded = true;
      prefetchSpoken();
    }).catch(function () { /* silent skip — no index, no spoken names */ });
  }
  /* ES name bank index (9 Dec 2026): the Spanish greeting bank has
     its own index (hook.spoken.hiIndexES) because it covers names
     the shared clips index does not (the Hispanic additions) and
     excludes index names the Spanish gate excepted. Fetched async
     at boot like the clips index; a failed or misshapen fetch is a
     silent skip — Spanish links then take the fb splice path. */
  var spokenES = { loaded: false, names: null };
  function initSpokenES() {
    var hk = (S.manifest && S.manifest.hook && S.manifest.hook.spoken) || null;
    if (!hk || !hk.hiIndexES || typeof window.fetch !== "function") return;
    var p;
    try { p = window.fetch(hk.hiIndexES); } catch (e) { return; }
    if (!p || typeof p.then !== "function") return;
    p.then(function (r) {
      if (!r || !r.ok) throw new Error("es index http");
      return r.json();
    }).then(function (idx) {
      if (!idx || !Array.isArray(idx.names)) return;
      spokenES.names = idx.names;
      spokenES.loaded = true;
    }).catch(function () { /* silent skip — no ES bank, fb path serves */ });
  }
  function prefetchSpoken() {
    var urls = [];
    SPOKEN_CLIP_TYPES.forEach(function (t) { var u = spokenUrl(t); if (u) urls.push(u); });
    var ws = spokenUrl("welcome_sent");
    if (ws) urls.push(ws);
    spoken.prefetched = urls;
    urls.forEach(function (u) {
      if (typeof window.Audio === "function") {
        try { var a = new window.Audio(); a.preload = "auto"; a.src = u; } catch (e) { /* prefetch is best-effort */ }
      }
    });
  }
  /* Play one spoken clip on its own element (never the narration
     element, so validations/chains are untouched). done() ALWAYS runs:
     on 'ended', on 'error', on a rejected play(), or after a hard
     timeout — a clip can never wedge the flow. */
  var spokenAudio = null, spokenTimer = null, spokenToken = 0;
  /* Stop the current spoken clip WITHOUT running its done callback:
     a superseded clip must neither advance the flow nor keep sounding. */
  function stopSpokenAudio() {
    spokenToken++;
    if (spokenTimer) { clearTimeout(spokenTimer); spokenTimer = null; }
    if (spokenAudio) {
      try { spokenAudio.pause(); } catch (e) { /* already gone */ }
      spokenAudio = null;
    }
  }
  function playSpokenClip(url, done) {
    /* AUDIO FOCUS: take the audio from the other auxiliary voices. */
    stopNarration();
    stopDreamChain();
    stopSpokenAudio();
    var token = ++spokenToken;
    var called = false;
    var readyTimer = null;
    function finishOnce() {
      if (called || token !== spokenToken) return;
      called = true;
      if (spokenTimer) { clearTimeout(spokenTimer); spokenTimer = null; }
      if (readyTimer) { clearTimeout(readyTimer); readyTimer = null; }
      /* THE 5 Dec FIX: whatever ends this clip — its own 'ended', an
         error, a rejected play(), or the anti-wedge watchdog — the
         clip is PAUSED before done() runs. The old code ran done()
         at a flat 2.5s while the clip kept playing: Rob's 4.8s
         welcome_sent was still talking when the film started, and
         the two voices stepped on each other. */
      if (spokenAudio) { try { spokenAudio.pause(); } catch (e) { /* already gone */ } spokenAudio = null; }
      if (done) done();
    }
    if (!url) { finishOnce(); return; }
    spoken.played.push(url);
    if (typeof window.Audio !== "function") { finishOnce(); return; }
    try {
      var a = getSpokenEl();
      if (!a) { finishOnce(); return; }
      try { a.pause(); } catch (e) { /* already gone */ }
      a.src = url;
      try { a.load(); } catch (e) { /* load is implicit on play */ }
      spokenAudio = a;
      var startedAt = Date.now();
      /* Anti-wedge watchdog, duration-aware (replaces the flat 2.5s
         hard timeout): a clip that has metadata gets its REAL
         duration + 2.5s of grace; a clip that never starts sounding
         (no progress after 2.5s) is cut; a 12s absolute cap backstops
         both. In every path finishOnce pauses the clip first, so the
         watchdog can shorten a clip but can never overlap one. */
      var tick = function () {
        if (called || token !== spokenToken) return;
        if (a.ended) { finishOnce(); return; }
        var elapsed = Date.now() - startedAt;
        var dur = (typeof a.duration === "number" && isFinite(a.duration) && a.duration > 0) ? a.duration : 0;
        if (dur) {
          if (elapsed >= dur * 1000 + 2500) { finishOnce(); return; }
        } else if (elapsed > 2500 && !(a.currentTime > 0) && !(a.readyState >= 2)) { finishOnce(); return; }
        /* B113 (staging, 19 Dec 2026): the 12s absolute cap below used
           to fire even when a duration was known — it cut any clip
           longer than ~9.5s at exactly 12s. Every bank clip is under
           that, so the cap never bound them; but the Dream Board
           opening now rides this element (B113) with a 13.9s
           introduction and a 31.9s how-to, and the cap truncated both
           mid-sentence on the verification drive. The cap now applies
           only when no duration is known (the wedge case it was
           written for); a clip with a known duration is bounded by its
           own duration + grace above, which is the same bound every
           existing bank clip already effectively had. */
        if (!dur && elapsed >= 12000) { finishOnce(); return; }
        spokenTimer = setTimeout(tick, 250);
        if (spokenTimer && typeof spokenTimer.unref === "function") spokenTimer.unref();
      };
      /* B116 (20 Dec 2026): play() is called only once the clip is
         genuinely ready to sound. The old code called play() in the
         same tick as src+load: on a cold load (Rob's first Dream
         Board watch, 20 Dec) the data was not there, play() stalled
         or was cut short, the watchdog above read the stall as a
         dead clip and the sequence silently advanced — the name
         sentence and the introduction were lost whole and the first
         watch heard nothing until the how-to was already underway;
         the second watch, every clip cached, played perfectly. Now
         the watchdog starts counting only when playback actually
         begins, and the chain waits for 'canplay' (readyState >= 3)
         first — the wait holds on the current frame/card, per Rob's
         buffer-over-drag ruling. The wait is capped at 12s: after
         that play() is attempted anyway, so a truly dead clip still
         cannot wedge the flow. A load error finishes the clip at
         once, as before. */
      a.addEventListener("ended", finishOnce);
      a.addEventListener("error", finishOnce);
      var playBegun = false;
      function beginPlay() {
        if (playBegun || called || token !== spokenToken) return;
        playBegun = true;
        if (readyTimer) { clearTimeout(readyTimer); readyTimer = null; }
        startedAt = Date.now();
        spokenTimer = setTimeout(tick, 250);
        if (spokenTimer && typeof spokenTimer.unref === "function") spokenTimer.unref();
        var p = a.play();
        if (p && p.catch) p.catch(function () { finishOnce(); });
      }
      if (a.readyState >= 3) beginPlay();
      else {
        readyTimer = setTimeout(beginPlay, 12000);
        if (readyTimer && typeof readyTimer.unref === "function") readyTimer.unref();
        a.addEventListener("canplay", function () { beginPlay(); });
      }
    } catch (e) { finishOnce(); }
  }
  function playSpokenChain(urls, done) {
    var list = (urls || []).filter(Boolean);
    if (!list.length) { if (done) done(); return; }
    playSpokenClip(list[0], function () { playSpokenChain(list.slice(1), done); });
  }

  /* ---------------- close play-over cover + generic line swap (B31 workstream 4) ----------------
   * Spec: hidden_files/close-coverage-audit-20261128.md. Section 7
   * starts at film 1063.343, so s07-local = film - 1063.343.
   * (a) PLAY-OVER COVER: from local 38.2 (the baked F-150 card) to 82.7,
   * a viewer WITH Dream Board picks sees their OWN board mosaic
   * covering the film while it plays underneath (audio uninterrupted)
   * — no F-150, no demo lake house. It lifts at 82.7 on its own. No
   * picks -> no cover, film untouched. (B52, 2 Dec 2026: the window
   * used to end at the I-13 pause card and begin only after that card
   * auto-resumed; Rob retired the recap stop-cards, so the cover now
   * spans the whole window over continuously playing film.)
   * (b) GENERIC SPOKEN SWAP (ALL viewers): the film's spoken sentence
   * naming the generic picks is muted out (window local
   * 40.457-43.657) and the rendered generic line plays at local
   * ~40.607 instead.
   * Combined-pass remap (2 Dec 2026): the cover start, the swap window
   * and the zoom beats below shift -0.30 (the s07 cut at 6.95); the
   * cover end holds 82.7 per the ship log's passage-end derivation
   * (old passage end ~82.4, -0.30 for the cut, +0.60 for the pivot
   * replace inside the passage). Film-absolute figures in the B31
   * spec reference the pre-combined-pass section start.
   * Lines-restored remap (3 Dec 2026): the restored pivot line adds
   * +0.597 inside the passage, so the cover end (and the final zoom
   * until) move 82.7 -> 83.3; cover start and swap window unchanged.
   * Boundary re-split ship (3 Dec 2026, later): s07's head 0-0.50
   * ("you.") moved into s06's tail, so EVERY s07 window shifts -0.50:
   * cover 37.7-82.8, swap 39.957-43.157 (clip at 40.107), zooms
   * 40.4 / 42.4 / 45.6 / 82.8. */
  var CLOSE_COVER_START = 37.7, CLOSE_COVER_END = 82.8;
  var CLOSE_SWAP = {
    muteStart: 39.957, clipAt: 40.107, muteEnd: 43.157,
    src: "assets/audio/close-dreamline-generic.mp3"
  };
  var closeCoverEl = null, closeCoverActive = false, closeCoverDismissed = false;
  var closeSwap = { active: false, clipPlayed: false, done: false, prevMuted: false, dreamChain: false };

  /* Dream-name spoken validation (final-pass wiring, 5 Dec 2026): when
     the viewer has Dream Board picks, the s07 dream line is ASSEMBLED
     from the dream-name bank (manifest I-10 dreamNameClips) — frag-head
     + the viewer's ride clip + frag-mid + their home clip (or the
     single-pick / fallback assemblies in the bank index) — instead of
     the generic swap clip. The chain advances on each clip's own
     'ended' event, so the line runs at the clips' REAL durations
     (loaded metadata, never a fixed window): the film stays muted
     until the assembled line actually finishes, with a 9s anti-wedge
     cap. No picks (or no bank config) -> the generic line, unchanged. */
  function boardPickId(catId) {
    var b = (S.answers.dream_board && S.answers.dream_board.board) || {};
    var e = b[catId];
    if (!e || !e.photo) return null;
    return String(e.photo).split("/").pop().replace(/\.[^.]+$/, "");
  }
  function dreamNameChainUrls() {
    var it10 = findInteractionById("I-10");
    var cfg = it10 && it10.dreamNameClips;
    if (!cfg || !cfg.base) return null;
    var ride = boardPickId("ride"), home = boardPickId("home");
    if (!ride && !home) return null;
    var urls = [cfg.base + cfg.fragHead];
    if (ride && home) {
      urls.push(cfg.base + cfg.rideClipTemplate.replace("{pickId}", ride));
      urls.push(cfg.base + cfg.fragMid);
      urls.push(cfg.base + cfg.homeClipTemplate.replace("{pickId}", home));
    } else if (ride) {
      urls.push(cfg.base + cfg.rideClipTemplate.replace("{pickId}", ride));
      urls.push(cfg.base + cfg.fragTail);
    } else {
      urls.push(cfg.base + cfg.homeMidClipTemplate.replace("{pickId}", home));
      urls.push(cfg.base + cfg.fragTail);
    }
    return urls;
  }
  var dreamChainAudio = null, dreamChainState = null;
  /* Stop the dream-name chain WITHOUT running its done callback. */
  function stopDreamChain() {
    var st = dreamChainState;
    dreamChainState = null;
    if (st) st.cancel();
    if (dreamChainAudio) {
      try { dreamChainAudio.pause(); } catch (e) { /* already gone */ }
      dreamChainAudio = null;
    }
  }
  function playDreamChain(urls, done) {
    /* AUDIO FOCUS: take the audio from the other auxiliary voices. */
    stopNarration();
    stopSpokenAudio();
    stopDreamChain();
    var state = { finished: false, cap: null, leash: null, cancel: null };
    dreamChainState = state;
    function clearTimers() {
      if (state.cap) { clearTimeout(state.cap); state.cap = null; }
      if (state.leash) { clearTimeout(state.leash); state.leash = null; }
    }
    state.cancel = function () {
      if (state.finished) return;
      state.finished = true;
      clearTimers();
      if (dreamChainAudio) { try { dreamChainAudio.pause(); } catch (e) { /* already gone */ } dreamChainAudio = null; }
    };
    function finishOnce() {
      if (state.finished) return; state.finished = true;
      clearTimers();
      /* Pause before done(): the old cap path released the film's
         audio while a wedged clip could keep sounding. */
      if (dreamChainAudio) { try { dreamChainAudio.pause(); } catch (e) { /* already gone */ } dreamChainAudio = null; }
      if (dreamChainState === state) dreamChainState = null;
      if (done) done();
    }
    state.cap = setTimeout(finishOnce, 9000);
    if (state.cap && typeof state.cap.unref === "function") state.cap.unref();
    function step(list) {
      if (state.finished) return;
      if (!list.length) { finishOnce(); return; }
      if (typeof window.Audio !== "function") { finishOnce(); return; }
      try {
        var a = new window.Audio(list[0]);
        dreamChainAudio = a;
        /* Anti-wedge leash per clip: its REAL loaded duration + 2.5s
           once metadata is known; 6.5s before that (the longest bank
           clip is ~3.3s). Progression itself is by 'ended'. A leash
           advance PAUSES the current clip first — advancing may cut
           a clip, but may never overlap the next one onto it. */
        var advanced = false;
        var advance = function () {
          if (state.finished || advanced) return;
          advanced = true;
          if (state.leash) { clearTimeout(state.leash); state.leash = null; }
          if (dreamChainAudio === a) { try { a.pause(); } catch (e) { /* already gone */ } dreamChainAudio = null; }
          step(list.slice(1));
        };
        state.leash = setTimeout(advance, 6500);
        if (state.leash && typeof state.leash.unref === "function") state.leash.unref();
        a.addEventListener("loadedmetadata", function () {
          if (a.duration && isFinite(a.duration)) {
            if (state.leash) clearTimeout(state.leash);
            state.leash = setTimeout(advance, a.duration * 1000 + 2500);
            if (state.leash && typeof state.leash.unref === "function") state.leash.unref();
          }
        });
        a.addEventListener("ended", function () { if (advanced) return; advanced = true; if (state.leash) { clearTimeout(state.leash); state.leash = null; } step(list.slice(1)); });
        a.addEventListener("error", advance);
        var p = a.play();
        if (p && p.catch) p.catch(advance);
      } catch (e) { step(list.slice(1)); }
    }
    step((urls || []).slice());
  }
  function preloadDreamChain() {
    var urls = dreamNameChainUrls();
    if (!urls || typeof window.Audio !== "function") return;
    urls.forEach(function (u) {
      try { var a = new window.Audio(); a.preload = "auto"; a.src = u; } catch (e) { /* best-effort */ }
    });
  }

  function findInteractionById(id) {
    var found = null;
    (S.manifest.sections || []).forEach(function (sec) {
      (sec.interactions || []).forEach(function (x) { if (x.id === id) found = x; });
    });
    return found;
  }
  function viewerHasBoardPicks() {
    var board = (S.answers.dream_board && S.answers.dream_board.board) || null;
    if (!board) return false;
    for (var k in board) {
      var e = board[k];
      if (e && (e.photo || e.upload || e.text)) return true;
    }
    return false;
  }
  function buildCloseCover() {
    if (!closeCoverEl) return;
    closeCoverEl.replaceChildren();
    /* B52 (2 Dec 2026): the heading strings live in the manifest's
       top-level closeCover block — they used to ride the I-13
       closeBoard interaction, which Rob retired today (see the B52
       note at the renderers). The defaults below are the same strings,
       so a manifest missing the block degrades to the anonymous form
       exactly as before. */
    var cc = (S.manifest && S.manifest.closeCover) || {};
    closeCoverEl.appendChild(el("div", "card-kicker", cc.kicker || "YOUR DREAM BOARD"));
    closeCoverEl.appendChild(el("div", "card-title",
      viewer.name && cc.headingNamed ? cc.headingNamed.replace("{name}", viewer.name) : (cc.headingAnon || "Your board.")));
    var board = (S.answers.dream_board && S.answers.dream_board.board) || {};
    var collage = savedCollageEl(board);
    if (collage) closeCoverEl.appendChild(collage);
    /* B40 (Rob, 30 Nov 2026): the cover's KEEP GOING button is GONE —
       Rob identified this surface as the board recap card and had
       already ruled the button removed. The cover is a pure picture
       swap with no tap target: it rises at the dream-passage start,
       covers the passage while the film plays underneath, and lifts
       at the passage's end on its own. (B52: since the I-13 pause
       card's removal, nothing precedes it — the cover IS the board
       surface in this window.) */
  }
  function hideCloseCover() {
    closeCoverActive = false;
    closeCoverPhase = null;
    if (closeCoverEl) {
      closeCoverEl.hidden = true;
      var col = closeCoverEl.querySelector(".board-collage");
      if (col) col.style.transform = "";
    }
  }

  /* B40 DREAM PASSAGE (Rob's new design, 30 Nov 2026 — supersedes the
     B31 flat mosaic for the s07 window): the cover is a camera. It
     opens on the viewer's full board, ZOOMS to their RIDE pick for
     the car beat, pans to their HOME pick for the home beat, then
     settles back to the full board for the rest of the window. Beats
     measured from the film itself (ASR + frame-diff, s07-local;
     combined-pass remapped -0.30, 2 Dec 2026): the baked F-150 shot
     sits ~40.95–42.95, the lake-house shot ~42.95–46.2, and the
     spoken beats land at ~40.6 (car) / ~42.5 (home); the zooms start
     just ahead of each shot so the camera settles as the beat
     lands. A category with NO pick holds the full board — a
     demo/stock image never stands in for a pick. */
  var CLOSE_ZOOM = [
    { until: 40.4, phase: "board" },
    { until: 42.4, phase: "ride" },
    { until: 45.6, phase: "home" },
    { until: 82.8, phase: "board" }
  ];
  var closeCoverPhase = null;
  function coverPhaseAt(ct) {
    for (var i = 0; i < CLOSE_ZOOM.length; i++) if (ct < CLOSE_ZOOM[i].until) return CLOSE_ZOOM[i].phase;
    return "board";
  }
  function applyCoverZoom(phase) {
    if (!closeCoverEl || closeCoverEl.hidden) return;
    var collage = closeCoverEl.querySelector(".board-collage");
    if (!collage) return;
    var target = null;
    if (phase === "ride" || phase === "home") {
      var kids = collage.children || [];
      for (var i = 0; i < kids.length; i++) {
        var d = kids[i].dataset || {};
        if (d.cat === phase && d.pick) { target = kids[i]; break; }
      }
    }
    if (!target || !target.offsetWidth || !collage.offsetWidth) { collage.style.transform = ""; return; }
    var W = collage.offsetWidth, H = collage.offsetHeight;
    var tw = target.offsetWidth, th = target.offsetHeight;
    var cx = target.offsetLeft + tw / 2, cy = target.offsetTop + th / 2;
    var k = Math.min(W / tw, H / th) * 0.94;
    if (!(k > 1.12)) { collage.style.transform = ""; return; }
    if (k > 3.2) k = 3.2;
    collage.style.transform = "translate(" + (W / 2 - cx * k) + "px," + (H / 2 - cy * k) + "px) scale(" + k + ")";
  }
  function syncCloseCover() {
    if (!closeCoverEl || !video || !S.manifest) return;
    var sec = currentSection();
    var playerUp = $("screen-player") && !$("screen-player").hidden;
    if (video.currentTime < CLOSE_COVER_START) closeCoverDismissed = false;
    /* S07 V6.1.1 (6 Dec 2026): the cover is retired in s07. The
       v6.1 spec gates it off 37.53-82.38 — the stretch the film's
       new directed beats (answers roll, board focus, flash) now
       own — and the cover's whole window (37.7-82.8) sits inside
       that stretch; the film cuts to the desk cutaway at 82.38, so
       the cover has no window left to serve. */
    var coverRetired = sec && sec.id === "s07" && video.currentTime >= 37.53;
    var inWindow = !!(sec && sec.id === "s07" && playerUp && !S.finished && $("overlay").hidden
      && video.currentTime >= CLOSE_COVER_START && video.currentTime < CLOSE_COVER_END && !coverRetired);
    if (inWindow && !closeCoverDismissed && viewerHasBoardPicks()) {
      if (!closeCoverActive) { buildCloseCover(); closeCoverActive = true; closeCoverEl.hidden = false; closeCoverPhase = null; }
      var phase = coverPhaseAt(video.currentTime);
      if (phase !== closeCoverPhase) { closeCoverPhase = phase; applyCoverZoom(phase); }
    } else if (closeCoverActive) {
      hideCloseCover();
    }
  }
  function restoreFilmAudio() {
    if (closeSwap.active && video) {
      try { video.muted = closeSwap.prevMuted; } catch (e) { /* shim */ }
    }
    closeSwap.active = false;
  }
  function syncCloseSwap() {
    if (!video || !S.manifest) return;
    var sec = currentSection();
    if (!sec || sec.id !== "s07") { restoreFilmAudio(); return; }
    /* S07 V6.1.1 (6 Dec 2026): the dreamline swap is retired in
       s07. Its mute window (39.957-43.157) sits inside the stretch
       the v6.1 film's directed beats own: the film speaks its own
       answers-roll narration there ("Every answer was a small
       decision..."), and the pick line the swap used to
       personalize is now spoken by the film itself at 29.58-31.96.
       Muting the film here would bury its narration under a
       redundant line, so the film's audio plays through untouched.
       The machinery below stays in place, unreached. */
    restoreFilmAudio();
    return;
    var ct = video.currentTime;
    if (ct < CLOSE_SWAP.muteStart - 1) {
      /* Scrubbed back before the window: re-arm and never stay muted. */
      closeSwap.done = false;
      closeSwap.clipPlayed = false;
      closeSwap.dreamChain = false;
      restoreFilmAudio();
      return;
    }
    if (ct >= CLOSE_SWAP.muteStart && ct < CLOSE_SWAP.muteEnd && !closeSwap.done) {
      if (!closeSwap.active) { closeSwap.prevMuted = !!video.muted; closeSwap.active = true; }
      try { video.muted = true; } catch (e) { /* shim */ }
      if (!closeSwap.clipPlayed && ct >= CLOSE_SWAP.clipAt) {
        closeSwap.clipPlayed = true;
        /* With board picks, the assembled dream-name line replaces the
           generic clip; the mute then holds until the CHAIN ends (its
           real duration), not until the generic window's end. */
        var chain = dreamNameChainUrls();
        if (chain) {
          closeSwap.dreamChain = true;
          playDreamChain(chain, function () {
            if (closeSwap.active) { restoreFilmAudio(); closeSwap.done = true; closeSwap.dreamChain = false; }
          });
        } else {
          playNarration(CLOSE_SWAP.src);
        }
      }
    } else if (ct >= CLOSE_SWAP.muteEnd && closeSwap.active && !closeSwap.dreamChain) {
      restoreFilmAudio();
      closeSwap.done = true;
    } else if (ct >= CLOSE_SWAP.muteEnd + 9 && closeSwap.active && closeSwap.dreamChain) {
      /* Anti-wedge: a dream chain that somehow never signalled its end
         can hold the mute at most ~9s past the generic window. */
      restoreFilmAudio();
      closeSwap.done = true;
      closeSwap.dreamChain = false;
    }
  }

  /* ---------------- s03 sender-line swap (final-pass wiring, 5 Dec 2026) ----
     Manifest-driven (personalization.senderSwap): at the sender-line
     window in s03 the film mutes and the sender-name clip for the
     link's ?ref= plays between the baked sentence stems. The window is
     PROVISIONAL data — the block ships active:false, and finalizing is
     a data-only change (window + active) once the timings map lands.
     A ref with no clip leaves the film audio untouched at muteEnd;
     the mechanism can never mute into silence past its window. */
  var senderSwap = { active: false, done: false, clipPlayed: false, prevMuted: false };
  function senderSwapCfg() {
    var p = S.manifest && S.manifest.personalization && S.manifest.personalization.senderSwap;
    if (!(p && p.active && p.window)) return null;
    /* ES ship: the Spanish S03 bakes "Rob" too («Es por eso que Rob
       te envió este enlace»); on a Spanish link the swap runs on the
       ES window with the Spanish generic clip, and there are no
       Spanish name clips, so every non-baked ref takes the generic
       line — the English mechanism, mirrored. */
    if (langES() && p.esWindow && p.genericClipES) {
      return { active: true, section: p.section, bakedRef: p.bakedRef,
               window: p.esWindow, genericWindow: p.esWindow,
               genericClip: p.genericClipES, clipBase: p.clipBase,
               nameRefs: [], clipTemplate: p.clipTemplate };
    }
    return p;
  }
  function restoreSenderAudio() {
    if (senderSwap.active && video) {
      try { video.muted = senderSwap.prevMuted; } catch (e) { /* shim */ }
    }
    senderSwap.active = false;
  }
  /* Sender-swap plan (CORRECTED 5 Dec 2026, ASR of s03-final): the film
     BAKES "Rob" ("That's why Rob sent you this link.", Rob at
     104.84-105.20). ref = the baked name -> NO swap. A ref listed in
     cfg.nameRefs swaps ONLY the word "Rob" (cfg.window, 104.82-105.22)
     with its Aria name clip; the clip plays on its own element, so a
     slight overrun finishes over the resumed film audio — never
     truncated, and the mute never touches "why" or "sent". Any other
     ref uses the generic full-line Aria clip over cfg.genericWindow
     (104.04-106.08) when that clip exists; otherwise NO swap — the
     film audio is left untouched. */
  function senderSwapPlan(cfg) {
    var ref = spokenInviterKey();
    if (ref && cfg.bakedRef && ref === cfg.bakedRef) return null;
    if (ref && cfg.nameRefs && cfg.nameRefs.indexOf(ref) >= 0 && cfg.window) {
      return { window: cfg.window, url: cfg.clipBase + cfg.clipTemplate.replace("{ref}", ref) };
    }
    if (cfg.genericClip && cfg.genericWindow) {
      return { window: cfg.genericWindow, url: cfg.clipBase + cfg.genericClip };
    }
    return null;
  }

  function syncSenderSwap() {
    var cfg = senderSwapCfg();
    if (!cfg || !video || !S.manifest) { restoreSenderAudio(); return; }
    var sec = currentSection();
    if (!sec || sec.id !== (cfg.section || "s03")) { restoreSenderAudio(); return; }
    var plan = senderSwapPlan(cfg);
    if (!plan) { restoreSenderAudio(); return; }
    var ct = video.currentTime, w = plan.window;
    if (ct < w.muteStart - 1) {
      senderSwap.done = false;
      senderSwap.clipPlayed = false;
      restoreSenderAudio();
      return;
    }
    if (ct >= w.muteStart && ct < w.muteEnd && !senderSwap.done) {
      if (!senderSwap.active) { senderSwap.prevMuted = !!video.muted; senderSwap.active = true; }
      try { video.muted = true; } catch (e) { /* shim */ }
      if (!senderSwap.clipPlayed && ct >= w.clipAt) {
        senderSwap.clipPlayed = true;
        if (plan.url) playSpokenClip(plan.url, null);
      }
    } else if (ct >= w.muteEnd && senderSwap.active) {
      restoreSenderAudio();
      senderSwap.done = true;
    }
  }

  /* ---------------- s07 recap LOW-RESULT swap (Rob, 6 Dec 2026, late) ----
     Manifest-driven (personalization.recapSwap): for a viewer whose
     calculator branch is "low" (calculatorBranch(): top-rate result
     under $30/mo — Dawson's $5 + $5 test case), the film's s07 recap
     block ("Hold on to that number. / In about a minute, I'm going to
     set it right next to the price of starting. / Watch which one's
     bigger. / The average member gets back $52.80 a month in perks.",
     s07-local 18.86-28.62 in the shipped film) is a losing frame: the
     price dwarfs a tiny number by design. Rob's variant (dictated
     23:22, purpose-and-profit framing) replaces it. The variant runs
     ~26s against the block's ~10s, so a mute-window swap cannot hold
     it — the film PAUSES at startAt (18.78, just before "Hold"), the
     clip plays over the held reveal card (the viewer's own number,
     REWARDS label and, for this branch, the "THAT'S WHERE YOU START"
     line are all on screen), and on the clip's end the film seeks to
     resumeAt (28.70) and resumes, landing on the silent "THAT'S NOT
     THE ONLY THING YOU SHOWED US" card and the pick line at 29.80.
     Nothing is buried and no film timing shifts. Standard and skipped
     paths never arm it. A viewer action that stops the clip (Play tap
     -> playVideo -> stopAuxAudio) aborts the swap quietly and the
     film's own block plays — viewer intent wins. */
  var recapSwap = { active: false, done: false, clipPlayed: false, finishing: false, preloaded: false, el: null, elSrc: null, elReady: false, elFailed: false, phase: null, holdSince: 0 };
  var recapAudio = null, recapToken = 0, recapTimer = null;
  function recapSwapCfg() {
    var p = S.manifest && S.manifest.personalization && S.manifest.personalization.recapSwap;
    return (p && p.active && p.src) ? p : null;
  }
  function recapSwapEligible() {
    var mo = calcResultMonthly();
    return mo != null && calculatorBranch(mo) === "low";
  }
  function stopRecapSwapClip() {
    recapToken++;
    if (recapTimer) { clearTimeout(recapTimer); recapTimer = null; }
    if (recapAudio) {
      try { recapAudio.pause(); } catch (e) { /* already gone */ }
      recapAudio = null;
    }
  }
  function preloadRecapSwap() {
    if (s07VariantEngaged()) return; // variant films: no swap clips exist in the recap path
    var cfg = recapSwapCfg();
    if (!cfg || recapSwap.preloaded || typeof window.Audio !== "function") return;
    if (!recapSwapEligible()) return;
    recapSwap.preloaded = true;
    /* Recap-reliability fix (17 Dec 2026): KEEP the element (the
       cycle-3 belief pattern). The old preload discarded it, so the
       play-time element started cold at fire time — and this swap
       had no gate at all, so a cold failure silently deleted the
       film's whole 9.9s recap block. The kept element is the one
       playRecapSwapClip reuses, and its readiness is what the fire
       gate in syncRecapSwap checks. */
    try {
      var a = new window.Audio();
      a.preload = "auto";
      a.src = cfg.src;
      if (a.load) a.load();
      recapSwap.el = a;
      recapSwap.elSrc = cfg.src;
      recapSwap.elReady = false;
      recapSwap.elFailed = false;
      a.addEventListener("canplaythrough", function () { recapSwap.elReady = true; });
      a.addEventListener("error", function () { recapSwap.elFailed = true; });
    } catch (e) { /* best-effort */ }
  }
  function recapClipReady() {
    /* Has the recap clip proven it can speak — data buffered on the
       kept element? The belief gate's rule, shared shape. */
    var a = recapSwap.el;
    if (!a || recapSwap.elFailed) return false;
    if (recapSwap.elReady) return true;
    try { return a.readyState >= 3 || (a.readyState >= 2 && a.duration > 0); } catch (e) { return false; }
  }
  function finishRecapSwap() {
    /* Clip over (or unrecoverable): land past the block and resume. */
    var cfg = recapSwapCfg();
    if (!cfg) { recapSwap.active = false; return; }
    recapSwap.finishing = true;
    stopRecapSwapClip();
    recapSwap.active = false;
    recapSwap.done = true;
    recapSwap.finishing = false;
    try {
      if (video && video.currentTime < cfg.resumeAt) {
        /* S07 GLITCH FIX (8 Dec 2026): the seek guard clamps any seek
           past its watermark back to the watermark, and the watermark
           here is still startAt — so the swap's own landing seek was
           yanked straight back to startAt and the block the clip
           replaced played anyway (live viewer report: Section 7
           "glitching, skipping all over"). Raise the watermark to
           the landing point first — the same pattern startResumed
           and jumpToSection already use for legitimate jumps. */
        var g = activeSeek();
        if (g) { if (g.max < cfg.resumeAt) g.max = cfg.resumeAt; g.lastCT = cfg.resumeAt; }
        video.currentTime = cfg.resumeAt;
      }
    } catch (e) { /* shim */ }
    /* Recap-reliability fix: re-baseline the picture-presence
       tracker on the landing (the pf analogue of the chips'
       chipStrictFrom) — a swap landing is a presented-frame-lag
       moment by construction, and the D4 ladder must measure from
       the landing frame, not from the held frame behind it. */
    pfNote(cfg.resumeAt); pfTicks = 0; pfStep = 0;
    playVideo();
  }
  function abortRecapSwap() {
    /* The clip was stopped from outside (viewer intent) while the
       film is already playing: the film's own block owns the moment;
       never re-fire. */
    stopRecapSwapClip();
    recapSwap.active = false;
    recapSwap.done = true;
  }
  function fallbackRecapSwap() {
    /* Recap-reliability fix (17 Dec 2026): the clip could not
       speak — rejected play(), an error, or no currentTime
       advance. The film's own block owns the moment: release the
       pause and play the film THROUGH its block from the pause
       point. Never seek: a failed swap degrades to the film, it
       does not delete the block. */
    stopRecapSwapClip();
    recapSwap.active = false;
    recapSwap.done = true;
    recapSwap.phase = null;
    playVideo();
  }
  function cancelRecapSwap() {
    /* Section changed under the swap: stop the clip, drop the hold.
       The incoming section's own load path owns playback from here. */
    stopRecapSwapClip();
    recapSwap.active = false;
    recapSwap.done = false;
    recapSwap.clipPlayed = false;
    recapSwap.phase = null;
  }
  function playRecapSwapClip(cfg) {
    /* AUDIO FOCUS: take the audio from every other auxiliary voice. */
    stopNarration();
    stopSpokenAudio();
    stopDreamChain();
    stopRecapSwapClip();
    var token = ++recapToken;
    var called = false;
    /* Recap-reliability fix (17 Dec 2026): success is decided by
       EVIDENCE, not by events (the belief swap's rule, applied here
       as the diagnosis directed). The clip counts as speaking only
       when its currentTime actually advances (sampled every
       ~150ms); any failure before that — a rejected play(), an
       error, or a silent accept — falls back to the film's own
       block via fallbackRecapSwap. The seek in finishRecapSwap is
       reachable only from the `ended` of a clip that demonstrably
       spoke, or from the duration watchdog behind such a clip. */
    var spoke = false;
    function finishOnce() {
      if (called || token !== recapToken) return;
      called = true;
      finishRecapSwap();
    }
    function fallbackOnce() {
      if (called || token !== recapToken) return;
      called = true;
      fallbackRecapSwap();
    }
    recapSwap.clipPlayed = true;
    if (typeof window.Audio !== "function") { fallbackOnce(); return; }
    try {
      /* Kept-element reuse: the preloaded element's buffered data
         is what the fire gate certified. */
      var a = (recapSwap.el && recapSwap.elSrc === cfg.src) ? recapSwap.el : new window.Audio(cfg.src);
      try { a.currentTime = 0; } catch (e) { /* not seekable yet */ }
      recapAudio = a;
      var startedAt = Date.now();
      var startCT = 0;
      try { startCT = a.currentTime || 0; } catch (e) { /* shim */ }
      var tick = function () {
        if (called || token !== recapToken) return;
        if (a.ended) { if (spoke) finishOnce(); else fallbackOnce(); return; }
        if (!spoke) {
          try { if (a.currentTime > startCT + 0.02) spoke = true; } catch (e) { /* shim */ }
        }
        var elapsed = Date.now() - startedAt;
        if (!spoke) {
          /* Speak-evidence deadline: five ~150ms samples with no
             advance is a clip that will never speak on this phone. */
          if (elapsed >= 750) { fallbackOnce(); return; }
        } else {
          /* Duration-aware watchdog behind a speaking clip: real
             duration + 2.5s of grace once known, a 60s absolute cap
             behind it. finishOnce stops the clip first, so the
             watchdog can shorten the hold but never overlap the
             resumed film. */
          var dur = (typeof a.duration === "number" && isFinite(a.duration) && a.duration > 0) ? a.duration : 0;
          if (dur) { if (elapsed >= dur * 1000 + 2500) { finishOnce(); return; } }
          else if (elapsed >= 60000) { finishOnce(); return; }
        }
        recapTimer = setTimeout(tick, 150);
        if (recapTimer && typeof recapTimer.unref === "function") recapTimer.unref();
      };
      recapTimer = setTimeout(tick, 150);
      if (recapTimer && typeof recapTimer.unref === "function") recapTimer.unref();
      a.addEventListener("ended", function () { if (spoke) finishOnce(); else fallbackOnce(); });
      var failEvent = function () { if (spoke) finishOnce(); else fallbackOnce(); };
      a.addEventListener("error", failEvent);
      var p = a.play();
      if (p && p.catch) p.catch(failEvent);
    } catch (e) { fallbackOnce(); }
  }

  function syncRecapSwap() {
    var cfg = recapSwapCfg();
    if (!cfg || !video || !S.manifest) { if (recapSwap.active) cancelRecapSwap(); return; }
    var sec = currentSection();
    if (!sec || sec.id !== (cfg.section || "s07")) { if (recapSwap.active) cancelRecapSwap(); return; }
    var ct = video.currentTime;
    if (recapSwap.active) {
      if (ct < cfg.startAt - 0.5 || ct >= cfg.resumeAt) {
        /* The playhead left the window while the clip held the film
           (a viewer seek): the seek owns the moment — stop the clip,
           stand down, and leave playback as the viewer set it (a
           paused film resumes: the hold was ours, not theirs). */
        var wasHeld = !!video.paused;
        stopRecapSwapClip();
        recapSwap.active = false;
        recapSwap.done = true;
        if (wasHeld) playVideo();
        return;
      }
      if (recapSwap.phase === "hold") {
        /* Recap-reliability fix: the film is held at startAt on the
           reveal card, gated on the kept clip's data-readiness (the
           start-gate pattern — buffer over drag, on a real card).
           Ready -> the clip starts. Failed, or still unready past
           the hold bound -> the film's own block plays. */
        if (recapClipReady()) { recapSwap.phase = "play"; playRecapSwapClip(cfg); return; }
        if (recapSwap.elFailed || Date.now() - recapSwap.holdSince > 3000) { fallbackRecapSwap(); return; }
        return;
      }
      if (!recapAudio && !recapSwap.finishing) {
        /* The clip died without finishing (an outside stopAuxAudio —
           a Play tap, a card, a section nav): if the film is playing,
           its own block owns the moment; if it is still held, the
           film's own block plays from the pause point — a failure
           falls back to the film, never to the seek. */
        if (video.paused) fallbackRecapSwap(); else abortRecapSwap();
      }
      return;
    }
    if (recapSwap.done) {
      if (ct < cfg.startAt - 1) recapSwap.done = false; // scrubbed back: re-arm
      return;
    }
    if (ct >= cfg.resumeAt) { recapSwap.done = true; return; } // window passed (seek or standard path)
    if (ct >= cfg.startAt && !video.paused && recapSwapEligible()) {
      /* Recap-reliability fix: pause first, then gate on the kept
         clip's data-readiness (the hold in the active branch
         above) — the clip starts only when it has proven it can
         speak; if it never proves it, the hold falls back to the
         film's own block and nothing is deleted. */
      recapSwap.active = true;
      recapSwap.phase = "hold";
      recapSwap.holdSince = Date.now();
      try { video.pause(); } catch (e) { /* shim */ }
      playIntent = false;
      try { setPlayUI(false); } catch (e) { /* label is cosmetic */ }
      if (recapClipReady()) { recapSwap.phase = "play"; playRecapSwapClip(cfg); }
    }
  }

  /* ---------------- s07 average-beat skip (Rob, 15 Dec 2026) ----
     The typical-member average at film 25.22-28.86 (the spoken line
     "The average member gets back $52.80 a month in perks." over the
     baked TYPICAL MEMBER card, 25.23-28.90) is a COMPARISON, and Rob
     ruled it is only worth making when the viewer's own number is
     the smaller one: personal path, own number below $52.80 -> their
     number (beats A-C) then the average, exactly as filmed. Own
     number at/above the average -> the beat is cut completely: this
     sync jumps the playhead from the card's edge (25.17) to the
     pick montage (29.60) — no average card, no average line. The
     low branch never reaches here (recapSwap owns 18.78-28.70 for
     those viewers, and their numbers are below the average anyway);
     the typical path never arms (calcResultMonthly() is null — the
     average is that viewer's only number, so the passage plays as
     filmed). EN files only: the ES/CA films do not carry the baked
     card and their beat timings differ. A manual seek INTO the span
     on an eligible path is jumped out on the next frame — the cut
     holds under scrubbing, the same rule the swaps keep. */
  var AVG_SKIP = { at: 25.17, to: 29.60 };
  var avgSkip = { done: false };
  function avgSkipEligible() {
    if (langES() || countryCA()) return false;
    var mo = calcResultMonthly();
    return mo != null && mo >= CALC_AVERAGE_MONTHLY;
  }
  function syncAvgSkip() {
    if (!video || !S.manifest) return;
    var sec = currentSection();
    if (!sec || sec.id !== "s07") return;
    var ct = video.currentTime;
    if (ct < AVG_SKIP.at - 1) { avgSkip.done = false; return; } // scrubbed back: re-arm
    if (avgSkip.done) return;
    if (ct >= AVG_SKIP.to) { avgSkip.done = true; return; }     // already past it
    if (ct >= AVG_SKIP.at && avgSkipEligible()) {
      avgSkip.done = true;
      try {
        /* Raise the seek watermark first (the finishRecapSwap
           pattern): the guard would otherwise clamp this landing
           back to the pre-skip playhead. */
        var g = activeSeek();
        if (g) { if (g.max < AVG_SKIP.to) g.max = AVG_SKIP.to; g.lastCT = AVG_SKIP.to; }
        video.currentTime = AVG_SKIP.to;
      } catch (e) { /* shim */ }
    }
  }

  /* ---------------- s07 belief-answer swap (I-01, 15 Dec 2026) ----
     Manifest-driven (personalization.beliefSwap): Section 7's film
     recap opens by telling EVERY viewer "You said yes. You were
     right." (film-local 7.68-9.72: narration plus the full-screen
     "YOU SAID YES." card) — including viewers who answered I-01 with
     "Honestly… not anymore" and viewers who never answered at all
     (Randy Robson's catch, verified against the shipped film on
     15 Dec 2026). The film beat cannot branch, so the player swaps
     it, on the recapSwap pattern: the film PAUSES at startAt (7.50,
     holding the belief-question card, BEFORE the YES card lands at
     ~7.64), an Aria clip carrying the approved end-screen alternate
     line for the viewer's actual path plays, and on its end the film
     seeks to resumeAt (9.87, the REWARDS card) and resumes. The
     yes_i_do path never arms — the film plays untouched. The line
     and the window are captured at activation, so a mid-hold state
     change cannot swap clips. The ES film speaks the beat earlier
     and carries it as a subtitle over the held question card, so ES
     uses its own window (esStartAt/esResumeAt) and the approved
     Spanish lines (linesES). A viewer action that stops the clip
     (Play tap -> playVideo -> stopAuxAudio) aborts the swap quietly
     — viewer intent wins, exactly as the recap swap rules it. */
  var beliefSwap = { active: false, done: false, clipPlayed: false, finishing: false, preloaded: false, lineKey: null, win: null, el: null, elSrc: null, elReady: false, elFailed: false, phase: null, holdSince: 0, line: null, omitPhase: null, omitSince: 0, omitStamp: 0, omitDone: false };
  var beliefAudio = null, beliefToken = 0, beliefTimer = null;
  /* Cycle-3 (17 Dec 2026): the film time of the latest belief-swap
     landing (finishBeliefSwap's seek target). While a chip beat
     starting within a second past this point has not yet had a
     frame PRESENTED at its own start, syncChips holds the beat
     change with zero tolerance — see the D2 gate in syncChips.
     -1 = no landing outstanding. */
  var chipStrictFrom = -1;
  function beliefSwapCfg() {
    var p = S.manifest && S.manifest.personalization && S.manifest.personalization.beliefSwap;
    return (p && p.active && p.lines) ? p : null;
  }
  function beliefWindow() {
    var cfg = beliefSwapCfg();
    if (!cfg) return null;
    if (langES() && typeof cfg.esStartAt === "number" && typeof cfg.esResumeAt === "number") {
      return { startAt: cfg.esStartAt, resumeAt: cfg.esResumeAt };
    }
    return { startAt: cfg.startAt, resumeAt: cfg.resumeAt };
  }
  function beliefLineKey() {
    /* Which path is this viewer on? Resolved through the ONE
       derivation (storedAnswerValue — answerMeta with the capture
       store as fallback), the same lookup the answers roll prints
       from, so the spoken line and the printed card can never
       disagree. (The old code read answerMeta alone here while the
       roll re-derived from S.answers: on a split restore the
       opening could speak "no answer" to a viewer whose roll card
       printed their real answer.) yes_i_do is the film's own path
       (no swap). A stored not_anymore gets its approved line. NO
       stored answer returns null too: the swap never arms for that
       viewer — the beat is omitted by the planned jump in
       syncBeliefSwap, and no neutral line is spoken or printed
       anywhere. */
    var v = storedAnswerValue("I-01");
    var opt = v ? v.option : null;
    if (opt === "yes_i_do") return null;
    if (opt === "not_anymore") return "not_anymore";
    if (v) return "no_answer";
    return null;
  }
  function beliefOmissionApplies() {
    /* The planned-omission path owns the beat exactly when no I-01
       answer exists in either store. */
    return !storedAnswerValue("I-01");
  }
  function beliefLine() {
    var cfg = beliefSwapCfg();
    if (!cfg) return null;
    var key = beliefLineKey();
    if (!key) return null;
    if (langES() && cfg.linesES && cfg.linesES[key] && cfg.linesES[key].src) return cfg.linesES[key];
    return (cfg.lines[key] && cfg.lines[key].src) ? cfg.lines[key] : null;
  }
  function stopBeliefSwapClip() {
    beliefToken++;
    if (beliefTimer) { clearTimeout(beliefTimer); beliefTimer = null; }
    if (beliefAudio) {
      try { beliefAudio.pause(); } catch (e) { /* already gone */ }
      beliefAudio = null;
    }
  }
  function preloadBeliefSwap() {
    if (s07VariantEngaged()) return; // variant films: no swap clips exist in the recap path
    var cfg = beliefSwapCfg();
    if (!cfg || beliefSwap.preloaded || typeof window.Audio !== "function") return;
    var line = beliefLine();
    if (!line) return;
    beliefSwap.preloaded = true;
    /* Cycle-3: KEEP the element (the old code discarded it, so the
       play-time element started cold — on a phone, over the same
       connection still streaming the film, into an element no user
       gesture had ever touched: the load raced the pause and lost,
       and the swap collapsed into dead air). The kept element is
       the one playBeliefSwapClip reuses, and its readiness is what
       the fire gate in syncBeliefSwap checks. */
    try {
      var a = new window.Audio();
      a.preload = "auto";
      a.src = line.src;
      if (a.load) a.load();
      beliefSwap.el = a;
      beliefSwap.elSrc = line.src;
      beliefSwap.elReady = false;
      beliefSwap.elFailed = false;
      a.addEventListener("canplaythrough", function () { beliefSwap.elReady = true; });
      a.addEventListener("error", function () { beliefSwap.elFailed = true; });
    } catch (e) { /* best-effort */ }
  }
  function beliefClipReady(line) {
    /* Has THIS line's clip proven it can speak — data buffered on
       the kept element? readyState >= 3 is "can play through the
       current position and beyond"; the canplaythrough listener
       covers engines that signal it earlier. A failed element is
       never ready. */
    var a = beliefSwap.el;
    if (!a || beliefSwap.elSrc !== line.src || beliefSwap.elFailed) return false;
    if (beliefSwap.elReady) return true;
    try { return a.readyState >= 3 || (a.readyState >= 2 && a.duration > 0); } catch (e) { return false; }
  }
  function finishBeliefSwap() {
    /* Clip over (or unrecoverable): land past the film's YES beat
       and resume, on the window captured at activation. */
    var win = beliefSwap.win || beliefWindow();
    if (!win) { beliefSwap.active = false; return; }
    beliefSwap.finishing = true;
    stopBeliefSwapClip();
    beliefSwap.active = false;
    beliefSwap.done = true;
    beliefSwap.finishing = false;
    /* Cycle-3: mark the landing so syncChips sequences the next
       beat's chips behind a PRESENTED frame at the beat's own
       start (zero tolerance), not behind the seek's landing frame. */
    chipStrictFrom = win.resumeAt;
    /* Recap-reliability fix: re-baseline the picture-presence
       tracker on the landing, as above for the chips — the D4
       ladder measures presented-frame lag from the landing frame
       forward, not from the held question card behind it. */
    pfNote(win.resumeAt); pfTicks = 0; pfStep = 0;
    try {
      if (video && video.currentTime < win.resumeAt) {
        /* The seek guard clamps any seek past its watermark back to
           the watermark, and the watermark here is still startAt —
           raise it to the landing point first (the S07 glitch fix's
           pattern, shared with finishRecapSwap). */
        var g = activeSeek();
        if (g) { if (g.max < win.resumeAt) g.max = win.resumeAt; g.lastCT = win.resumeAt; }
        video.currentTime = win.resumeAt;
      }
    } catch (e) { /* shim */ }
    playVideo();
  }
  function abortBeliefSwap() {
    /* The clip was stopped from outside (viewer intent) while the
       film is already playing: the film's own beat owns the moment;
       never re-fire. */
    stopBeliefSwapClip();
    beliefSwap.active = false;
    beliefSwap.done = true;
  }
  function fallbackBeliefSwap() {
    /* Recap-reliability fix (17 Dec 2026): the clip could not
       speak — a rejected play(), an error, or no currentTime
       advance (the silent accept Rob's phone hit: the gate had
       certified the clip's DATA, never its playability). The
       film's own beat owns the moment: release the pause and play
       the film THROUGH its beat from the pause point. Never seek:
       a failed swap degrades to the film, it does not delete the
       beat — the old finish path's seek jumped both the alternate
       line and the film's own passage, leaving the YES card as a
       one-frame landing flash. */
    stopBeliefSwapClip();
    beliefSwap.active = false;
    beliefSwap.done = true;
    beliefSwap.phase = null;
    beliefSwap.line = null;
    playVideo();
  }
  function cancelBeliefSwap() {
    /* Section changed under the swap: stop the clip, drop the hold.
       The incoming section's own load path owns playback from here. */
    stopBeliefSwapClip();
    chipStrictFrom = -1;
    beliefSwap.active = false;
    beliefSwap.done = false;
    beliefSwap.clipPlayed = false;
    beliefSwap.lineKey = null;
    beliefSwap.win = null;
    beliefSwap.phase = null;
    beliefSwap.line = null;
    beliefSwap.omitPhase = null;
    beliefSwap.omitDone = false;
  }
  function playBeliefSwapClip(line) {
    /* AUDIO FOCUS: take the audio from every other auxiliary voice. */
    stopNarration();
    stopSpokenAudio();
    stopDreamChain();
    stopBeliefSwapClip();
    var token = ++beliefToken;
    var called = false;
    /* Recap-reliability fix (17 Dec 2026): success is decided by
       EVIDENCE, not by events. The clip counts as speaking only
       when its currentTime actually advances (sampled every
       ~150ms); a clip that produces no advance — a rejected play(),
       an error, or the silent accept — fails over to the film's
       own beat via fallbackBeliefSwap, which releases the pause and
       plays the film THROUGH the beat. The seek in finishBeliefSwap
       is now reachable only from the `ended` of a clip that
       demonstrably spoke, or from the duration watchdog behind
       such a clip. */
    var spoke = false;
    function finishOnce() {
      if (called || token !== beliefToken) return;
      called = true;
      finishBeliefSwap();
    }
    function fallbackOnce() {
      if (called || token !== beliefToken) return;
      called = true;
      fallbackBeliefSwap();
    }
    beliefSwap.clipPlayed = true;
    if (typeof window.Audio !== "function") { fallbackOnce(); return; }
    try {
      /* Cycle-3: reuse the preloaded element when it carries this
         line — its buffered data (and any playback blessing the
         session has earned it) is the whole point of keeping it. */
      var a = (beliefSwap.el && beliefSwap.elSrc === line.src) ? beliefSwap.el : new window.Audio(line.src);
      try { a.currentTime = 0; } catch (e) { /* not seekable yet */ }
      beliefAudio = a;
      var startedAt = Date.now();
      var startCT = 0;
      try { startCT = a.currentTime || 0; } catch (e) { /* shim */ }
      var tick = function () {
        if (called || token !== beliefToken) return;
        if (a.ended) { if (spoke) finishOnce(); else fallbackOnce(); return; }
        if (!spoke) {
          try { if (a.currentTime > startCT + 0.02) spoke = true; } catch (e) { /* shim */ }
        }
        var elapsed = Date.now() - startedAt;
        if (!spoke) {
          /* Speak-evidence deadline: five ~150ms samples with no
             advance is a clip that will never speak on this phone
             (the 17 Dec failure: data ready, play() accepted or
             rejected, silence). Fail over while the pause point
             still IS the beat's start. */
          if (elapsed >= 750) { fallbackOnce(); return; }
        } else {
          /* Duration-aware watchdog behind a speaking clip (the
             recapSwap pattern, sized for a ~5s clip): real duration
             + 2.5s of grace once known, a 30s absolute cap behind
             it. finishOnce stops the clip first (inside
             finishBeliefSwap's stop), so the watchdog can shorten
             the hold but can never overlap the resumed film. */
          var dur = (typeof a.duration === "number" && isFinite(a.duration) && a.duration > 0) ? a.duration : 0;
          if (dur) { if (elapsed >= dur * 1000 + 2500) { finishOnce(); return; } }
          else if (elapsed >= 30000) { finishOnce(); return; }
        }
        beliefTimer = setTimeout(tick, 150);
        if (beliefTimer && typeof beliefTimer.unref === "function") beliefTimer.unref();
      };
      beliefTimer = setTimeout(tick, 150);
      if (beliefTimer && typeof beliefTimer.unref === "function") beliefTimer.unref();
      a.addEventListener("ended", function () { if (spoke) finishOnce(); else fallbackOnce(); });
      var failEvent = function () { if (spoke) finishOnce(); else fallbackOnce(); };
      a.addEventListener("error", failEvent);
      var p = a.play();
      if (p && p.catch) p.catch(failEvent);
    } catch (e) { fallbackOnce(); }
  }

  function syncBeliefSwap() {
    var cfg = beliefSwapCfg();
    if (!cfg || !video || !S.manifest) { if (beliefSwap.active) cancelBeliefSwap(); return; }
    var sec = currentSection();
    if (!sec || sec.id !== (cfg.section || "s07")) { if (beliefSwap.active) cancelBeliefSwap(); return; }
    var win = beliefSwap.win || beliefWindow();
    if (!win) return;
    var ct = video.currentTime;
    if (beliefSwap.active) {
      if (ct < win.startAt - 0.5 || ct >= win.resumeAt) {
        /* The playhead left the window while the clip held the film
           (a viewer seek): the seek owns the moment — stop the clip,
           stand down, and leave playback as the viewer set it (a
           paused film resumes: the hold was ours, not theirs). */
        var wasHeld = !!video.paused;
        stopBeliefSwapClip();
        beliefSwap.active = false;
        beliefSwap.done = true;
        beliefSwap.phase = null;
        beliefSwap.line = null;
        beliefSwap.win = null;
        if (wasHeld) playVideo();
        return;
      }
      if (beliefSwap.phase === "hold") {
        /* Recap-reliability fix: the film is held at startAt on the
           question card, gated on the kept clip's data-readiness
           (the start-gate pattern — buffer over drag, on a real
           card). Ready -> the clip starts. Failed, or still unready
           past the hold bound -> the film's own beat plays from the
           pause point; the beat is never deleted. */
        var heldLine = beliefSwap.line;
        if (heldLine && beliefClipReady(heldLine)) {
          beliefSwap.phase = "play";
          playBeliefSwapClip(heldLine);
          return;
        }
        if ((heldLine && beliefSwap.elFailed && beliefSwap.elSrc === heldLine.src) ||
            Date.now() - beliefSwap.holdSince > 3000) { fallbackBeliefSwap(); return; }
        return;
      }
      if (!beliefAudio && !beliefSwap.finishing) {
        /* The clip died without finishing (an outside stopAuxAudio —
           a Play tap, a card, a section nav): if the film is playing,
           its own beat owns the moment; if it is still held, the
           film's own beat plays from the pause point — a failure
           falls back to the film, never to the seek. */
        if (video.paused) fallbackBeliefSwap(); else abortBeliefSwap();
      }
      return;
    }
    /* Recap-reliability fix: the NO-ANSWER path never arms the swap
       and never speaks or prints a neutral line. The beat is omitted
       by a PLANNED JUMP, gated like a section start: crossing the
       window's edge pauses the film on the question card (a real
       card, not a void), seeks to the landing, and the film does
       not proceed until the landing frame is presented (buffer over
       drag). Executed once per pass; scrubbing back before the
       window re-arms it. */
    if (beliefOmissionApplies()) {
      if (beliefSwap.omitPhase === "land") {
        var oElapsed = Date.now() - beliefSwap.omitSince;
        if (oElapsed > 300 && ct < win.resumeAt - 0.25) {
          /* The viewer took the playhead during the landing: their
             seek owns the moment — stand down quietly. */
          beliefSwap.omitPhase = null;
          return;
        }
        var oPresented = false;
        try {
          if (pfCT >= win.resumeAt - 0.1 && pfStamp >= beliefSwap.omitStamp) oPresented = true;
          else if (!video.seeking && video.readyState >= 2 && oElapsed >= 400) oPresented = true;
        } catch (e) { /* shim */ }
        if (oPresented || oElapsed >= 4000) {
          beliefSwap.omitPhase = null;
          beliefSwap.omitDone = true;
          beliefSwap.done = true;
          /* The landing is a swap landing for every sequencer that
             watches one: chips hold for a presented frame at the
             landing (chipStrictFrom), and the picture-presence
             tracker re-baselines on the landing frame. */
          chipStrictFrom = win.resumeAt;
          pfNote(win.resumeAt); pfTicks = 0; pfStep = 0;
          playVideo();
        }
        return;
      }
      if (beliefSwap.omitDone) {
        if (ct < win.startAt - 1) beliefSwap.omitDone = false; // scrubbed back: re-arm
        return;
      }
      if (ct >= win.resumeAt) { beliefSwap.omitDone = true; return; }
      if (ct >= win.startAt - 0.05) {
        beliefSwap.omitPhase = "land";
        beliefSwap.omitSince = Date.now();
        beliefSwap.omitStamp = beliefSwap.omitSince;
        try { video.pause(); } catch (e) { /* shim */ }
        playIntent = false;
        try { setPlayUI(false); } catch (e) { /* label is cosmetic */ }
        try {
          /* Raise the seek watermark first (the finishBeliefSwap
             pattern): the guard would otherwise clamp this landing
             back to the pre-jump playhead. */
          var og = activeSeek();
          if (og) { if (og.max < win.resumeAt) og.max = win.resumeAt; og.lastCT = win.resumeAt; }
          video.currentTime = win.resumeAt;
        } catch (e) { /* shim */ }
      }
      return;
    }
    if (beliefSwap.done) {
      if (ct < win.startAt - 1) { beliefSwap.done = false; beliefSwap.win = null; } // scrubbed back: re-arm
      return;
    }
    if (ct >= win.resumeAt) { beliefSwap.done = true; return; } // window passed (seek, or the yes path playing through)
    if (ct >= win.startAt && !video.paused) {
      var line = beliefLine();
      if (!line) return; // yes_i_do: the film's own beat is the right one
      /* Recap-reliability fix: pause first, then gate on the kept
         clip's data-readiness (the hold in the active branch
         above). The cycle-3 stand-down deadline is retired: with
         failure falling back to the film, holding briefly for a
         ready clip costs the viewer nothing, and a slow load can
         no longer delete the beat — worst case the hold bound
         expires and the film plays its own beat through. */
      beliefSwap.win = win;
      beliefSwap.lineKey = beliefLineKey();
      beliefSwap.line = line;
      beliefSwap.active = true;
      beliefSwap.phase = "hold";
      beliefSwap.holdSince = Date.now();
      try { video.pause(); } catch (e) { /* shim */ }
      playIntent = false;
      try { setPlayUI(false); } catch (e) { /* label is cosmetic */ }
      if (beliefClipReady(line)) {
        beliefSwap.phase = "play";
        playBeliefSwapClip(line);
      }
    }
  }

  /* ---------------- s07 hook tie-back (I-00, 7 Dec 2026) ----
     Manifest-driven (personalization.hookTieback): the opening hook's
     answer comes back in Section 7's recap. Just before the answers
     roll (the film's own "every answer was a small decision" passage,
     whose first answer card lands at s07-local 38.90), the film PAUSES
     and the choice-keyed Aria echo line plays over the held frame with
     the line shown as a statement caption; on the clip's end the film
     resumes IN PLACE — nothing is muted, skipped or re-timed, and the
     s07 media file is untouched. The recap-swap hold pattern, with no
     block to jump over. A viewer with no hook answer (skipped the
     card, or a manifest without the hook) never arms it. A viewer
     action that stops the clip (Play tap -> playVideo -> stopAuxAudio)
     aborts the hold quietly and the film's own recap owns the moment —
     viewer intent wins, exactly as the recap swap rules it. */
  var hookTie = { active: false, done: false, clipPlayed: false, finishing: false, preloaded: false, el: null, elSrc: null };
  var hookTieAudio = null, hookTieToken = 0, hookTieTimer = null;
  function hookTiebackCfg() {
    var p = S.manifest && S.manifest.personalization && S.manifest.personalization.hookTieback;
    return (p && p.active && p.lines) ? p : null;
  }
  function hookTiebackLine() {
    var cfg = hookTiebackCfg();
    if (!cfg) return null;
    var meta = S.answerMeta["I-00"];
    var opt = meta && meta.value ? meta.value.option : null;
    if (!opt) return null;
    /* ES ship: a Spanish link hears and reads the Spanish echo line. */
    if (langES() && cfg.linesES && cfg.linesES[opt] && cfg.linesES[opt].src) return cfg.linesES[opt];
    return (cfg.lines[opt] && cfg.lines[opt].src) ? cfg.lines[opt] : null;
  }
  function stopHookTiebackClip() {
    hookTieToken++;
    if (hookTieTimer) { clearTimeout(hookTieTimer); hookTieTimer = null; }
    if (hookTieAudio) {
      try { hookTieAudio.pause(); } catch (e) { /* already gone */ }
      hookTieAudio = null;
    }
  }
  function showHookTieCaption(text) {
    var cap = $("tieback-caption");
    if (!cap) return;
    cap.replaceChildren();
    cap.appendChild(el("div", "tieback-kicker", langES() ? "CUANDO EMPEZASTE" : "WHEN YOU STARTED"));
    cap.appendChild(el("div", "tieback-line", text || ""));
    cap.hidden = false;
  }
  function hideHookTieCaption() {
    var cap = $("tieback-caption");
    if (cap) cap.hidden = true;
  }
  function preloadHookTieback() {
    if (s07VariantEngaged()) return; // variant films: the tie-back is retired on the variant path
    var line = hookTiebackLine();
    if (!line || hookTie.preloaded || typeof window.Audio !== "function") return;
    hookTie.preloaded = true;
    /* Recap-reliability fix (17 Dec 2026): KEEP the element (the
       cycle-3 belief pattern) — playHookTiebackClip reuses it, so
       the clip that fires is the one that has been buffering since
       Section 6/7 entry, not a cold element created at fire time
       whose instant failure could flash the caption. (This swap's
       failure already fell back correctly — resume in place.) */
    try {
      var a = new window.Audio();
      a.preload = "auto";
      a.src = line.src;
      if (a.load) a.load();
      hookTie.el = a;
      hookTie.elSrc = line.src;
    } catch (e) { /* best-effort */ }
  }
  function finishHookTieback() {
    /* Clip over (or unrecoverable): lift the caption and resume the
       film exactly where it held — no seek, nothing skipped. */
    hookTie.finishing = true;
    stopHookTiebackClip();
    hideHookTieCaption();
    hookTie.active = false;
    hookTie.done = true;
    hookTie.finishing = false;
    playVideo();
  }
  function abortHookTieback() {
    /* The clip was stopped from outside (viewer intent) while the
       film is already playing: the film's own recap owns the moment;
       never re-fire. */
    stopHookTiebackClip();
    hideHookTieCaption();
    hookTie.active = false;
    hookTie.done = true;
  }
  function cancelHookTieback() {
    /* Section changed under the hold: stop the clip, drop the
       caption; the incoming section's own load path owns playback. */
    stopHookTiebackClip();
    hideHookTieCaption();
    hookTie.active = false;
    hookTie.done = false;
    hookTie.clipPlayed = false;
  }
  function playHookTiebackClip(line) {
    /* AUDIO FOCUS: take the audio from every other auxiliary voice. */
    stopNarration();
    stopSpokenAudio();
    stopDreamChain();
    stopHookChain();
    stopHookTiebackClip();
    var token = ++hookTieToken;
    var called = false;
    function finishOnce() {
      if (called || token !== hookTieToken) return;
      called = true;
      finishHookTieback();
    }
    hookTie.clipPlayed = true;
    if (typeof window.Audio !== "function") { finishOnce(); return; }
    try {
      var a = (hookTie.el && hookTie.elSrc === line.src) ? hookTie.el : new window.Audio(line.src);
      try { a.currentTime = 0; } catch (e) { /* not seekable yet */ }
      hookTieAudio = a;
      var startedAt = Date.now();
      /* Duration-aware watchdog (the recap-swap pattern): real
         duration + 2.5s of grace once known, a 30s absolute cap
         behind it. finishOnce pauses the clip first (inside
         finishHookTieback's stop), so the watchdog can shorten the
         hold but can never overlap the resumed film. */
      var tick = function () {
        if (called || token !== hookTieToken) return;
        if (a.ended) { finishOnce(); return; }
        var elapsed = Date.now() - startedAt;
        var dur = (typeof a.duration === "number" && isFinite(a.duration) && a.duration > 0) ? a.duration : 0;
        if (dur) {
          if (elapsed >= dur * 1000 + 2500) { finishOnce(); return; }
        } else if (elapsed > 2500 && !(a.currentTime > 0) && !(a.readyState >= 2)) { finishOnce(); return; }
        if (elapsed >= 30000) { finishOnce(); return; }
        hookTieTimer = setTimeout(tick, 250);
        if (hookTieTimer && typeof hookTieTimer.unref === "function") hookTieTimer.unref();
      };
      hookTieTimer = setTimeout(tick, 250);
      if (hookTieTimer && typeof hookTieTimer.unref === "function") hookTieTimer.unref();
      a.addEventListener("ended", finishOnce);
      a.addEventListener("error", finishOnce);
      var p = a.play();
      if (p && p.catch) p.catch(function () { finishOnce(); });
    } catch (e) { finishOnce(); }
  }
  function syncHookTieback() {
    var cfg = hookTiebackCfg();
    if (!cfg || !video || !S.manifest) { if (hookTie.active) cancelHookTieback(); return; }
    var sec = currentSection();
    if (!sec || sec.id !== (cfg.section || "s07")) { if (hookTie.active) cancelHookTieback(); return; }
    var ct = video.currentTime;
    if (hookTie.active) {
      if (ct < cfg.startAt - 0.5 || ct >= cfg.startAt + 2.5) {
        /* The playhead left the hold window (a viewer seek): the
           seek owns the moment — stop the clip, lift the caption,
           and leave playback as the viewer set it (a film still held
           by our pause resumes: the hold was ours, not theirs). */
        var wasHeld = !!video.paused;
        stopHookTiebackClip();
        hideHookTieCaption();
        hookTie.active = false;
        hookTie.done = true;
        if (wasHeld) playVideo();
        return;
      }
      if (!hookTieAudio && !hookTie.finishing) {
        /* The clip died without finishing (an outside stopAuxAudio —
           a Play tap, a card, a section nav): if the film is playing,
           its own recap owns the moment; if it is still held, land
           the designed resume rather than sit in silence. */
        if (video.paused) finishHookTieback(); else abortHookTieback();
      }
      return;
    }
    if (hookTie.done) {
      if (ct < cfg.startAt - 1) hookTie.done = false; // scrubbed back: re-arm
      return;
    }
    if (ct >= cfg.startAt + 2.5) { hookTie.done = true; return; } // window passed (seek or no answer)
    if (ct >= cfg.startAt && !video.paused && !S.finished && !S.pendingInteraction
        && $("overlay").hidden && hookTiebackLine()) {
      hookTie.active = true;
      try { video.pause(); } catch (e) { /* shim */ }
      playIntent = false;
      try { setPlayUI(false); } catch (e) { /* label is cosmetic */ }
      var line = hookTiebackLine();
      showHookTieCaption(line.text);
      playHookTiebackClip(line);
    }
  }

  /* ---------------- signposts (final-pass wiring, 5 Dec 2026) ----
     Five part cards (manifest signposts): The Problem / Step 1 Wealth
     Savings / Step 2 Wealth Thinking / Step 3 Wealth Building / Taking
     Action. The card shows when the part's first section is entered AT
     ITS START and the film PAUSES under it for ~2s — the card precedes
     playback, so every section-local and interaction timing (all keyed
     to video.currentTime) is untouched. A mid-section entry (resume)
     never sees a card. Tap dismisses early.
     REMOVED (Rob, 16 Dec 2026): the cards no longer show, anywhere.
     loadSection offers none and maybeShowSignpost() below discards any
     pending offer and returns false. showSignpost/dismissSignpost and
     partForSection remain only as dead code (the #signpost click
     handler references dismissSignpost); the manifest's signpost data
     (parts, duration labels) stays in the manifest and never renders. */
  var signpostPending = null, signpostActive = false, signpostTimer = null;
  function partForSection(id) {
    var sp = S.manifest && S.manifest.signposts;
    if (!sp || !sp.parts) return null;
    for (var i = 0; i < sp.parts.length; i++) if (sp.parts[i].startsAtSection === id) return sp.parts[i];
    return null;
  }
  function maybeShowSignpost() {
    /* Signposts REMOVED (Rob, 16 Dec 2026) — see loadSection. The
       inter-section part card never shows: any pending offer is
       discarded and playback proceeds directly into the section. */
    signpostPending = null;
    return false;
  }
  function showSignpost(p) {
    var box = $("signpost");
    if (!box) { playVideo(); return; }
    signpostActive = true;
    box.replaceChildren();
    box.appendChild(el("div", "signpost-kicker", p.kicker || ""));
    var h = el("div", "signpost-title");
    String(p.title || "").split(" ").forEach(function (w, i) {
      if (i) h.appendChild(document.createTextNode(" "));
      if (w === p.blueWord) h.appendChild(el("span", "blue", w));
      else h.appendChild(document.createTextNode(w));
    });
    box.appendChild(h);
    if (p.durationLabel) box.appendChild(el("div", "signpost-duration", p.durationLabel));
    box.hidden = false;
    try { video.pause(); } catch (e) { /* shim */ }
    hideTransport();
    setPlayUI(true);
    var ms = (S.manifest.signposts && S.manifest.signposts.durationMs) || 2000;
    signpostTimer = setTimeout(dismissSignpost, ms);
    if (signpostTimer && typeof signpostTimer.unref === "function") signpostTimer.unref();
  }
  function dismissSignpost() {
    if (!signpostActive) return;
    signpostActive = false;
    if (signpostTimer) { clearTimeout(signpostTimer); signpostTimer = null; }
    var box = $("signpost");
    if (box) box.hidden = true;
    playVideo();
  }

  function closeCardAndProceed(it) {
    /* Idempotent (27 Nov 2026, section-skip fix): a card proceeds exactly
       once. If this interaction's card is no longer the open one — an
       auto-continue poll racing a proceed tap, a stale timer — the
       advance already happened; a second run would skip a section. */
    if (!S.currentCard || S.currentCard.interaction !== it) return;
    stopNarration();
    $("overlay").hidden = true;
    $("overlay").replaceChildren();
    S.currentCard = null;
    if (it.timing.mode === "at") { if (video.ended) completeSection(); else playVideo(); }  // mid-section card: resume the film — unless the film already ended under it (the deferred fork), where completing is the only forward path
    else if (it.timing.mode === "prelude") { hideHookStage(); playVideo(); } // I-00 hook: the film (s01, loaded and held) starts
    else { completeSection(); }                     // boundary card: the section is done
    /* B32: the card is answered and the film is moving again — return
       to fullscreen if we exited it for this card. */
    fsRestoreAfterCard();
  }

  /* ---------------- B40 card safety (30 Nov 2026) ----------------
     The trap, reproduced and measured before this fix (B40 build log):
     while a card is open, EVERY transport control stands down by design
     (Play/Pause, Restart section, Back 15s, Sections-menu jumps all
     no-op), and the card's Back escape re-arms the same card — so a
     card's own forward control is the ONLY exit. On the two Section 7
     recap cards and the fork's post-blue state that control is a single
     button rendered last in a non-scrolling flex card; when the card's
     content is taller than the stage (routine on phones), the button is
     pushed to/past the overlay's bottom edge and the overlay's scroll
     range does not cover the spill — the viewer sees the top slice of a
     blue button with no label and has NO way forward (Rob, live, twice:
     the calculator recap and the fork after BLUE).
     The guarantee built here, independent of narration state and of any
     single renderer's button: a watcher reveals a labeled Continue in
     the wrap-level fallback row (never clippable, never rebuilt away)
     once an ANSWERED card has clearly overstayed (8s — close cards,
     post-answer validations), and never while narration is playing or
     within 3s of it ending, so the B35 no-Continue natural path
     (validation plays, flow auto-continues) is never pre-empted.
     Play pressed while a card is up runs the same proceed whenever a
     defined forward action exists (see the transport handler).
     B43 (30 Nov 2026) — the UNANSWERED half of that guarantee changed
     shape. The old watcher revealed the same big Continue after 20s
     on a question card, and its proceed closed the card unrecorded.
     Rob, live: he filled in the calculator (eight fields take longer
     than 20s), tapped that Continue expecting it to ENTER his numbers
     — "the Continue feels like pressing enter" — and the interaction
     was skipped entirely, nothing recorded, no way back, and the rest
     of the film used the generic numbers. A skip path is still needed
     (nobody may be trapped), but it is now a SMALL, secondary,
     plainly-labeled "Skip this question", shown only after 60
     seconds with no activity on the card — activity resets the
     clock, so a person mid-entry never sees it. The calculator's own
     primary control ("That's my number") always submits; no fallback
     state can dismiss it unrecorded anymore. */
  var cardSafetyTimer = null, cardSafetyTrack = null, cardSafetyListening = false;
  /* B43: viewer activity on the card (any tap, key, input or change
     inside the overlay) is the "not trapped, still working" signal.
     The listeners live on the static #overlay element (capture phase,
     so they hear every descendant) and are attached exactly once. */
  function noteCardActivity() { if (cardSafetyTrack) cardSafetyTrack.lastActivityAt = Date.now(); }
  function startCardSafety() {
    if (!cardSafetyListening) {
      cardSafetyListening = true;
      var ov0 = $("overlay");
      if (ov0 && ov0.addEventListener) {
        ["pointerdown", "keydown", "input", "change", "touchstart"].forEach(function (t) {
          ov0.addEventListener(t, noteCardActivity, true);
        });
      }
    }
    /* A setTimeout chain, not setInterval: it keeps the watcher alive
       in every environment the player runs in (the watchdog's interval
       is separately guarded). Started once, on the first card. */
    if (cardSafetyTimer) return;
    cardSafetyTimer = true;
    var loop = function () { cardSafetyTick(); setTimeout(loop, 500); };
    setTimeout(loop, 500);
  }
  function cardSafetyTick() {
    var cc = S.currentCard;
    if (!cc) { cardSafetyTrack = null; return; }
    if (!cardSafetyTrack || cardSafetyTrack.cc !== cc) {
      cardSafetyTrack = { cc: cc, openedAt: Date.now(), lastActivityAt: Date.now(), narrPlayed: false, narrEndAt: 0 };
    }
    var tr = cardSafetyTrack, now = Date.now();
    var playing = false;
    try { playing = !!(narrationAudio && !narrationAudio.paused && !narrationAudio.ended); } catch (e) { /* shim */ }
    if (playing) { tr.narrPlayed = true; tr.narrEndAt = 0; }
    else if (tr.narrPlayed && !tr.narrEndAt) tr.narrEndAt = now;
    var ov = $("overlay");
    var row = ov.querySelector(".card-fallback-row");
    if (!row) return;
    var fbBtn = row.querySelector(".card-fallback-btn");
    var skipBtn = row.querySelector(".card-skip-btn");
    var it = cc.interaction;
    var vbox = ov.querySelector(".validation");
    /* B43: "answered" also reads the answers store — the calculator's
       readback phase rebuilds its card without a .validation box, but
       its result is already recorded (answers[calculator_spend]), and
       a recorded card must never be offered the skip. */
    /* B52 (2 Dec 2026): the closeNumber/closeBoard types that used to
       count as answered here no longer exist (recap stop-cards retired);
       an answered card is one showing its validation, or one whose
       capture is already in the answers store. */
    var answered = (vbox && !vbox.hidden)
      || !!(it.capture && S.answers && S.answers[it.capture] != null);
    /* B41: the Dream Board's per-step validation line is part of the
       BUILD, not an answer — while the build is still stepping (its
       review screen, which carries the board's own Continue, is not
       up yet) the card counts as UNanswered: the fallback waits the
       full 20s, and cardSafetyProceed steps the build forward instead
       of closing it. (Troy Quinn typed "Corvette", the fallback read
       his step validation as an answer, and its proceed closed the
       whole board — picks discarded, no I-10 event, the close fell
       back to the baked demo board.) */
    if (answered && it.type === "dreamboard" && !ov.querySelector("button.board-continue")) answered = false;
    /* B61: on the Dream Board's review screen the board's own Continue
       is pinned at wrap level and always visible — the B40 backstop
       would only duplicate it (Rob's device showed TWO Continue
       buttons at once, catalogue D9). Stand the backstop down for
       this one state; cardSafetyProceed routes to the board's own
       Continue anyway, so the no-trap guarantee is unchanged. */
    var boardReviewUp = it.type === "dreamboard" && !!ov.querySelector("button.board-continue");
    var narrGate = tr.narrPlayed && (!tr.narrEndAt || now - tr.narrEndAt < 3000);
    if (answered) {
      if (boardReviewUp) {
        if (fbBtn) fbBtn.hidden = true;
        if (skipBtn) skipBtn.hidden = true;
        row.hidden = true;
        return;
      }
      /* Proceed backstop (B40, unchanged purpose): 8s after the card
         opened, never while narration is playing or within 3s of it
         ending, so the B35 no-Continue natural path (validation plays,
         flow auto-continues) is never pre-empted. The skip is never
         offered on an answered card. */
      if (skipBtn) skipBtn.hidden = true;
      if (fbBtn && fbBtn.hidden && now - tr.openedAt >= 8000 && !narrGate) {
        fbBtn.hidden = false;
        row.hidden = false;
      }
      return;
    }
    /* Unanswered question card (B43 — replaces the old 20s fallback
       Continue): the ONLY escape is the small "Skip this question",
       and it appears solely after 60 seconds with NO activity on the
       card. Any input, change or tap resets the clock, so a viewer
       mid-entry (Rob filling in eight calculator fields) never sees
       it, and if it is showing and the viewer goes back to work, it
       hides again. The big Continue is never shown on this path: a
       Continue-sized control that closes a question unrecorded is
       exactly the trap Rob hit. */
    if (fbBtn) fbBtn.hidden = true;
    var idleFor = now - Math.max(tr.openedAt, tr.lastActivityAt || tr.openedAt);
    var showSkip = idleFor >= 60000 && !narrGate;
    if (skipBtn) skipBtn.hidden = !showSkip;
    row.hidden = !((fbBtn && !fbBtn.hidden) || (skipBtn && !skipBtn.hidden));
  }
  function cardSafetySkip() {
    var cc = S.currentCard;
    if (!cc) return;
    /* The Dream Board is never closed mid-build from the safety row
       (B41): on a step, skipping steps the build forward one step —
       the picks in progress are the viewer's work. On the review
       screen the build is complete, and skipping there is the
       viewer's deliberate choice to leave the question unrecorded. */
    if (cc.interaction && cc.interaction.type === "dreamboard") {
      var bc = $("overlay").querySelector("button.board-continue");
      if (bc) { closeCardAndProceed(cc.interaction); return; }
      if (cc.next) { cc.next(); return; }
    }
    closeCardAndProceed(cc.interaction);
  }
  function cardSafetyProceed() {
    var cc = S.currentCard;
    if (!cc) return;
    /* A visible validation Continue is the card's own defined forward
       action — run IT (the fork's blue Continue runs the fork's own
       close path; showValidation's runs closeCardAndProceed + its
       onContinue). */
    var vbox = $("overlay").querySelector(".validation");
    var vbtn = vbox ? vbox.querySelector("button.btn-primary") : null;
    if (vbtn) { vbtn.click(); return; }
    /* B41: never close a Dream Board from the safety row mid-build —
       the build's forward action is its own step navigation: on the
       review screen its Continue finishes the card (which records the
       picks); on a step, advance ONE step. The picks in progress are
       the viewer's work; discarding them was the Troy Quinn defect. */
    if (cc.interaction && cc.interaction.type === "dreamboard") {
      var bc = $("overlay").querySelector("button.board-continue");
      if (bc) { bc.click(); return; }
      if (cc.next) { cc.next(); return; }
    }
    closeCardAndProceed(cc.interaction);
  }

  function addQuestion(card, it, kickerText, nameSpot) {
    if (kickerText) card.appendChild(el("div", "card-kicker", kickerText));
    /* Name spot (B19, 28 Nov 2026): on the question cards that carry no
       kicker of their own (belief, lids, calculator), the viewer's name
       heads the card when the link carries one — Rob: "say both names
       more often." The fork card never gets it (its text is locked),
       and with no name on the link the card renders exactly as before. */
    else if (nameSpot && viewer.name) card.appendChild(el("div", "card-kicker", viewer.name + tx(" — this one's for you")));
    if (it.question) card.appendChild(el("div", "card-question", it.question));
    if (it.instruction) card.appendChild(el("div", "card-instruction", it.instruction));
  }

  function addValidation(card) {
    var box = el("div", "validation");
    box.hidden = true;
    card.appendChild(box);
    return box;
  }

  function showValidation(box, it, buildFn, onContinue) {
    box.replaceChildren();
    buildFn(box);
    box.hidden = false;
    box.scrollIntoView({ block: "nearest" });
    if (it.autoContinue) {
      /* Rob, 23 Nov 2026: no Continue button after a validation — the flow
         auto-continues once the spoken validation finishes. */
      armAutoContinue(it);
      return null;
    }
    var btn = el("button", "btn btn-primary", tx("Continue ▶"));
    btn.addEventListener("click", function () { closeCardAndProceed(it); if (onContinue) onContinue(); });
    box.appendChild(btn);
    return btn;
  }

  /* Auto-continue watcher: proceed ~0.8s after the validation narration
     (including chained clips) has ended. Fallbacks: if no narration ever
     plays (autoplay blocked / headless), proceed after ~5s; hard cap 55s
     so a stuck clip can never trap the viewer. The ~5s exit applies only
     when there is no live clip pending: a clip that exists, has not ended
     and has not failed is still LOADING (a cold fetch on a phone), and
     proceeding there stops it before it can sound — Rob, 7 Dec 2026:
     his belief validation was killed unheard at the 5s fallback and the
     film went straight into Section 2. A pending clip gets until the
     55s hard cap to arrive; a failed one proceeds at the ~5s exit.
     B71 (12 Dec 2026): the in-flight test now applies at EVERY hop of
     a narration chain, not just the first clip — see the poll. */
  function armAutoContinue(it) {
    var started = Date.now();
    var seenPlaying = false, endPolls = 0;
    function poll() {
      if (!S.currentCard || S.currentCard.interaction !== it) return;
      var a = narrationAudio;
      var playing = !!(a && !a.paused && !a.ended && a.currentTime > 0);
      /* In flight = a clip exists that has neither ended nor failed:
         it is sounding, or it is a fresh element still fetching and
         has not sounded YET. That state occurs at every hop of a
         narration chain (the calculator readback chains opener ->
         variant -> bridge), not just before the first clip — before
         B71 the end count below read a hop's load gap as "narration
         over", proceeded ~0.8s after the opener, and stopNarration
         killed the variant unheard (Rob, live, 12 Dec 2026: the
         readback stopped after the first paragraph). An in-flight
         clip resets the end count and is bounded only by the hard
         cap; a failed clip is not in flight, so genuine audio
         failure still proceeds promptly. */
      var inFlight = !!(a && !a.ended && !narrationFailed);
      if (playing) { seenPlaying = true; endPolls = 0; }
      else if (inFlight) { endPolls = 0; }
      else if (seenPlaying) {
        endPolls++;
        if (endPolls >= 2) { closeCardAndProceed(it); return; }
      }
      var elapsed = Date.now() - started;
      if (!seenPlaying && elapsed > 5000 && !inFlight) { closeCardAndProceed(it); return; }
      if (elapsed > 55000) { closeCardAndProceed(it); return; }
      setTimeout(poll, 400);
    }
    setTimeout(poll, 400);
  }

  function textValidation(box, text, isTodo) {
    var p = el("div", "validation-text");
    if (isTodo) { var b = el("span", "todo-badge", "TODO"); p.appendChild(b); p.appendChild(document.createTextNode(" ")); }
    p.appendChild(document.createTextNode(text));
    box.appendChild(p);
  }

  // Rob, 23 Nov 2026 (revised interaction rule): answer options are NOT read
  // aloud and do NOT light up one by one — they appear together. The question
  // clip speaks the question only. spotlight() is therefore a no-op; the
  // calls remain so renderers keep their shape.
  function spotlight(buttons, cardState) {
    buttons.forEach(function (b) { b.classList.remove("spotlight"); });
  }

  /* ---------------- renderers ---------------- */

  var RENDERERS = {

    /* Binary — wanted/affirmative answer on the RIGHT (manifest order is left, right). */
    binary: function (it) {
      var ctx = openCard(it), card = ctx.card;
      addQuestion(card, it, null, true);
      if (it.audio && it.audio.question) playNarration(it.audio.question);
      var row = el("div", "opt-row");
      card.appendChild(row);
      var box = addValidation(card);
      var state = { done: false };
      var buttons = it.options.map(function (opt) {
        var b = el("button", "opt-btn center" + (opt.accent === "green" ? " green" : ""), opt.label);
        b.addEventListener("click", function () {
          if (state.done) return;
          state.done = true;
          buttons.forEach(function (x) { x.classList.add("dim"); });
          b.classList.remove("dim"); b.classList.add("picked");
          recordAnswer(it, { option: opt.id, label: opt.label });
          showValidation(box, it, function (bx) { textValidation(bx, it.validations[opt.id] || ""); });
          if (it.audio && it.audio.responses) playNarration(it.audio.responses[opt.id]);
        });
        row.appendChild(b);
        return b;
      });
      S.currentCard = { interaction: it, answer: function (id) {
        buttons.forEach(function (b, i) { if (it.options[i].id === id) b.click(); });
      }, continue: function () { var btn = box.querySelector("button.btn-primary"); if (btn) btn.click(); else closeCardAndProceed(it); } };
      spotlight(buttons, state);
    },

    /* Hook choice (I-00) — the binary card's exact contract (question
       clip speaks the question only, options appear together and are
       never read aloud, tap records and plays the tailored validation,
       auto-continue with no Continue button) with the three doors
       stacked full-width: Rob's choice text as the main line and its
       step as the blue-word sub-line beneath it. */
    hookchoice: function (it) {
      var ctx = openCard(it), card = ctx.card;
      addQuestion(card, it, null, true);
      if (it.audio && it.audio.question) playNarration(it.audio.question);
      var stack = el("div", "hook-opts");
      card.appendChild(stack);
      var box = addValidation(card);
      var state = { done: false };
      var buttons = it.options.map(function (opt) {
        var b = el("button", "opt-btn hook-opt");
        b.appendChild(el("span", "opt-main", opt.label));
        if (opt.step) {
          /* Rob's choice text carries the step in parentheses —
             rendered as his sub-line, last word in brand blue per
             the house headline rule. The words are his, unchanged. */
          var st = el("span", "hook-opt-step");
          var parts = String(opt.step).split(" ");
          st.appendChild(document.createTextNode("(" + parts[0] + " "));
          st.appendChild(el("span", "hook-blue", parts.slice(1).join(" ")));
          st.appendChild(document.createTextNode(")"));
          b.appendChild(st);
        }
        b.addEventListener("click", function () {
          if (state.done) return;
          state.done = true;
          buttons.forEach(function (x) { x.classList.add("dim"); });
          b.classList.remove("dim"); b.classList.add("picked");
          recordAnswer(it, { option: opt.id, label: opt.label + " (" + opt.step + ")" });
          if (it.audio && it.audio.responses) {
            /* Silence the question outright before the validation
               starts (silenceNarrationHard) — a tap mid-question must
               never leave two Aria voices sounding at once.
               Item 1 hardening (8 Dec 2026): the response clip starts
               BEFORE showValidation arms the auto-continue watcher, so
               the watcher is armed against the real clip — armed
               first, it could poll before the clip existed and take
               its ~5s no-clip fallback against a 6.9-9.5s validation,
               cutting the validation off. */
            silenceNarrationHard();
            playNarration(it.audio.responses[opt.id]);
          }
          showValidation(box, it, function (bx) { textValidation(bx, it.validations[opt.id] || ""); });
        });
        stack.appendChild(b);
        return b;
      });
      S.currentCard = { interaction: it, answer: function (id) {
        buttons.forEach(function (b, i) { if (it.options[i].id === id) b.click(); });
      }, continue: function () { var btn = box.querySelector("button.btn-primary"); if (btn) btn.click(); else closeCardAndProceed(it); } };
      spotlight(buttons, state);
    },

    /* Ranking — tap in order; each tap assigns the next rank. I-02 reveals the
       accredited figure per tap and the true order at the end; I-08 (variant
       "personal") ranks the viewer's own spending, no figures. */
    ranking: function (it) {
      var ctx = openCard(it), card = ctx.card;
      addQuestion(card, it);
      var grid = el("div", "opt-grid");
      card.appendChild(grid);
      var box = addValidation(card);
      var state = { done: false };
      var picks = [];
      var byId = {};
      var buttons = it.options.map(function (opt) {
        var b = el("button", "opt-btn");
        var badge = el("span", "rank-badge empty", "");
        var main = el("span", "opt-main", opt.label);
        b.appendChild(badge); b.appendChild(main);
        b.addEventListener("click", function () {
          if (state.done || picks.indexOf(opt.id) >= 0) return;
          picks.push(opt.id);
          badge.classList.remove("empty");
          badge.textContent = String(picks.length);
          b.classList.add("picked");
          if (opt.figure) {
            var fig = el("span", "fig", opt.figure);
            b.appendChild(fig);
          }
          if (picks.length === it.options.length) {
            state.done = true;
            var value = { order: picks.slice() };
            if (it.variant !== "personal") value.topPick = picks[0];
            recordAnswer(it, value);
            showValidation(box, it, function (bx) {
              if (it.variant === "personal") {
                bx.appendChild(el("div", "validation-headline", it.validationHeadline || ""));
                textValidation(bx, it.validationBody || "");
              } else {
                textValidation(bx, it.validationIntro || "");
                var list = el("ul", "reveal-list");
                it.options.slice().sort(function (a, b2) { return a.trueRank - b2.trueRank; }).forEach(function (o) {
                  var li = el("li");
                  li.appendChild(el("span", null, o.trueRank + ". " + o.label));
                  var amt = el("span", "amt", o.figure + (o.figureNote ? " — " + o.figureNote : ""));
                  li.appendChild(amt);
                  list.appendChild(li);
                });
                bx.appendChild(list);
                textValidation(bx, it.validationClose || "");
              }
            });
          }
        });
        byId[opt.id] = b;
        grid.appendChild(b);
        return b;
      });
      var reset = el("button", "skip-link", "Start over");
      reset.addEventListener("click", function () {
        if (state.done) return;
        picks = [];
        buttons.forEach(function (b) {
          b.classList.remove("picked");
          var badge = b.querySelector(".rank-badge");
          badge.classList.add("empty"); badge.textContent = "";
          var fig = b.querySelector(".fig"); if (fig) fig.remove();
        });
      });
      card.appendChild(reset);
      S.currentCard = { interaction: it, answer: function (orderIds) {
        orderIds.forEach(function (id) { if (byId[id]) byId[id].click(); });
      }, continue: function () { var btn = box.querySelector("button.btn-primary"); if (btn) btn.click(); } };
      spotlight(buttons, state);
    },

    /* Best-Year rows (I-03) — tap each career year to reveal the published
       median, then place your own household on the same line. */
    bestyear: function (it) {
      var ctx = openCard(it), card = ctx.card;
      card.appendChild(el("div", "card-title", it.title));
      card.appendChild(el("div", "card-instruction", it.needLine));
      var rowsWrap = el("div", "rows-reveal");
      card.appendChild(rowsWrap);
      var revealed = 0;
      var bandWrap = null, box = null;
      var exploreCareerFn = null;
      it.rows.forEach(function (r) {
        var row = el("button", "opt-btn");
        row.appendChild(el("span", "opt-main", r.label));
        row.appendChild(el("span", "fig", "Tap to reveal"));
        row.addEventListener("click", function () {
          if (row.dataset.done) return;
          row.dataset.done = "1";
          row.querySelector(".fig").textContent = (r.approx ? "≈" : "") + fmtMoney(r.amount);
          row.classList.add("picked");
          revealed++;
          if (revealed === it.rows.length) finishRows();
        });
        rowsWrap.appendChild(row);
      });
      function finishRows() {
        var short = el("div", "ry-row short");
        short.appendChild(el("span", null, "Still short of the $133,000 a family needs"));
        short.appendChild(el("span", "amt", fmtMoney(it.shortfall)));
        var wrap = el("div", "rows-reveal");
        wrap.appendChild(short);
        card.insertBefore(wrap, rowsWrap.nextSibling);
        card.appendChild(el("p", "credit-line", it.credit));
        card.appendChild(el("div", "validation-text", it.closeLine));
        /* Occupation Explorer — the careers themselves, on the same need
           line. Only published BLS medians are shown; degree cost/time
           render only when the data exists (see manifest careersTodo). */
        if (it.careers && it.careers.length) {
          card.appendChild(el("div", "card-question", it.explorerTitle || "Now look at the careers themselves."));
          var sel = document.createElement("select");
          sel.className = "career-select";
          sel.setAttribute("aria-label", "Pick a career");
          var ph = document.createElement("option");
          ph.value = "";
          ph.textContent = it.explorerPrompt || "Pick a career…";
          sel.appendChild(ph);
          it.careers.forEach(function (c) {
            var o = document.createElement("option");
            o.value = c.id;
            o.textContent = c.label;
            sel.appendChild(o);
          });
          card.appendChild(sel);
          var panel = el("div", "career-panel");
          panel.hidden = true;
          card.appendChild(panel);
          var renderCareer = function (c) {
            panel.replaceChildren();
            panel.appendChild(el("div", "career-name", c.label));
            var med = el("div", "career-row");
            med.appendChild(el("span", null, "Median pay"));
            med.appendChild(el("span", "amt", fmtMoney(c.median) + " / yr"));
            panel.appendChild(med);
            var gap = (it.need || 133000) - c.median;
            var cmp = el("div", "career-row " + (gap > 0 ? "short" : "clear"));
            if (gap > 0) {
              cmp.appendChild(el("span", null, "Short of the $133,000 a family needs"));
              cmp.appendChild(el("span", "amt", fmtMoney(gap)));
            } else {
              cmp.appendChild(el("span", null, "Above the $133,000 a family needs"));
              cmp.appendChild(el("span", "amt", fmtMoney(-gap)));
            }
            panel.appendChild(cmp);
            if (c.degreeTime || c.degreeCost) {
              var deg = el("div", "career-row");
              deg.appendChild(el("span", null, "The degree"));
              deg.appendChild(el("span", "amt", [c.degreeTime, c.degreeCost].filter(Boolean).join(" · ")));
              panel.appendChild(deg);
            }
            if (c.source) panel.appendChild(el("p", "credit-line", c.source));
            panel.hidden = false;
            panel.scrollIntoView({ block: "nearest" });
          };
          exploreCareerFn = function (careerId) {
            var found = null;
            it.careers.forEach(function (x) { if (x.id === careerId) found = x; });
            if (!found) return;
            sel.value = careerId;
            renderCareer(found);
          };
          sel.addEventListener("change", function () { if (sel.value) exploreCareerFn(sel.value); });
          if (it.explorerCredit) card.appendChild(el("p", "credit-line", it.explorerCredit));
        }
        card.appendChild(el("div", "card-question", it.personalPrompt));
        bandWrap = el("div", "opt-grid two-col");
        card.appendChild(bandWrap);
        box = addValidation(card);
        it.bands.forEach(function (band) {
          var b = el("button", "opt-btn center", band.label);
          b.addEventListener("click", function () {
            bandWrap.querySelectorAll(".opt-btn").forEach(function (x) { x.classList.add("dim"); });
            b.classList.remove("dim"); b.classList.add("picked");
            recordAnswer(it, { band: band.id, label: band.label });
            var v = it.validations[band.id] || "";
            showValidation(box, it, function (bx) { textValidation(bx, v, v.indexOf("TODO") === 0); });
          });
          bandWrap.appendChild(b);
        });
        bandWrap.scrollIntoView({ block: "nearest" });
      }
      S.currentCard = { interaction: it, answer: function (bandId) {
        rowsWrap.querySelectorAll(".opt-btn").forEach(function (r) { r.click(); });
        if (bandWrap) bandWrap.querySelectorAll(".opt-btn").forEach(function (b, i) { if (it.bands[i].id === bandId) b.click(); });
      }, explore: function (careerId) { if (exploreCareerFn) exploreCareerFn(careerId); },
      continue: function () { if (box) { var btn = box.querySelector("button.btn-primary"); if (btn) btn.click(); } } };
    },

    /* Single-pick (I-04 Jar lids) — B13 (27 Nov 2026). This card was
       multi-select + Done until tonight. The owner tapped one lid on his
       phone, the flow moved forward, and he ruled that behavior is the
       design: "even if there's more than one that they think about,
       probably the first one tells us the most." So a tap on any one of
       the four lids now records that single pick and immediately shows
       AND plays that lid's tailored response (Rob's approved revised set;
       see the manifest's validationNote/audioNote) — before the
       three-steps beat that opens the next section (Rob's ordering rule)
       — then auto-continues like every validation card.
       B13 diagnosis: in the shipped multi-select build, no option tap
       could submit the card — the tap handler only toggled a selection
       map, the sole submit path was the Done button's own click handler,
       and a full listener audit shows no card/document/keyboard/form path
       around it; B10 (inner markup + CSS) and B12 (the fourth option)
       never touched that logic (verified by diff against the pre-B10
       build). What the owner felt was the built flow: tap a lid, tap
       Done directly under the grid, the validation plays, and this
       card's no-Continue auto-resume carries the film on by itself.
       The 'multiple' and 'none' responses are now unreachable — their
       text and audio stay in the manifest and assets, unreferenced here.
       Until a lid is tapped there is nothing to submit: the card simply
       waits for a tap (the only other way off is "Watch this section
       again", as before — no skip was added). The manifest type name
       stays "multiselect" and the recorded value keeps its established
       shape { selected: [id], labels: [title], response: id }, so
       tap_answered, capture_submitted and the recap read the single pick
       exactly as they read picks before.
       B12 (27 Nov 2026): the fourth lid, THE GOLDEN LID, carries no step
       line (it is not tied to one step), so the step block renders only
       when the option carries one — the original three are unchanged. */
    multiselect: function (it) {
      var ctx = openCard(it), card = ctx.card;
      addQuestion(card, it, null, true);
      if (it.audio && it.audio.question) playNarration(it.audio.question);
      var grid = el("div", "opt-grid");
      /* B45 (30 Nov 2026) + B48 final words (Rob, 1 Dec 2026): the
         four-lid card's BUTTONS show the lid title plus ONE short
         descriptor line at EVERY width. Field evidence (a real viewer
         on Amy Loveless Mayo's link, Android Chrome): the four lids
         as tall stacked cards — title + three bullets + step line
         each — pushed lids 3 and 4 below the fold behind the grid's
         internal scroll. The first trim (B45) still read as demeaning
         to Rob: the line under the title is where a viewer admits
         something about themselves, so it must be safe to tap. The
         lines in LID_BUTTON_LINE are Rob's locked final words. Two of
         them ("No one's ever shown me how." / "I'm not sure where to
         start.") are NOT among the card's bullets, so for those lids
         the renderer appends a dedicated .lid-desc-line element;
         where the line IS one of the bullets (Money, Golden) that
         bullet is marked .lid-desc instead. Every bullet still
         renders in the DOM, in manifest order (B10's structure
         assertions stand) — the CSS displays only the one descriptor
         line on the buttons; the full bullet text lives on in the
         validations and the recap. At phone widths the card ALSO
         takes the B45 2x2 quadrant layout (one and two across the
         top, three and four across the bottom, equal cells) and
         drops the step footer (the measured fold budget at 360x740
         has no room for it — the step connection lives in the
         validation and the film); desktop keeps the stacked layout
         and the step line. B50 (Rob, 1 Dec 2026) SUPERSEDES the
         desktop half of that sentence: the step line is stripped on
         desktop too — see the B50 note at the render site below. */
      /* B49 (Rob, 1 Dec 2026): the button lines are now Rob's full
         two-sentence descriptors — the honest admission plus its
         "Ready to…" beat — and the manifest bullets carry exactly
         these strings (one per lid), so each is marked .lid-desc and
         shown whole. Titles in the manifest are the LID titles;
         the renderer still prefixes the number. Spec:
         files/i04-lid-copy-and-order-change-20261201.md. */
      var LID_BUTTON_LINE = {
        money: "Check to check. Ready to make my everyday spending work for me.",
        ability: "No one's ever shown me how. Ready to learn from proven mentors.",
        opportunity: "I'm not sure where to start. Ready to plug into a simple system.",
        golden: "My income stops when I stop. Ready to multiply my time and influence."
      };
      if (it.options.length === 4) { grid.classList.add("quad"); card.classList.add("card-quad"); }
      card.appendChild(grid);
      var answered = false;
      var box = addValidation(card);
      it.options.forEach(function (opt, i) {
        var b = el("div", "opt-btn"); b.setAttribute("role", "button"); b.setAttribute("tabindex", "0");
        /* B10 (27 Nov 2026): block-level structure — the heading is a block
           at the TOP of the group, then the bullets, then the step line,
           all in normal flow. The old span + <br> structure let a group's
           heading paint over the previous group's last bullet when the
           grid compressed the buttons on a phone (Randy's screenshot). */
        var main = el("div", "opt-main lid-main");
        main.appendChild(el("div", "lid-title", (i + 1) + ". " + opt.title));
        if (opt.bullets && opt.bullets.length) {
          var lidList = el("ul", "lid-bullets");
          /* B48: choose the descriptor the button shows (see
             LID_BUTTON_LINE above). Every bullet still renders, in
             manifest order — the CSS displays only the descriptor.
             If the locked line is one of the bullets, that bullet is
             marked .lid-desc; if it is not, a dedicated .lid-desc-line
             element is appended after the list. Fallback for a future
             option with no locked line: its first bullet is marked,
             so a button is never left wordless. */
          var descMarked = false;
          opt.bullets.forEach(function (t) {
            var li = el("li", null, t);
            if (LID_BUTTON_LINE[opt.id] === t) { li.classList.add("lid-desc"); descMarked = true; }
            lidList.appendChild(li);
          });
          if (!descMarked && !LID_BUTTON_LINE[opt.id] && lidList.children.length) lidList.children[0].classList.add("lid-desc");
          main.appendChild(lidList);
          if (!descMarked && LID_BUTTON_LINE[opt.id]) {
            main.appendChild(el("div", "lid-desc-line", LID_BUTTON_LINE[opt.id]));
          }
        } else if (opt.quote) {
          main.appendChild(el("div", "lid-quote", "“" + opt.quote + "”"));
        }
        /* B50 (Rob, 1 Dec 2026): NO step footer at any width. The
           desktop stacked layout kept the "Step 1 — Wealth Savings"
           line under lids 1-3 after B49 (phones already dropped it);
           Rob ruled it stripped on desktop too, so the button's
           visible copy is exactly the numbered title + his
           descriptor, nothing else. The manifest still carries each
           option's step string — the step connection lives in the
           spoken validation and the film, not on the button. */
        b.appendChild(main);
        b.addEventListener("click", function () {
          if (answered) return;
          answered = true;
          b.classList.add("picked");
          recordAnswer(it, { selected: [opt.id], labels: [opt.title], response: opt.id });
          grid.hidden = true;
          showValidation(box, it, function (bx) { textValidation(bx, (it.validations && it.validations[opt.id]) || ""); });
          if (it.audio && it.audio.responses) playNarration(it.audio.responses[opt.id]);
        });
        grid.appendChild(b);
      });
      S.currentCard = { interaction: it, answer: function (idOrIds) {
        var id = Array.isArray(idOrIds) ? idOrIds[0] : idOrIds;
        grid.querySelectorAll(".opt-btn").forEach(function (b, i) { if (it.options[i].id === id) b.click(); });
      }, continue: function () { var btn = box.querySelector("button.btn-primary"); if (btn) btn.click(); else closeCardAndProceed(it); } };
    },

    /* Guess games (I-05 / I-06) — the NEXT hearing clip is the reveal, so there
       is deliberately no answer card: pick, lock in, film resumes. */
    quiz: function (it) {
      var ctx = openCard(it), card = ctx.card;
      addQuestion(card, it);
      var grid = el("div", "opt-grid two-col");
      card.appendChild(grid);
      var state = { done: false };
      var buttons = it.options.map(function (opt) {
        var b = el("button", "opt-btn");
        b.appendChild(el("span", "opt-letter", opt.label));
        b.appendChild(el("span", "opt-main", opt.text));
        b.addEventListener("click", function () {
          if (state.done) return;
          state.done = true;
          buttons.forEach(function (x, i) {
            if (it.options[i].id === it.answer) x.classList.add("correct");
            else if (x !== b) x.classList.add("dim");
          });
          b.classList.add("picked");
          recordAnswer(it, { option: opt.id, text: opt.text, correct: opt.id === it.answer });
          setTimeout(function () { closeCardAndProceed(it); }, 1100);
        });
        grid.appendChild(b);
        return b;
      });
      S.currentCard = { interaction: it, answer: function (id) {
        buttons.forEach(function (b, i) { if (it.options[i].id === id) b.click(); });
      }, continue: function () {} };
      spotlight(buttons, state);
    },

    /* Royal Calculator (I-09) — the viewer's own numbers only. Categories that
       match their Tap 2 ranking come first, in their order (carry-forward). */
    calculator: function (it) {
      var ctx = openCard(it), card = ctx.card;
      card.classList.add("card-calc");
      /* B55 (2 Dec 2026): the narrator explains the calculator while the
         card is open (manifest audio.question — Rob's approved text:
         the pre-filled typicals, the 2.5% floor, top-rate figuring, the
         "That's my number" tap). playNarration is the shared card-audio
         path every other card's opening audio uses: it plays over the
         OPEN card, the card stays fully usable while it plays, and the
         readback chain (or leaving the card) replaces/stops it through
         the same stopNarration plumbing. No gating is added. */
      if (it.audio && it.audio.question) playNarration(it.audio.question);
      /* B56 (5 Dec 2026) — Rob's calculator UX rebuild. His directives,
         from filming the card on his MacBook and his phone:
         (1) ENTRY IS A BINARY CHOICE. The card used to open straight
             into eight fields with the deck's big Play sitting under
             it and (after 60 idle seconds) the ghost skip — three
             competing ways out, and "Play is confusing". The card now
             opens on a gate carrying exactly two choices: "Do the
             calculator" and "Skip this question". "That's my number"
             exists only inside the calculator, as its confirm. (The
             wrap-level 60s idle skip stays as the standing escape in
             both phases — it is the same single skip choice.)
         (2) NOTHING COVERS THE CONTROLS. There is no popup keypad:
             amounts edit through the −/+ steppers (now full 44px
             touch targets) or by tapping the field, which uses the
             device's NATIVE keyboard (inputmode="numeric"); while a
             field is focused the app tracks visualViewport so the
             pinned action bar stays above the keyboard, and the
             active row scrolls into view inside the rows region.
         (3) STATIC CONTROLS. The category rows are the ONLY scrolling
             region. A pinned action bar at the card's bottom holds
             the live take-back total and "That's my number" — always
             visible, never moving, in every state. The bar's copy is
             reduced to the label line + the number big: the
             takeBackLine paragraph that used to duplicate the claim
             inside the box is gone from the bar (it still closes the
             readback, as before).
         (4) TWO-LINE ROWS, mobile-first: line 1 is the category name
             + its brand reminder list; line 2 is the rate range, the
             row's own live take-back figure (green), the amount field
             and the steppers — every control exposed, no squeeze.
         (5) NO $0 REVEAL. Submitting with every field at zero used to
             record backMonthly = 0, and that stored zero then drove
             the film's reveal chips and the enrollment line — a $0/mo
             · $0/yr figure sitting next to the viewer's real category
             values (Rob's catch). A zero entry now records NOTHING:
             the readback plays opener + bridge only (the manifest's
             documented zero-entry behaviour), and downstream screens
             fall back to the film's $63/$756 example, never a zero.
             (The reveal chips already read through calcResultMonthly,
             where a stored 0 counts as no result; the enrollment
             screen's calc line now takes the same guard.) */
      /* CALCFIX (6 Dec 2026) — supersedes B56 points (2)/(3) in part.
         Rob filmed a real viewer (Manase) working this card: the
         category list scrolled inside a small inner window, he kept
         trying to scroll the whole screen and getting stuck, could
         not work the amounts, and finally just tapped "That's my
         number" on the defaults. His prescription: the whole screen
         scrolls, the calculator takes almost the whole screen, the
         empty space at the top and bottom goes, everything bigger.
         So: while this card is open the player screen carries
         .calc-open (phone widths: header + transport stand down —
         setCalcMode at openCard), the rows region no longer scrolls
         at all, and the CARD is the single scroll surface with the
         take-back box and "That's my number" at the end of that same
         scroll (the pinned bar is retired — nothing is trapped
         behind an inner scroll). Rows, fields and steppers are
         enlarged in the CALCFIX CSS block. The gate, the math, the
         readback and the zero-entry rule are exactly as B56 left
         them. */
      var cats = it.categories.slice();
      var ranked = (S.answers.tap2_spending_ranking && S.answers.tap2_spending_ranking.order) || [];
      cats.sort(function (a, b) {
        var ai = ranked.indexOf(a.id), bi = ranked.indexOf(b.id);
        if (ai >= 0 && bi >= 0) return ai - bi;
        if (ai >= 0) return -1;
        if (bi >= 0) return 1;
        return 0;
      });
      var inputs = {}, backEls = {}, resultEl = null;
      /* Result math (Rob, re-confirmed 25 Nov 2026): each category is figured
         at that category's TOP cash-back rate (rateData.maxPct — the highest
         classified merchant rate in the category), summed across categories.
         2.5% is the floor only: it is the rate used for a category with no
         higher classified rate (Utilities) and is never presented as "the
         rate". floorBack is still computed and recorded for reference. */
      function catTopRate(c) {
        return (c.rateData && c.rateData.maxPct != null ? c.rateData.maxPct : it.floorRate * 100) / 100;
      }
      function totals() {
        var amounts = {}, total = 0, back = 0;
        cats.forEach(function (c) {
          var v = parseFloat(inputs[c.id] ? inputs[c.id].value : "") || 0;
          amounts[c.id] = v; total += v; back += v * catTopRate(c);
        });
        return { amounts: amounts, total: total, back: back, floorBack: total * it.floorRate };
      }
      function updateResult() {
        var t = totals();
        cats.forEach(function (c) {
          var bEl = backEls[c.id];
          if (!bEl) return;
          var v = t.amounts[c.id] || 0;
          bEl.textContent = v > 0 ? "+" + fmtMoney(v * catTopRate(c)) + (langES() ? "/mes" : "/mo") : "";
        });
        if (!resultEl) return;
        if (t.total <= 0) { resultEl.hidden = true; return; }
        resultEl.replaceChildren();
        var rLabel = it.resultLabel || it.resultFloorLabel;
        if (viewer.name) rLabel = viewer.name + " — " + rLabel;
        resultEl.appendChild(el("div", null, rLabel));
        resultEl.appendChild(el("div", "big", fmtMoney(t.back) + (langES() ? "/mes · " : "/mo · ") + fmtYearlyFromMonthly(t.back) + (langES() ? "/año" : "/yr")));
        /* Final-pass audit (5 Dec 2026): the design of record requires the
           reveal to state explicitly that this number is money the financial
           matrix is currently taking from the viewer and the offer is to
           TAKE IT BACK. That framing is the manifest's resultLabel (above)
           — screen text only; no voice clip speaks a figure, so screen and
           voice can never disagree. (B56: the takeBackLine paragraph that
           also sat in this box repeated the same claim a second time —
           the duplication Rob filmed — so the bar now carries the label
           line and the number only; the takeBackLine still closes the
           readback below.) */
        resultEl.hidden = false;
      }
      /* Native-keyboard fit (B56): while a calculator field is focused,
         the app box tracks the visual viewport, so the stage — and the
         pinned action bar at the card's bottom — ride above the device
         keyboard instead of being covered by it. Fully guarded: no
         visualViewport (test shims, older browsers) means no-op, and
         the fit disarms itself if the card ever leaves the document
         (the keyboard closing on card exit fires the resize that runs
         the check). */
      var kbCleanup = null, kbArmed = false;
      function armKeyboardFit() {
        if (kbArmed) return;
        var vv = null, app = $("app");
        try { vv = window.visualViewport; } catch (e) { /* shim */ }
        if (!vv || !vv.addEventListener || !app || !app.style) return;
        kbArmed = true;
        var apply = function () {
          if (typeof document.contains === "function" && !document.contains(card)) { disarmKeyboardFit(); return; }
          app.style.height = vv.height + "px";
          app.style.minHeight = vv.height + "px";
        };
        try { vv.addEventListener("resize", apply); } catch (e) { kbArmed = false; return; }
        kbCleanup = function () { try { vv.removeEventListener("resize", apply); } catch (e) { /* gone */ } };
        apply();
      }
      function disarmKeyboardFit() {
        if (kbCleanup) { kbCleanup(); kbCleanup = null; }
        kbArmed = false;
        var app = $("app");
        if (app && app.style) { app.style.height = ""; app.style.minHeight = ""; }
      }
      function scrollRowIntoView(wrap, row) {
        /* CALCFIX (6 Dec 2026): the rows region no longer scrolls —
           the CARD is the calculator's one scroll surface — so the
           focused row is scrolled into view inside the card. Rect
           math first (exact in every real layout); the offsetTop
           fallback keeps the DOM-shim rigs harmless. */
        try {
          if (!row || !card) return;
          if (typeof row.getBoundingClientRect === "function" &&
              typeof card.getBoundingClientRect === "function") {
            var rr = row.getBoundingClientRect(), cr = card.getBoundingClientRect();
            if (rr.top < cr.top + 6) card.scrollTop -= (cr.top + 6 - rr.top);
            else if (rr.bottom > cr.bottom - 6) card.scrollTop += (rr.bottom - (cr.bottom - 6));
            return;
          }
          if (typeof row.offsetTop === "number") {
            var top = row.offsetTop, bot = top + (row.offsetHeight || 0);
            if (top < card.scrollTop || bot > card.scrollTop + card.clientHeight) {
              card.scrollTop = Math.max(0, top - 6);
            }
          }
        } catch (e) { /* shim */ }
      }
      function submit() {
        disarmKeyboardFit();
        try { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); } catch (e) { /* shim */ }
        var t = totals();
        var backMo = Math.round(t.back * 100) / 100;
        var rb = it.resultReadback;
        if (t.total > 0) {
          var floorMo = Math.round(t.floorBack * 100) / 100;
          var calcBranch = calculatorBranch(backMo);
          recordAnswer(it, { amounts: t.amounts, totalMonthly: t.total, backMonthly: backMo, floorBackMonthly: floorMo, branch: calcBranch });
          emitEvent("calculator_completed", { monthly: backMo, annual: Math.round(backMo * 12 * 100) / 100, branch: calcBranch });
        }
        if (!rb) { closeCardAndProceed(it); return; }
        /* Result readback (Batch 3 draft lines): the opener plays aloud; the
           variant line is personalized TEXT — recorded audio cannot speak the
           viewer's own figures. Variant by the top-rate result (thresholds are
           Muse's draft suggestion, flagged in the manifest). A zero entry
           records nothing and reads opener + bridge only (B56, above). */
        var key = backMo < rb.thresholds.smallBelowMonthly ? "small"
          : (backMo <= rb.thresholds.midUpToMonthly ? "mid" : "large");
        card.replaceChildren();
        card.appendChild(el("div", "validation-headline", rb.opener));
        var rbVariants = (countryCA() && rb.variantsCA) ? rb.variantsCA : rb.variants;
        if (t.total > 0 && rbVariants[key]) {
          var vtext = rbVariants[key]
            .replace("{monthly}", fmtMoney(backMo))
            .replace("{yearly}", fmtYearlyFromMonthly(backMo));
          card.appendChild(el("p", "validation-text", vtext));
        }
        if (rb.bridge) card.appendChild(el("p", "validation-text", rb.bridge));
        if (it.takeBackLine) card.appendChild(el("p", "validation-text calc-takeback", it.takeBackLine));
        /* B35 (Rob, 30 Nov 2026 — supersedes the post-response
           Continue button): once the response narration below
           finishes reading the viewer's number, the film moves
           forward on its own — armAutoContinue, the exact mechanism
           the validation-style cards use (proceed ~0.8s after the
           narration chain ends, with the same no-audio fallback and
           hard cap). The INPUT phase is untouched: the viewer takes
           as long as they need and taps "That's my number" when
           ready. (The Dream Board keeps its proceed control — Rob
           did not change that.) */
        armAutoContinue(it);
        /* Rob, live test 26 Nov: the result must READ the response aloud,
           not just show it. The exact figures stay on screen (recorded audio
           cannot speak the viewer's own numbers); the voice reads the full
           response around them: opener, the branch variant, the bridge.
           A zero entry has no variant (text or voice) — opener + bridge. */
        var chain = [];
        if (rb.openerAudio) chain.push(rb.openerAudio);
        var rbAudio = (countryCA() && rb.variantAudioCA) ? rb.variantAudioCA : rb.variantAudio;
        if (t.total > 0 && rbAudio && rbAudio[key]) chain.push(rbAudio[key]);
        if (rb.bridgeAudio) chain.push(rb.bridgeAudio);
        if (chain.length) playNarrationChain(chain);
      }
      function applyAmounts(amounts) {
        cats.forEach(function (c) { if (amounts[c.id] != null && inputs[c.id]) inputs[c.id].value = String(amounts[c.id]); });
        updateResult();
        submit();
      }
      function showCalculator() {
        card.replaceChildren();
        card.appendChild(el("div", "card-title", it.title));
        addQuestion(card, it, null, true);
        var wrap = el("div", "calc-rows");
        card.appendChild(wrap);
        inputs = {}; backEls = {};
        cats.forEach(function (c) {
          var row = el("div", "calc-row");
          var top = el("div", "calc-row-top");
          top.appendChild(el("label", null, c.label));
          if (c.reminders) {
            top.appendChild(el("span", "calc-reminders", tx("Things like: ") + c.reminders));
          }
          row.appendChild(top);
          var controls = el("div", "calc-row-controls");
          if (c.rateNote) {
            /* Compact rate display (25 Nov 2026): the row shows the RANGE only
               ("2.5% to 22%") — Rob's re-confirmed design displays the range;
               the full note with the typical/median stays in the manifest data
               (rateData) and in the Utilities floor wording. */
            var rn = c.rateNote.replace(/^Cash back /, "").replace(/ — typical .*$/, "").replace(/^Recompensas del /, "").replace(/ — típico: .*$/, "");
            controls.appendChild(el("span", "calc-rate", rn));
          }
          var back = el("span", "calc-row-back", "");
          controls.appendChild(back);
          var money = el("span", "money", "$");
          var inp = document.createElement("input");
          /* B56: the field itself carries no popup — tapping it opens the
             device's NATIVE numeric keyboard (inputmode), never a custom
             keypad over the controls. type=text keeps the field's value
             handling identical across browsers; the B55 16px rule (CSS)
             still prevents any iOS focus zoom. */
          inp.type = "text"; inp.inputMode = "numeric"; inp.setAttribute("inputmode", "numeric");
          inp.setAttribute("pattern", "[0-9]*"); inp.setAttribute("autocomplete", "off");
          inp.placeholder = "0"; inp.setAttribute("aria-label", c.label + (langES() ? " gasto mensual" : " monthly spend"));
          /* Item 28 (Rob, 24 Nov): pre-fill with the typical household numbers
             that sum to the film's $2,520/mo example. */
          if (c.default != null) inp.value = String(c.default);
          money.appendChild(inp);
          controls.appendChild(money);
          var stepper = el("span", "calc-stepper");
          [["\u2212", -10], ["+", 10]].forEach(function (sb) {
            var b = el("button", "step-btn", sb[0]);
            b.setAttribute("aria-label", langES() ? (sb[1] < 0 ? "Disminuir " : "Aumentar ") + c.label + " en $10" : (sb[1] < 0 ? "Decrease " : "Increase ") + c.label + " by $10");
            b.addEventListener("click", function () {
              var v = (parseFloat(inp.value) || 0) + sb[1];
              if (v < 0) v = 0;
              inp.value = String(v);
              updateResult();
            });
            stepper.appendChild(b);
          });
          controls.appendChild(stepper);
          row.appendChild(controls);
          wrap.appendChild(row);
          inputs[c.id] = inp;
          backEls[c.id] = back;
          inp.addEventListener("input", updateResult);
          inp.addEventListener("focus", function () {
            try { inp.select(); } catch (e) { /* no-op */ }
            armKeyboardFit();
            setTimeout(function () { scrollRowIntoView(wrap, row); }, 300);
          });
          inp.addEventListener("blur", function () {
            setTimeout(function () {
              var a = null;
              try { a = document.activeElement; } catch (e) { /* shim */ }
              if (!a || (card.contains && !card.contains(a))) disarmKeyboardFit();
            }, 0);
          });
        });
        /* The action bar: the live take-back total and the "That's my
           number" confirm. B56 pinned it under a rows scroller;
           CALCFIX (6 Dec 2026) retired the inner scroller, so the bar
           is simply the last stop of the card's single scroll —
           reached by the same one surface as every category, never
           trapped behind a scroll region of its own. */
        var bar = el("div", "calc-actionbar");
        resultEl = el("div", "calc-result");
        resultEl.hidden = true;
        bar.appendChild(resultEl);
        var doneBtn = el("button", "btn btn-primary calc-done", tx("That's my number ▶"));
        doneBtn.addEventListener("click", submit);
        bar.appendChild(doneBtn);
        card.appendChild(bar);
        updateResult();
        S.currentCard = { interaction: it, answer: applyAmounts, continue: function () { closeCardAndProceed(it); } };
      }
      function showGate() {
        resultEl = null; inputs = {}; backEls = {};
        card.replaceChildren();
        card.appendChild(el("div", "card-title", it.title));
        addQuestion(card, it, null, true);
        /* B56 entry gate: exactly two choices, per Rob's directive —
           go through the calculator, or skip the question. No Play
           (the deck's Play under the card read as a third option and
           confused him), no "That's my number" (it lives inside the
           calculator as the confirm, and only there). */
        var gate = el("div", "calc-gate");
        var doBtn = el("button", "btn btn-primary btn-big calc-gate-do", tx("Do the calculator"));
        doBtn.addEventListener("click", function () { showCalculator(); });
        gate.appendChild(doBtn);
        var skipBtn = el("button", "btn btn-ghost calc-gate-skip", tx("Skip this question"));
        skipBtn.addEventListener("click", function () { disarmKeyboardFit(); closeCardAndProceed(it); });
        gate.appendChild(skipBtn);
        card.appendChild(gate);
        S.currentCard = { interaction: it, answer: function (amounts) {
          showCalculator();
          applyAmounts(amounts);
        }, continue: function () { showCalculator(); } };
      }
      showGate();
    },

    /* Dream Board (I-10) — one category at a time: gallery pick, own-photo
       upload, or type-your-own; then the collage board + image exports.
       Uploaded photos never leave the device: the image bytes live only in
       this card's runtime state (the persisted answer records labels and
       flags, never the data URL), and exports render entirely client-side. */
    dreamboard: function (it) {
      var ctx = openCard(it), card = ctx.card;
      var step = 0;                       // 0..n-1 categories, n = board
      var entries = {};                   // catId -> {photo, upload, text}
      var lastExport = null;
      var recorded = false;
      var audioPlayed = {};             // catId -> kind whose readback already played
      /* B65 spoken guidance (Rob, 6 Dec 2026): the board talks a
         first-time viewer through itself — an opening walkthrough
         when it first opens, then a short arrival line as each later
         subject becomes current. All of it is card-layer aux audio:
         the film does not change, and the single audio-focus guard
         (playNarration / playSpokenClip stop every other aux voice)
         keeps it from ever stacking on a validation. */
      var introPlayed = false;
      var arrivalPlayed = {};           // catId -> arrival line already played this board session
      var arrivalTimer = null, arrivalWaitingFor = null;
      var boardAdvanced = false;        // the viewer has flipped at least once (retires the first-teach hint)
      var NAV_LABELS = { calendar: "More dream days", escape: "More escapes", home: "More homes", ride: "More rides", legacy: "More legacy dreams" };
      var NAV_LABELS_ES = {
  "calendar": "Más días de ensueño",
  "escape": "Más escapadas",
  "home": "Más casas",
  "ride": "Más autos",
  "legacy": "Más sueños de legado"
};
      var ARRIVAL_CLIPS = {
        escape: "assets/audio/board-arrive-escape.mp3",
        home: "assets/audio/board-arrive-home.mp3",
        ride: "assets/audio/board-arrive-ride.mp3",
        legacy: "assets/audio/board-arrive-legacy.mp3"
      };
      /* B66 (Rob, 6 Dec 2026): the standing instruction line shown
         at the top of the caption zone on every screen of a subject
         (see renderStage) — plain words, one job per subject, always
         there rather than a hint that retires after first use. */
      var SUBJECT_INSTRUCTIONS = {
        calendar: "Look through the days and choose the one that excites you",
        escape: "Choose the trip you want most",
        home: "Choose the home you want to live in",
        ride: "Choose the car you want in your driveway",
        legacy: "Choose the legacy you want to leave"
      };
      var SUBJECT_INSTRUCTIONS_ES = {
  "calendar": "Mira los días y elige el que más te emocione",
  "escape": "Elige el viaje que más quieres",
  "home": "Elige la casa donde quieres vivir",
  "ride": "Elige el auto que quieres en tu entrada",
  "legacy": "Elige el legado que quieres dejar"
};
      function narrationBusy() {
        return !!(narrationAudio && !narrationAudio.paused && !narrationAudio.ended);
      }
      /* The opening walkthrough (B66 script, Rob-approved 6 Dec
         2026): the viewer's name sentence — bank clip lead_board_open,
         "{Name}, welcome to your Dream Board." (generic render when
         the name is not banked) — into the full spoken introduction
         (board-open-howto.mp3): the five parts named in order,
         Calendar explained first with the scroll-and-choose
         direction and the pipeline-income line. Calendar's own intro
         rides inside the walkthrough, so Calendar has no arrival
         line. */
      function playBoardIntro() {
        /* ES skip (Kevin, 29 Dec 2026): the board's spoken opening
           exists only in English — on a Spanish link the whole opening
           sequence is skipped; the board's written layer is already
           Spanish. */
        if (langES()) return;
        var howto = "assets/audio/board-open-howto.mp3";
        var nameUrl = null;
        try { nameUrl = spokenUrl("lead_board_open"); } catch (e) { nameUrl = null; }
        /* B71 (12 Dec 2026): while the walkthrough plays, the board's
           other voices WAIT for it instead of cutting it. The pick
           validations used to pre-empt the narration channel the
           moment the viewer made their first pick — the very action
           the introduction invites — so the narrator stopped a few
           seconds in and the rest of the introduction (the five parts,
           the pipeline-income line) was never heard (Rob, live:
           the narrator did not give the full introduction). The
           arrival lines already queued behind a playing line; the
           validations now queue behind the intro the same way, and
           the arrivals respect the intro too (a subject flip during
           the name sentence otherwise killed it before the how-to
           could start). Queued validations play, in order, the
           moment the introduction finishes. */
        if (typeof window.Audio === "function") {
          introActive = true;
          watchIntroEnd();
        }
        /* B113 (staging, 19 Dec 2026 — Rob's staging watch on iPhone):
           the opening used to HAND OFF channels mid-chain: the name
           sentence played on the spoken element, then its callback
           started the introduction + how-to on the NARRATION element
           (playNarrationChain). On Rob's phone the name sentence
           played and then NOTHING — neither the new introduction nor
           the how-to ever sounded. playNarrationChain advances
           silently on a failed start (a rejected play() or a load
           error just skips to the next clip), so a narration element
           that would not start at that moment took both remaining
           clips down without a trace. The whole opening now plays as
           ONE sequence on the SPOKEN element — the element that had
           just proved it could play by speaking the I-10 lead-in and
           (below) the name sentence — via playSpokenClip, which loads
           explicitly before play() and guarantees its callback. Each
           long clip also gets one retry if its callback fires far too
           early for the clip to have actually sounded (a rejected or
           stalled start), so a single bad start can no longer erase
           the introduction. The intro-watch remains as the backstop
           for the validation queue; the sequence's own completion is
           now what ends it. */
        var introUrl = "assets/audio/board-open-intro.mp3";
        if (typeof window.Audio === "function") {
          [introUrl, howto].forEach(function (u) {
            try { var pa = new window.Audio(); pa.preload = "auto"; pa.src = u; } catch (e) { /* preload is best-effort */ }
          });
        }
        var introSteps = nameUrl
          ? [[nameUrl, 0], [introUrl, 10000], [howto, 20000]]
          : [["assets/audio/board-open-generic.mp3", 0], [introUrl, 10000], [howto, 20000]];
        (function nextIntroStep(i) {
          if (i >= introSteps.length) { finishIntroWatch(); return; }
          var url = introSteps[i][0], minRealMs = introSteps[i][1];
          var startedAt = Date.now(), retried = false;
          (function attempt() {
            playSpokenClip(url, function () {
              if (!retried && Date.now() - startedAt < minRealMs) {
                retried = true; startedAt = Date.now(); attempt(); return;
              }
              nextIntroStep(i + 1);
            });
          })();
        })(0);
      }
      var introActive = false, introWatch = null, introQueuedValidations = [];
      /* The walkthrough is over when the spoken sequence reports
         completion (playBoardIntro's sequence callback — B113). This
         watch is the backstop: the card leaving the document, or the
         110s cap below (name sentence + introduction + 31.9s how-to
         + load grace, worst case), ends it so a queued validation can
         never be held forever. (Pre-B113 the watch keyed off the
         how-to appearing on the narration channel; the sequence no
         longer routes through that channel, so that test simply never
         fires now.) */
      function watchIntroEnd() {
        var startedAt = Date.now();
        var sawHowto = false;
        if (introWatch) clearInterval(introWatch);
        introWatch = setInterval(function () {
          var gone = (typeof document.contains === "function") && !document.contains(card);
          if (narrationAudio && /board-open-howto\.mp3/.test(narrationAudio.src || "")) sawHowto = true;
          if (gone) { finishIntroWatch(); return; }
          if (sawHowto && (!narrationAudio || narrationAudio.ended || narrationFailed)) { finishIntroWatch(); return; }
          if (Date.now() - startedAt > 110000) finishIntroWatch();
        }, 300);
        if (introWatch && typeof introWatch.unref === "function") introWatch.unref();
      }
      function finishIntroWatch() {
        if (introWatch) { clearInterval(introWatch); introWatch = null; }
        introActive = false;
        var q = introQueuedValidations;
        introQueuedValidations = [];
        var gone = (typeof document.contains === "function") && !document.contains(card);
        if (q.length && !gone) playNarrationChain(q);
      }
      /* A pick validation: plays at once normally; while the opening
         walkthrough is playing it queues behind it (see playBoardIntro). */
      function playBoardValidation(src) {
        if (introActive) { introQueuedValidations.push(src); return; }
        playNarration(src);
      }
      /* An arrival line plays when its subject becomes current —
         immediately when the narration channel is free, or as soon
         as the line that is playing (usually the previous pick's
         validation) finishes. If the viewer has already moved on,
         the wait dissolves unplayed; landing on the subject again
         re-queues it. Once per subject per board session. */
      function queueArrival(catId) {
        if (!ARRIVAL_CLIPS[catId] || arrivalPlayed[catId]) return;
        if (!introActive && !narrationBusy()) {
          arrivalPlayed[catId] = true;
          playNarration(ARRIVAL_CLIPS[catId]);
          return;
        }
        arrivalWaitingFor = catId;
        if (arrivalTimer) return;
        arrivalTimer = setInterval(function () {
          var want = arrivalWaitingFor;
          var cur = step < it.categories.length ? it.categories[step].id : null;
          var gone = (typeof document.contains === "function") && !document.contains(card);
          if (!want || arrivalPlayed[want] || cur !== want || gone) {
            clearInterval(arrivalTimer); arrivalTimer = null; arrivalWaitingFor = null;
            return;
          }
          if (!introActive && !narrationBusy()) {
            clearInterval(arrivalTimer); arrivalTimer = null; arrivalWaitingFor = null;
            arrivalPlayed[want] = true;
            playNarration(ARRIVAL_CLIPS[want]);
          }
        }, 300);
      }
      var refreshStep = null;
      var streamIo = null;                // B57: IntersectionObserver gating filmstrip photo loads
      var captionOverrides = {};          // B57: catId|file -> viewer-edited headline (amendment A)
      var focusByCat = {};                // B57: catId -> focused index within the current list
      var boardOrder = it.categories.map(function (c) { return c.id; }); // B57 arrangement: display order
      var boardLayoutKind = "hero";       // B57 arrangement: hero | grid | strip
      var openCustomOnStep = null;        // B58: catId whose custom panel opens on step render (arrangement "+ Add Dream")
      var activeSub = {};                 // catId -> subcategory id (Ride Top-25 picker)
      var subSwitchPending = {};          // catId -> true when the viewer just chose that subcategory in the type dropdown (TYPESWITCH fix, 8 Dec 2026)
      it.categories.forEach(function (c) { entries[c.id] = { photo: null, upload: null, text: "" }; });

      /* B63.3 (Rob's own mock, 5 Dec 2026): the five-slot dock is
         retired. The subjects live behind the footer's selector
         pill ("1 of 5 • Calendar ▲") as a pop-up sheet over the
         stage — the same five subjects, the same line icons, the
         same check states the dock carried, and a tap jumps exactly
         where a dock tap jumped (step = ci; renderStep()). */
      function boardShortName(c) {
        if (langES()) { var namesES = {
  "calendar": "Calendario",
  "escape": "Escapada",
  "home": "Base",
  "ride": "Auto",
  "legacy": "Legado"
}; return namesES[c.id] || c.title; }
        var names = { calendar: "Calendar", escape: "Escape", home: "Home Base", ride: "The Ride", legacy: "Legacy" };
        return names[c.id] || c.title.replace(/^THE\s+/i, "");
      }
      var SUBJECT_ICONS = {
        calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><circle cx="8.2" cy="14.8" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="14.8" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.8" cy="14.8" r="1.2" fill="currentColor" stroke="none"/></svg>',
        escape: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4 20-7z"/></svg>',
        home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 9.8V20h13V9.8"/><path d="M10 20v-5.5h4V20"/></svg>',
        ride: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 15.5 5.1 9.9A2 2 0 0 1 7 8.4h10a2 2 0 0 1 2 1.5l1.5 5.6"/><path d="M3 15.5h18"/><circle cx="7.4" cy="17.9" r="1.7"/><circle cx="16.6" cy="17.9" r="1.7"/><path d="M9.1 17.9h5.8M3.5 17.9h2.2M18.3 17.9h2.2"/></svg>',
        legacy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5C7 16.5 3.5 13.3 3.5 9.6 3.5 6.9 5.6 5 7.9 5c1.7 0 3.2.9 4.1 2.3C12.9 5.9 14.4 5 16.1 5c2.3 0 4.4 1.9 4.4 4.6 0 3.7-3.5 6.9-8.5 10.9z"/></svg>',
        generic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/></svg>'
      };
      var subjectPill = $("board-subject-pill");
      var sheetBackdrop = null, subjectSheet = null;
      function renderSubjectSheet() {
        if (!subjectSheet) return;
        subjectSheet.replaceChildren();
        it.categories.forEach(function (c, ci) {
          var en = entries[c.id];
          var row = el("button", "b3-subject-row");
          if (ci === step) row.classList.add("current");
          var ic = el("span", "b2-dock-icon");
          try { ic.innerHTML = SUBJECT_ICONS[c.id] || SUBJECT_ICONS.generic; } catch (err) { ic.textContent = "•"; }
          row.appendChild(ic);
          row.appendChild(el("span", "b3-subject-name", boardShortName(c)));
          if (en.photo || en.upload || en.text) row.appendChild(el("span", "b3-subject-check", "✓"));
          else if (ci === step) row.appendChild(el("span", "b3-subject-state", tx("Current")));
          row.setAttribute("aria-label", c.title + (ci === step ? tx(" (current)") : ""));
          row.addEventListener("click", function () {
            closeSubjectSheet();
            if (ci !== step) { step = ci; renderStep(); }
          });
          subjectSheet.appendChild(row);
        });
      }
      function buildSubjectSheet() {
        sheetBackdrop = el("div", "b3-sheet-backdrop");
        sheetBackdrop.hidden = true;
        sheetBackdrop.addEventListener("click", closeSubjectSheet);
        subjectSheet = el("div", "b3-subject-sheet");
        subjectSheet.hidden = true;
        subjectSheet.setAttribute("role", "menu");
        subjectSheet.setAttribute("aria-label", tx("Choose a subject"));
        ctx.overlay.appendChild(sheetBackdrop);
        ctx.overlay.appendChild(subjectSheet);
      }
      function openSubjectSheet() {
        if (!subjectSheet) buildSubjectSheet();
        renderSubjectSheet();
        sheetBackdrop.hidden = false;
        subjectSheet.hidden = false;
        if (subjectPill) subjectPill.setAttribute("aria-expanded", "true");
      }
      function closeSubjectSheet() {
        if (sheetBackdrop) sheetBackdrop.hidden = true;
        if (subjectSheet) subjectSheet.hidden = true;
        if (subjectPill) subjectPill.setAttribute("aria-expanded", "false");
      }
      function updateSubjectUI() {
        if (subjectPill) {
          subjectPill.textContent = step < it.categories.length
            ? (step + 1) + (langES() ? " de " : " of ") + it.categories.length + " • " + boardShortName(it.categories[step]) + " ▲"
            : tx("Dream Board ▲");
        }
        if (subjectSheet && !subjectSheet.hidden) renderSubjectSheet();
      }
      if (subjectPill) {
        /* onclick (assignment, not addEventListener): a re-entered
           board replaces the previous activation's handler. */
        subjectPill.onclick = function () {
          if (subjectSheet && !subjectSheet.hidden) closeSubjectSheet();
          else openSubjectSheet();
        };
      }

      function catById(id) {
        for (var i = 0; i < it.categories.length; i++) if (it.categories[i].id === id) return it.categories[i];
        return null;
      }
      /* Subcategories (Ride Top-25 lists): a category may split its gallery
         into named sub-lists. cat.gallery stays the flattened union of all
         sub-lists, so picks, restore-by-index, and "More like this" keep
         working across the whole library; the B10 stream renders the
         sub-lists in sequence as one scroll, with a header per sub-list. */
      function subcatOf(cat, subId) {
        var subs = cat.subcategories || [];
        for (var i = 0; i < subs.length; i++) if (subs[i].id === subId) return subs[i];
        return subs[0] || null;
      }
      function activeSubcat(cat) {
        if (!cat.subcategories || !cat.subcategories.length) return null;
        if (!activeSub[cat.id]) {
          var e = entries[cat.id], chosen = null;
          if (e && e.photo) {
            cat.subcategories.forEach(function (s) {
              (s.gallery || []).forEach(function (item) { if (item.file === e.photo.file) chosen = s; });
            });
          }
          activeSub[cat.id] = (chosen || cat.subcategories[0]).id;
        }
        return subcatOf(cat, activeSub[cat.id]);
      }
      function setSubcategory(cat, subId) {
        /* B57: switching a Ride list re-renders the step — the stage
           and the filmstrip both belong to the newly chosen list. */
        if (!cat.subcategories || !subcatOf(cat, subId)) return;
        activeSub[cat.id] = subId;
        /* TYPESWITCH fix (8 Dec 2026): mark the choice as the
           viewer's explicit one. The render it triggers must not
           undo it — refreshStep's pick-home pull (below) would
           otherwise snap the step straight back to the picked
           dream's list whenever a pick exists in another sub-list,
           which is exactly what live viewer Wendi Shipley hit:
           with a sports car picked, every type she chose in the
           dropdown closed the menu and landed her back on Sports
           Cars, so Motorcycles was unreachable. */
        subSwitchPending[cat.id] = true;
        focusByCat[cat.id] = null;
        if (isCurrent(cat)) renderStep();
      }
      function captionFor(cat, item) {
        return captionOverrides[cat.id + "|" + item.file] || item.label;
      }
      function entryLabel(cat) {
        var e = entries[cat.id];
        if (e.upload) return "My own photo";
        if (e.photo) return captionFor(cat, e.photo);
        if (e.text) return e.text;
        return null;
      }
      function isCurrent(cat) { return step < it.categories.length && it.categories[step].id === cat.id; }
      function pickPhoto(cat, item) {
        entries[cat.id].photo = item;
        entries[cat.id].upload = null;
        if (isCurrent(cat) && refreshStep) refreshStep();
      }
      function setUpload(cat, dataUrl) {
        entries[cat.id].upload = { dataUrl: dataUrl };
        entries[cat.id].photo = null;
        if (isCurrent(cat) && refreshStep) refreshStep();
      }
      function setText(cat, text) { entries[cat.id].text = (text || "").trim(); }
      function similarItems(cat, photo) {
        if (!photo || !photo.tags) return [];
        return (cat.gallery || []).filter(function (item) {
          if (item.file === photo.file) return false;
          return (item.tags || []).some(function (t) { return photo.tags.indexOf(t) >= 0; });
        }).slice(0, 6);
      }

      /* Read a picked file and downscale it client-side to a sane board
         resolution (max 1200px long edge, JPEG) so state and the collage
         render stay light. Falls back to the raw data URL when any step is
         unavailable. */
      function readAndDownscale(file, cb) {
        if (!window.FileReader) { cb(null); return; }
        var reader = new window.FileReader();
        reader.onload = function () {
          var url = String(reader.result || "");
          if (!url) { cb(null); return; }
          if (!window.Image) { cb(url); return; }
          var img = new window.Image();
          img.onload = function () {
            try {
              var w = img.naturalWidth || 0, h = img.naturalHeight || 0;
              var scale = Math.min(1, 1200 / Math.max(w, h || 1));
              if (!w || scale >= 1) { cb(url); return; }
              var c = document.createElement("canvas");
              c.width = Math.round(w * scale); c.height = Math.round(h * scale);
              var g = c.getContext && c.getContext("2d");
              if (!g) { cb(url); return; }
              g.drawImage(img, 0, 0, c.width, c.height);
              cb(c.toDataURL("image/jpeg", 0.85));
            } catch (err) { cb(url); }
          };
          img.onerror = function () { cb(url); };
          img.src = url;
        };
        reader.onerror = function () { cb(null); };
        reader.readAsDataURL(file);
      }

      /* B57: clear the wrap-level pinned rows (step nav / board
         actions) before a rebuild. Two single-class queries, never a
         comma list — the same selector must behave identically in
         every DOM the player runs in. */
      function clearWrapRows() {
        var wrap = card.parentNode;
        if (!wrap) return;
        [".board-step-nav", ".board-actions-pinned", ".subject-dock"].forEach(function (sel) {
          var rows = wrap.querySelectorAll(sel);
          for (var i = 0; i < rows.length; i++) rows[i].remove();
        });
      }

      function renderStep() {
        if (streamIo) { streamIo.disconnect(); streamIo = null; }
        card.replaceChildren();
        /* B61 — Gemini-style rebuild (Rob's directive, 5 Dec 2026).
           The step screen is Gemini's Phase 1 "Focus Stage + Dock":
           one slim header row, one single-line subline, the stage as
           the ONLY flexible region, the subject dock and the control
           pill pinned below. The old stack (kicker + title + 3-line
           instruction + subcategory chips row + filmstrip + pick-status
           + validation box) made the stage the only shock absorber, so
           on a real phone every chrome pixel came out of the stage —
           the Ride stage collapsed to a ~40px slit (device catalogue
           D1/D2). The filmstrip is retired (Gemini Phase 1 has none;
           "+ Your own" is the last card of the flip sequence), the
           validation moment moves INTO the stage as an overlay built
           from the pick entry itself, and the dock carries icons at
           every width (the desktop side rail is retired). */
        card.classList.add("card-board");
        card.classList.add("card-step");
        card.classList.add("card-b2");
        card.classList.remove("card-bento");
        clearWrapRows();
        var wrap0 = card.parentNode;
        if (wrap0) { wrap0.classList.add("wrap-b2"); wrap0.classList.add("wrap-step"); }
        if (step >= it.categories.length) { renderBoard(); return; }
        var cat = it.categories[step];
        var e = entries[cat.id];
        /* TYPESWITCH fix (8 Dec 2026): this render was triggered by
           the viewer's explicit type-dropdown choice — consume the
           marker here. While it stands, refreshStep must not pull
           the step back to the pick's home sub-list, and the pick's
           validation moment (already played when the pick was made)
           must not resurface over the newly chosen list. */
        var fromSubSwitch = !!subSwitchPending[cat.id];
        if (fromSubSwitch) subSwitchPending[cat.id] = false;

        function shortName(c) {
          if (langES()) { var namesES = {
  "calendar": "Calendario",
  "escape": "Escapada",
  "home": "Base",
  "ride": "Auto",
  "legacy": "Legado"
}; return namesES[c.id] || c.title; }
          var names = { calendar: "Calendar", escape: "Escape", home: "Home Base", ride: "The Ride", legacy: "Legacy" };
          return names[c.id] || c.title.replace(/^THE\s+/i, "");
        }

        /* ---------- slim header: Back · progress pill --------------
           B63 (Rob's minimal-button vision, 5 Dec 2026): the header
           band is gone — no center label, no instruction subline.
           What remains is a whisper row: a borderless Back ghost and
           the progress pill. The instruction text moves onto the
           photo: the stage caption's own line under the headline
           carries the guidance, and the custom card explains
           type/upload where that choice actually lives. */
        var head = el("div", "b2-head");
        var backBtn = el("button", "b2-back", tx("‹ Back"));
        backBtn.setAttribute("aria-label", tx("Back — rewatch that part"));
        backBtn.addEventListener("click", function () { escapeCardBack(it); });
        head.appendChild(backBtn);
        head.appendChild(el("div", "b2-progress",
          (step + 1) + (langES() ? " de " : " of ") + it.categories.length + " • " + shortName(cat)));
        card.appendChild(head);

        function currentList() {
          var sub = activeSubcat(cat);
          return sub ? (sub.gallery || []) : (cat.gallery || []);
        }
        function pickIndexIn(list) {
          var en = entries[cat.id];
          if (!en.photo) return -1;
          for (var i = 0; i < list.length; i++) if (list[i].file === en.photo.file) return i;
          return -1;
        }
        var list = currentList();
        /* Focus is an index into the list; list.length is the custom
           card ("Your own") that closes every subject's sequence. */
        var focus = focusByCat[cat.id];
        if (focus == null || focus > list.length) {
          var pi0 = pickIndexIn(list);
          if (e.photo && pi0 >= 0) focus = pi0;
          else if (!e.photo && (e.upload || e.text)) focus = list.length;
          else focus = 0;
          focusByCat[cat.id] = focus;
        }
        var validationKey = null;   /* entry identity the validation layer was last synced to */
        var validationDismissed = fromSubSwitch;   /* TYPESWITCH fix: a type switch starts with the pick's validation already seen — it played when the pick was made */

        /* ---------- subject UI (B63.3: pill + sheet, no dock) ----- */
        var main = el("div", "board-main");
        card.appendChild(main);
        var stageCol = el("div", "stage-col");
        main.appendChild(stageCol);
        function renderDock() {
          /* B63.3 (Rob's mock): the five-slot dock row is retired.
             The subjects live behind the footer's selector pill as
             a pop-up sheet (outer scope); this refresh — called
             everywhere the dock refresh was — keeps the pill's
             position label and the sheet's check states current. */
          updateSubjectUI();
        }

        /* ---------- category dropdown: an overlay ON the stage ---
           B67 (Rob, 6 Dec 2026): the subcategory chip strip is
           retired. On his Mac the strip would not scroll, so the
           later Ride types (Boats & Aviation among them) were
           unreachable, and the pills did not read as a control.
           In their place: ONE obvious dropdown at the top of the
           step — a labelled button ("Type: Classic Cars ▾") that
           opens a panel listing every type in the data. A tap on a
           row jumps the gallery to that type (setSubcategory, the
           same jump the chips made); the panel closes on the pick,
           on a tap anywhere else (the backdrop takes it), or on
           Escape. Zero layout height, like the chips before it, so
           the Ride stage stays exactly as tall as every other
           subject's (D1/D2). Any subject whose data grows
           subcategories gets the same control. */
        if (cat.subcategories && cat.subcategories.length) {
          /* the counter still steps below the control (was: chips) */
          stageCol.classList.add("has-chips");
          var curSub = activeSubcat(cat);
          var catBackdrop = el("div", "b2-catmenu-backdrop");
          catBackdrop.hidden = true;
          var catMenu = el("div", "b2-catmenu");
          var catBtn = el("button", "b2-catmenu-btn");
          catBtn.setAttribute("aria-haspopup", "true");
          catBtn.setAttribute("aria-expanded", "false");
          catBtn.setAttribute("aria-label",
            (langES() ? "Elige un tipo: actualmente " : "Choose a type — currently ") + (curSub ? curSub.title : ""));
          catBtn.appendChild(el("span", "b2-catmenu-tag", tx("Type:")));
          catBtn.appendChild(el("span", "b2-catmenu-current", curSub ? curSub.title : ""));
          var catCaret = el("span", "b2-catmenu-caret", "▾");
          catCaret.setAttribute("aria-hidden", "true");
          catBtn.appendChild(catCaret);
          var catPanel = el("div", "b2-catmenu-panel");
          catPanel.hidden = true;
          catPanel.setAttribute("role", "menu");
          catPanel.setAttribute("aria-label", tx("Types"));
          cat.subcategories.forEach(function (s) {
            var row = el("button", "b2-catmenu-row");
            row.dataset.sub = s.id;
            if (activeSub[cat.id] === s.id) row.classList.add("current");
            row.appendChild(el("span", "b2-catmenu-name", s.title));
            row.appendChild(el("span", "b2-catmenu-count", String((s.gallery || []).length)));
            if (activeSub[cat.id] === s.id) row.appendChild(el("span", "b2-catmenu-check", "✓"));
            row.addEventListener("click", function () { closeCatMenu(); setSubcategory(cat, s.id); });
            catPanel.appendChild(row);
          });
          var closeCatMenu = function () {
            catPanel.hidden = true;
            catBackdrop.hidden = true;
            catBtn.setAttribute("aria-expanded", "false");
          };
          var openCatMenu = function () {
            catPanel.hidden = false;
            catBackdrop.hidden = false;
            catBtn.setAttribute("aria-expanded", "true");
          };
          catBtn.addEventListener("click", function () {
            if (catPanel.hidden) openCatMenu(); else closeCatMenu();
          });
          catBackdrop.addEventListener("click", closeCatMenu);
          var catMenuKey = function (ev) {
            if (ev.key === "Escape") { ev.preventDefault(); closeCatMenu(); }
          };
          catBtn.addEventListener("keydown", catMenuKey);
          catPanel.addEventListener("keydown", catMenuKey);
          catMenu.appendChild(catBtn);
          stageCol.appendChild(catBackdrop);
          stageCol.appendChild(catMenu);
          stageCol.appendChild(catPanel);
        }

        /* ---------- main stage -------------------------------------- */
        var stage = el("div", "dream-stage b2-stage");
        stageCol.appendChild(stage);
        /* B63.3 (Rob's mock): the headline block — serif headline,
           description, helper line — sits BELOW the photo on the
           dark ground, not overlaid on the picture. The caption
           node is built exactly as before (stageCap) and lands in
           this zone under the stage; a uniform reserved height
           keeps every subject's stage the same size. */
        var capZone = el("div", "b3-capzone");
        stageCol.appendChild(capZone);
        var stageItem = null;
        function isCustomFocus() { return focus >= list.length; }

        function stageCap(label, desc, isPick, editable) {
          /* One caption node, built complete and swapped atomically
             with the poster — two headlines can never coexist (D3),
             and the caption zone lives at the stage's bottom, clear
             of the position pill (top-right) and the nav arrows
             (mid-height), so nothing prints over the headline (D4). */
          var cap = el("div", "dream-stage-cap");
          var lab = el("div", "dream-full-label", label);
          if (editable) {
            lab.title = tx("Tap to make this headline yours");
            lab.addEventListener("click", function () {
              if (stageItem) editCaption(lab, stageItem);
            });
          }
          cap.appendChild(lab);
          if (desc) cap.appendChild(el("div", "dream-full-desc", desc));
          if (isPick) {
            cap.appendChild(el("div", "dream-full-picked", tx("Your current pick")));
          } else {
            var en2 = entries[cat.id];
            var pl = entryLabel(cat);
            if (pl && (en2.photo || en2.upload || en2.text)) {
              cap.appendChild(el("div", "dream-full-picked b2-yourpick", tx("Your pick: ") + pl));
            }
          }
          if (editable) cap.appendChild(el("div", "dream-full-edit-hint", tx("Tap the headline to make it yours")));
          return cap;
        }

        function editCaption(labEl, item) {
          /* Amendment A (part 1): the headline is a caption the viewer
             can personalize inline — text only, the photo stays. The
             edit attaches to the dream (per category + file), so the
             stage and the finished board all show the same words
             (amendment D state sync). B61: the filmstrip half of that
             sync is retired with the strip; refreshStep re-renders the
             stage caption from captionFor, the same source. */
          if (labEl.dataset.editing) return;
          labEl.dataset.editing = "1";
          var input = document.createElement("input");
          input.type = "text";
          input.className = "dream-full-label-input";
          input.value = captionFor(cat, item);
          input.setAttribute("aria-label", tx("Edit this dream's headline"));
          var parent = labEl.parentNode;
          if (!parent) { delete labEl.dataset.editing; return; }
          parent.replaceChild(input, labEl);
          if (input.focus) input.focus();
          if (input.select) input.select();
          var done = false;
          function commit(save) {
            if (done) return;
            done = true;
            var v = (input.value || "").trim();
            if (save && v) captionOverrides[cat.id + "|" + item.file] = v;
            if (input.parentNode) input.parentNode.replaceChild(labEl, input);
            labEl.textContent = captionFor(cat, item);
            delete labEl.dataset.editing;
            if (refreshStep) refreshStep();
          }
          input.addEventListener("blur", function () { commit(true); });
          input.addEventListener("keydown", function (ev) {
            if (ev.key === "Enter") { ev.preventDefault(); commit(true); }
            else if (ev.key === "Escape") { ev.preventDefault(); commit(false); }
          });
        }

        function customEditPill(label) {
          var b = el("button", "b2-stage-pill-btn", label);
          b.addEventListener("click", function () { openCustom(); });
          return b;
        }

        function appendNav() {
          var prev = el("button", "dream-stage-nav prev", "‹");
          prev.setAttribute("aria-label", tx("Previous dream"));
          if (focus <= 0) { prev.disabled = true; prev.classList.add("off"); }
          prev.addEventListener("click", function () { flip(-1); });
          var nxt = el("button", "dream-stage-nav next", "›");
          nxt.setAttribute("aria-label", tx("Next dream"));
          if (focus >= list.length) { nxt.disabled = true; nxt.classList.add("off"); }
          if (!boardAdvanced) nxt.classList.add("pulse");
          nxt.addEventListener("click", function () { flip(1); });
          stage.appendChild(prev);
          stage.appendChild(nxt);
          stage.appendChild(el("div", "dream-stage-pos",
            isCustomFocus() ? tx("Your own") : (focus + 1) + (langES() ? " de " : " of ") + list.length));
          /* B65 navigation clarity (Rob, 6 Dec 2026): a first-time
             viewer never realised there were more dreams to flip
             through — the arrows were small and vanished against
             busy photos. The forward arrow now carries WORDS: a
             per-subject label pill ("More dream days", "More
             escapes", ...) shown whenever a next stop exists. On
             Calendar's first dream, until the viewer's first
             advance, a one-line teach hint sits by the arrow. */
          if (!isCustomFocus() && focus < list.length) {
            /* NAVBUG fix (8 Dec 2026): the label pill is a real
               button wired to the same advance as the arrow. It
               used to be a pointer-events:none div — the words a
               first-time viewer naturally taps ("More dream days")
               were dead, and taps fell through to the photo/video
               and did nothing (Wendy Shipley, live viewer). */
            var navLab = el("button", "dream-nav-label", (langES() ? NAV_LABELS_ES : NAV_LABELS)[cat.id] || tx("More dreams"));
            navLab.setAttribute("aria-label", tx("Next dream"));
            navLab.addEventListener("click", function () { flip(1); });
            stage.appendChild(navLab);
          }
          if (cat.id === "calendar" && focus === 0 && !boardAdvanced) {
            stage.appendChild(el("div", "dream-nav-hint",
              tx("Tap the arrow — more dream days you can experience when you own your days.")));
          }
        }

        function renderStage() {
          stage.replaceChildren();
          capZone.replaceChildren();
          /* B66: the subject's standing instruction line is the
             caption zone's first line on every dream of the subject
             (gallery and custom card alike), so a first-time viewer
             always has the "what do I do here" in front of them. */
          var subjInstr = (langES() ? SUBJECT_INSTRUCTIONS_ES : SUBJECT_INSTRUCTIONS)[cat.id];
          if (subjInstr) capZone.appendChild(el("div", "b3-instruct", subjInstr));
          stage.classList.remove("img-fallback");
          stageItem = null;
          var en = entries[cat.id];
          /* B63: the pick pill stands down on the empty custom card
             (see refreshStep) — flips land here, not in refreshStep,
             so the state is applied here too. pickBtn is assigned
             before renderStage is ever invoked. */
          if (pickBtn) {
            if (isCustomFocus() && !en.upload && !en.text) pickBtn.classList.add("b3-off");
            else pickBtn.classList.remove("b3-off");
          }
          if (isCustomFocus()) {
            /* The custom card is the last stop of the flip sequence:
               the "+ Your own" creation surface (panel) opens from
               here; an existing upload/typed dream shows full-stage
               like any other pick. */
            if (en.upload) {
              var uimg = document.createElement("img");
              uimg.alt = tx("My own photo");
              uimg.className = "b2-poster";
              uimg.src = en.upload.dataUrl;
              stage.appendChild(uimg);
              var capU = stageCap(tx("My own photo"), tx("Your own picture, in this subject's place."), true, false);
              var pillU = customEditPill(tx("Change it"));
              pillU.classList.add("b2-cap-pill");
              capU.appendChild(pillU);
              capZone.appendChild(capU);
            } else if (en.text) {
              stage.appendChild(el("div", "dream-stage-text", "“" + en.text + "”"));
              var capT = stageCap(en.text, null, true, false);
              var pillT = customEditPill(tx("Edit it"));
              pillT.classList.add("b2-cap-pill");
              capT.appendChild(pillT);
              capZone.appendChild(capT);
            } else {
              var empty = el("div", "b2-custom-empty");
              empty.appendChild(el("div", "b2-custom-plus", "+"));
              empty.appendChild(el("div", "b2-custom-title", tx("Your own dream")));
              empty.appendChild(el("div", "b2-custom-line",
                tx("None of these feel like yours? Type it in your own words, or upload a photo of your own.")));
              var addB = el("button", "btn btn-primary b2-custom-btn", tx("Add yours"));
              addB.addEventListener("click", function () { openCustom(); });
              empty.appendChild(addB);
              stage.appendChild(empty);
            }
            appendNav();
            return;
          }
          var item = list[focus];
          if (!item) return;
          stageItem = item;
          /* B50 (unchanged): the stage is a still photo browser with a
             living layer — the focused dream's short clip plays
             silently over its poster when the manifest carries one;
             posters that 404 hold the slate gradient via armImgFallback
             (the 16 Kenyon/Utah photos pending delivery). */
          var img = document.createElement("img");
          img.alt = item.label;
          img.className = "b2-poster";
          armImgFallback(img, function () { stage.classList.add("img-fallback"); });
          img.src = item.file;
          stage.appendChild(img);
          if (item.clip && it.clipBase) {
            try {
              var cv = document.createElement("video");
              cv.className = "dream-full-clip";
              cv.muted = true; cv.loop = true; cv.autoplay = true;
              cv.setAttribute("playsinline", ""); cv.setAttribute("webkit-playsinline", "");
              cv.poster = item.file;
              /* B61: the poster STANDS until the clip can play — the
                 old build hid it the moment the element existed, which
                 is the ~2s black stage on flips (D8). */
              cv.addEventListener("canplay", function () { cv.classList.add("b2-live"); });
              cv.addEventListener("error", function () { cv.remove(); });
              cv.src = it.clipBase + item.clip;
              stage.appendChild(cv);
              var cp = cv.play && cv.play();
              if (cp && cp.catch) cp.catch(function () { /* poster stands */ });
            } catch (err) { /* poster stands */ }
          }
          capZone.appendChild(stageCap(captionFor(cat, item), item.description,
            !!(en.photo && en.photo.file === item.file), true));
          appendNav();
          /* Warm the next poster's cache so a flip lands on a loaded
             still, never on black. */
          var nItem = list[focus + 1];
          if (nItem && nItem.file) { try { var pre = new window.Image(); pre.src = nItem.file; } catch (err) { /* cache warm is best-effort */ } }
        }

        function flip(dir) {
          var nf = focus + dir;
          if (nf < 0 || nf > list.length) return;
          boardAdvanced = true;   /* B65: the first advance retires the teach hint for good */
          focus = nf;
          focusByCat[cat.id] = focus;
          validationDismissed = true;
          renderStage();
          updateValidation();
          /* NAVBUG fix 2 (8 Dec 2026): refreshStep owns the Choose
             button's state, but flip never called it (its focus-pull
             would undo the flip) — so after picking a dream and
             flipping to another, the button stayed disabled on
             "This is your pick ✓" and the viewer could NOT change
             her pick. Re-apply refreshStep's button state here,
             without the focus pull. */
          if (pickBtn) {
            var enF = entries[cat.id];
            var stageIsCustomPickF = !!(isCustomFocus() && (enF.upload || (enF.text && !enF.photo)));
            if (stageIsCustomPickF || (stageItem && enF.photo && enF.photo.file === stageItem.file)) {
              pickBtn.disabled = true;
              pickBtn.textContent = tx("This is your pick ✓");
            } else if (isCustomFocus() && !enF.upload && !enF.text) {
              pickBtn.disabled = false;
              pickBtn.textContent = tx("Add your own dream");
            } else {
              pickBtn.disabled = false;
              pickBtn.textContent = tx("Choose this Dream");
            }
          }
        }
        /* B64 (6 Dec 2026) — the stage drag, rebuilt (supersedes the
           B50 end-delta swipe). Rob filmed a viewer swiping the photo
           and the headline again and again: the dream NEVER flipped —
           the whole board jiggled a few pixels and sprang back. Two
           causes: nothing told the browser the horizontal drag
           belonged to the board, so its native pan/rubber-band owned
           the gesture (and on touch devices the end event the old
           handler waited for often never arrived); and the headline
           was excluded from swiping entirely. The fix is plumbing
           only: the CALCFIX/B64 CSS gives the stage, the caption
           zone and the validation layer `touch-action: pan-y` —
           vertical scrolling stays the browser's, horizontal drags
           are delivered as pointer events — and this engine tracks
           the drag itself: direction lock at 10px of travel, the
           photo follows the finger once locked horizontal, release
           past 44px flips to the next/previous dream, anything
           shorter settles back. A press that never locks (<10px) is
           a tap and is never intercepted, so the headline's
           tap-to-edit, the ‹ › arrows, Choose/Skip and the footer
           controls behave exactly as before; a completed drag
           swallows the one stray click it would otherwise leave
           behind (the headline editor must not open after a swipe
           that started on the headline). */
        var dragSuppressAt = 0;
        stageCol.addEventListener("click", function (ev) {
          if (dragSuppressAt && Date.now() - dragSuppressAt < 500) {
            dragSuppressAt = 0;
            if (ev.stopPropagation) ev.stopPropagation();
            if (ev.preventDefault) ev.preventDefault();
          }
        }, true);
        function dragMedia() {
          var out = [], kids = stage.children || [];
          for (var i = 0; i < kids.length; i++) {
            var c = kids[i];
            if (c.classList && (c.classList.contains("b2-poster") || c.classList.contains("dream-full-clip") ||
                c.classList.contains("dream-stage-text") || c.classList.contains("b2-custom-empty"))) out.push(c);
          }
          return out;
        }
        function dragPaint(dx, animate) {
          var els = dragMedia();
          for (var i = 0; i < els.length; i++) {
            try {
              els[i].style.transition = animate ? "transform .18s ease" : "none";
              els[i].style.transform = dx ? "translateX(" + dx + "px)" : "";
            } catch (e) { /* shim */ }
          }
        }
        function bindDrag(surface) {
          if (!surface || !surface.addEventListener) return;
          var d = null;
          surface.addEventListener("pointerdown", function (ev) {
            if (ev.button != null && ev.button > 0) { d = null; return; }
            var t = ev.target;
            if (t && t.closest && t.closest("button, input, .b2-chips")) { d = null; return; }
            d = { x: ev.clientX || 0, y: ev.clientY || 0, dx: 0, dy: 0, lock: "" };
          });
          surface.addEventListener("pointermove", function (ev) {
            if (!d) return;
            d.dx = (ev.clientX || 0) - d.x;
            d.dy = (ev.clientY || 0) - d.y;
            if (!d.lock && (Math.abs(d.dx) > 10 || Math.abs(d.dy) > 10)) {
              d.lock = Math.abs(d.dx) > Math.abs(d.dy) * 1.2 ? "h" : "v";
            }
            if (d.lock === "h") dragPaint(d.dx, false);
          });
          function finish(commit) {
            if (!d) return;
            var wasH = d.lock === "h", dx = d.dx;
            d = null;
            if (!wasH) { dragPaint(0, false); return; }
            if (Math.abs(dx) > 10) dragSuppressAt = Date.now();
            if (commit && Math.abs(dx) > 44) {
              dragPaint(0, false);
              flip(dx < 0 ? 1 : -1);
            } else {
              dragPaint(0, true);
              setTimeout(function () { dragPaint(0, false); }, 200);
            }
          }
          surface.addEventListener("pointerup", function () { finish(true); });
          surface.addEventListener("pointercancel", function () { finish(false); });
        }
        stage.addEventListener("dragstart", function (ev) { if (ev.preventDefault) ev.preventDefault(); });
        bindDrag(stage);
        bindDrag(capZone);

        /* ---------- validation overlay: the pick, full-stage -------
           The validation moment is unchanged (pick → the picked dream
           full-screen + validation text + the spoken line; the viewer
           proceeds with the forward control) — but the surface is now
           an overlay INSIDE the stage, built from the entry itself:
           the picture is entries[cat].photo.file / the upload, and the
           caption is entryLabel(cat) — the same source the recap
           reads. Photo and words can never describe two different
           dreams (catalogue addendum), and no line can be clipped
           behind the dock because the overlay's box is the stage's
           own box (D5/D6). */
        var vlayer = el("div", "b2-validation");
        vlayer.hidden = true;
        stageCol.appendChild(vlayer);
        /* B64: the validation layer rides the same drag engine as
           the stage (it covers the stage while a pick is showing). */
        bindDrag(vlayer);
        function entryKey(en) {
          if (en.photo) return "photo:" + en.photo.file;
          if (en.upload) return "upload";
          if (en.text) return "text:" + en.text;
          return null;
        }
        function updateValidation() {
          var en = entries[cat.id];
          var key = entryKey(en);
          if (key !== validationKey) {
            validationKey = key;
            /* TYPESWITCH fix: on a type-switch render the existing
               pick's key "changes" only because this closure is
               fresh — that must not resurface its validation over
               the new list. A genuinely new pick still surfaces:
               the Choose handler clears validationDismissed itself
               before pickPhoto, and this line only ever clears it. */
            if (key && !fromSubSwitch) validationDismissed = false;   /* a new pick surfaces its validation */
          }
          if (!key || validationDismissed) { vlayer.hidden = true; return; }
          vlayer.replaceChildren();
          var src = en.upload ? en.upload.dataUrl : (en.photo ? en.photo.file : null);
          if (src) {
            var vimg = document.createElement("img");
            vimg.alt = "";
            vimg.src = src;
            vlayer.appendChild(vimg);
          }
          var vshade = el("div", "b2-val-shade");
          vshade.appendChild(el("div", "b2-val-pick", (en.photo || en.upload) ? tx("Your pick") : tx("Your words")));
          vshade.appendChild(el("div", "b2-val-cap", entryLabel(cat) || ""));
          var vtext = (en.photo || en.upload) ? cat.validation : it.typedValidation;
          if (vtext) textValidation(vshade, vtext);
          var keep = el("button", "btn btn-ghost small b2-val-keep", tx("Keep looking"));
          keep.addEventListener("click", function () { validationDismissed = true; updateValidation(); });
          vshade.appendChild(keep);
          vlayer.appendChild(vshade);
          vlayer.hidden = false;
        }

        /* ---------- custom dream panel ("+ Your own") ---------------
           The shipped panel, unchanged but for the focus model: the
           custom card is the last stop of the flip sequence, so Done
           and an upload both land the stage on it. */
        var customPanel = null;
        function closeCustom() { if (customPanel) { customPanel.remove(); customPanel = null; } }
        function openCustom() {
          closeCustom();
          var panel = el("div", "custom-panel");
          panel.appendChild(el("div", "card-kicker", cat.title));
          panel.appendChild(el("div", "card-title", tx("Your own dream")));
          panel.appendChild(el("div", "card-instruction",
            tx("Add your own dream instead — type it or upload a photo. It takes this subject's place on your board.")));
          var own = el("div", "own-row");
          var inp = document.createElement("input");
          inp.type = "text";
          inp.placeholder = tx("Type your own dream…");
          inp.value = entries[cat.id].text || "";
          inp.setAttribute("aria-label", cat.title + (langES() ? " — tus propias palabras" : " — your own words"));
          inp.addEventListener("input", function () {
            setText(cat, inp.value);
            if (refreshStep) refreshStep();
          });
          own.appendChild(inp);
          var upBtn = el("button", "btn btn-ghost small", tx("Upload your own"));
          var fileInp = document.createElement("input");
          fileInp.type = "file"; fileInp.accept = "image/*"; fileInp.hidden = true;
          fileInp.setAttribute("aria-label", cat.title + (langES() ? " — sube tu propia foto" : " — upload your own photo"));
          upBtn.addEventListener("click", function () { fileInp.click(); });
          fileInp.addEventListener("change", function () {
            var f = fileInp.files && fileInp.files[0];
            if (!f) return;
            readAndDownscale(f, function (dataUrl) {
              if (dataUrl) {
                focus = list.length;
                focusByCat[cat.id] = focus;
                setUpload(cat, dataUrl);
                closeCustom();
              }
            });
          });
          own.appendChild(upBtn);
          own.appendChild(fileInp);
          panel.appendChild(own);
          if (entries[cat.id].upload) {
            var prev = document.createElement("img");
            prev.className = "custom-preview";
            prev.alt = tx("My own photo");
            prev.src = entries[cat.id].upload.dataUrl;
            panel.appendChild(prev);
          }
          var bar = el("div", "dream-full-bar");
          var doneBtn = el("button", "btn btn-primary", tx("Done"));
          doneBtn.addEventListener("click", function () {
            closeCustom();
            focus = list.length;
            focusByCat[cat.id] = focus;
            validationDismissed = false;
            renderStage();
            refreshStep();
          });
          bar.appendChild(doneBtn);
          panel.appendChild(bar);
          card.appendChild(panel);
          customPanel = panel;
        }

        /* ---------- controls: the action row under the headline ---
           B63 put two small pills ON the photo; B63.3 (Rob's own
           mock, 22:01) moves the row into the flow BELOW the
           headline block: a wide azure pill — "Choose this Dream"
           (Rob's label, superseding "Pick this dream" everywhere in
           the board) — and a dark pill beside it that starts as
           "Skip" and keeps the shipped morph semantics after a pick
           (Next dream ▶ → See my board ▶), staying dark in every
           state: azure is the choose action, dark is navigation. */
        var actions = el("div", "b3-actions");
        var pickBtn = el("button", "btn btn-primary board-pick", tx("Choose this Dream"));
        pickBtn.addEventListener("click", function () {
          if (isCustomFocus()) {
            var en2 = entries[cat.id];
            if (!en2.upload && !en2.text) { openCustom(); return; }
            return;   /* the custom dream on stage IS the entry */
          }
          if (stageItem) { validationDismissed = false; pickPhoto(cat, stageItem); }
        });
        /* TAPFIX (14 Dec 2026): tap-to-pick on the dream itself.
           Rob, live on his phone in portrait: tapping the dream
           photo did nothing — only the Choose button picked. The
           stage media never carried a tap handler: the poster img
           has none, and the clip video layered over it (absolute
           inset 0 — the actual tap target on the portrait stage)
           has none either, so the B64 drag engine's "a tap is
           never intercepted" pass-through delivered the tap to
           nobody. The stage now forwards a plain tap on the media
           to the Choose button itself, so the pick state is the
           button's in every state (custom card, already-picked,
           disabled). Taps landing on the stage's own controls
           (nav arrows, the More-dreams label pill) keep their own
           actions, and the stageCol capture suppressor still
           swallows the stray click a completed swipe leaves
           behind, so a flip can never become a pick. */
        stage.addEventListener("click", function (ev) {
          var t = ev.target;
          if (t && t.closest && t.closest("button, input, .b2-chips")) return;
          if (pickBtn && !pickBtn.disabled) pickBtn.click();
        });
        actions.appendChild(pickBtn);
        var next = el("button", "btn btn-ghost board-forward is-skip", tx("Skip"));
        next.addEventListener("click", function () {
          var en = entries[cat.id];
          if (en.photo || en.upload || en.text) {
            /* Picked: move to the next subject still needing a pick
               (searching forward, then wrapping); none left → board. */
            var target = -1;
            for (var k = step + 1; k < it.categories.length && target < 0; k++) {
              var ek = entries[it.categories[k].id];
              if (!ek.photo && !ek.upload && !ek.text) target = k;
            }
            for (var k2 = 0; k2 < step && target < 0; k2++) {
              var ek2 = entries[it.categories[k2].id];
              if (!ek2.photo && !ek2.upload && !ek2.text) target = k2;
            }
            step = target >= 0 ? target : it.categories.length;
          } else {
            step++;
          }
          renderStep();
        });
        actions.appendChild(next);
        stageCol.appendChild(actions);

        refreshStep = function () {
          var en = entries[cat.id];
          /* a photo pick living in another subcategory pulls the step
             back to that subcategory (as shipped) — but never against
             the viewer's explicit type choice: on the render a type
             switch triggers, the pick sitting in the old list is the
             normal case, and pulling here is what made every other
             type unreachable once anything was picked (TYPESWITCH
             fix, 8 Dec 2026). Later renders (leaving and returning
             to the subject) keep the shipped pull. */
          if (en.photo && !fromSubSwitch && pickIndexIn(list) < 0 && cat.subcategories && cat.subcategories.length) {
            var homeSub = null;
            cat.subcategories.forEach(function (s) {
              (s.gallery || []).forEach(function (item) { if (item.file === en.photo.file) homeSub = s; });
            });
            if (homeSub && homeSub.id !== activeSub[cat.id]) {
              activeSub[cat.id] = homeSub.id;
              renderStep();
              return;
            }
          }
          /* a pick pulls focus to itself (as shipped) */
          if (en.photo) {
            var pi = pickIndexIn(list);
            if (pi >= 0 && focus !== pi) { focus = pi; focusByCat[cat.id] = focus; }
          }
          renderStage();
          renderDock();
          updateValidation();
          var stageIsCustomPick = !!(isCustomFocus() && (en.upload || (en.text && !en.photo)));
          if (stageIsCustomPick || (stageItem && en.photo && en.photo.file === stageItem.file)) {
            pickBtn.disabled = true;
            pickBtn.textContent = tx("This is your pick ✓");
          } else if (isCustomFocus() && !en.upload && !en.text) {
            pickBtn.disabled = false;
            pickBtn.textContent = tx("Add your own dream");
          } else {
            pickBtn.disabled = false;
            pickBtn.textContent = tx("Choose this Dream");
          }
          /* B63: on the empty custom card the stage's own centered
             "Add yours" is the one action — the on-photo pick pill
             stands down there instead of duplicating it (Rob: too
             much real estate going to buttons). */
          if (isCustomFocus() && !en.upload && !en.text) pickBtn.classList.add("b3-off");
          else pickBtn.classList.remove("b3-off");
          var has = !!(en.photo || en.upload || en.text);
          if (has) {
            var remaining = 0;
            it.categories.forEach(function (c) {
              if (c.id === cat.id) return;
              var ec = entries[c.id];
              if (!ec.photo && !ec.upload && !ec.text) remaining++;
            });
            next.textContent = remaining === 0 ? tx("See my board ▶") : tx("Next dream ▶");
            next.className = "btn btn-ghost board-forward";
          } else {
            next.textContent = tx("Skip");
            next.className = "btn btn-ghost board-forward is-skip";
          }
          /* Spoken validation — mechanics unchanged: the line for the
             kind of entry plays once per kind per category; refreshes
             never replay it. */
          if (it.audio && it.audio.responses) {
            var kind = (en.photo || en.upload) ? cat.id : (en.text ? "typed" : null);
            if (kind && audioPlayed[cat.id] !== kind && it.audio.responses[kind]) {
              audioPlayed[cat.id] = kind;
              playBoardValidation(it.audio.responses[kind]);
            }
          }
          /* B65 first-pick hint: on the first subject, until the
             first pick is made anywhere on the board, the Choose
             pill pulses gently so a first-time viewer's eye lands
             on the way forward. */
          var anyPick = false;
          it.categories.forEach(function (c) {
            var ec = entries[c.id];
            if (ec.photo || ec.upload || ec.text) anyPick = true;
          });
          if (step === 0 && !anyPick && !pickBtn.disabled && !pickBtn.classList.contains("b3-off")) {
            pickBtn.classList.add("board-pick-hint");
          } else {
            pickBtn.classList.remove("board-pick-hint");
          }
        };

        renderDock();
        renderStage();
        refreshStep();
        /* B63.3: nothing pins at wrap level anymore — the dock is
           retired and the step controls live in the flow under the
           headline (see .b3-actions). */
        if (openCustomOnStep === cat.id) { openCustomOnStep = null; openCustom(); }
        /* B65 spoken guidance: the opening walkthrough the first
           time a step renders; an arrival line each time a later
           subject becomes current (queued behind any validation
           still playing — see queueArrival). */
        if (!introPlayed) { introPlayed = true; playBoardIntro(); }
        else queueArrival(cat.id);
      }
      function titleNodes(text, blueWord) {
        var nodes = [];
        String(text || "").split(" ").forEach(function (w, i) {
          if (i) nodes.push(document.createTextNode(" "));
          if (w === blueWord) nodes.push(el("span", "blue", w));
          else nodes.push(document.createTextNode(w));
        });
        return nodes;
      }

      function tileEl(cat, i) {
        var e = entries[cat.id];
        var t = el("div", "tile s" + i);
        /* B61: Gemini's thin cyan top hairline on every board tile. */
        t.appendChild(el("div", "tile-topbar"));
        var src = e.upload ? e.upload.dataUrl : (e.photo ? e.photo.file : null);
        if (src) {
          appendTilePhoto(t, src, entryLabel(cat) || cat.title);
        } else if (e.text) {
          t.classList.add("text-tile");
          t.appendChild(el("div", "tile-text", "“" + e.text + "”"));
        } else {
          t.classList.add("empty-tile");
          t.appendChild(el("div", "tile-text muted", cat.descriptor));
        }
        var lab = el("div", "tile-label");
        lab.appendChild(el("span", "tile-cat", cat.title));
        if (src && e.photo) lab.appendChild(el("span", "tile-pick", captionFor(cat, e.photo)));
        if (src && e.upload) lab.appendChild(el("span", "tile-pick", "My own photo"));
        if (src && e.text) lab.appendChild(el("span", "tile-words", "“" + e.text + "”"));
        t.appendChild(lab);
        return t;
      }

      function sanitizedBoard() {
        var out = {};
        it.categories.forEach(function (cat) {
          var e = entries[cat.id];
          out[cat.id] = {
            label: entryLabel(cat),
            photo: e.photo ? e.photo.file : null,
            uploaded: !!e.upload,
            text: e.text || ""
          };
        });
        return out;
      }

      function renderBoard() {
        refreshStep = null;
        card.classList.add("card-board");
        card.classList.add("card-bento");
        card.classList.add("card-b2");
        card.classList.remove("card-step");
        card.replaceChildren();
        clearWrapRows();
        /* B63.3: the selector pill names the board itself here;
           its sheet still jumps back to any subject. */
        updateSubjectUI();
        var wrapB = card.parentNode;
        if (wrapB) { wrapB.classList.add("wrap-b2"); wrapB.classList.remove("wrap-step"); }
        card.appendChild(el("div", "board-badge", tx("My Dream Board")));
        var title = el("div", "card-title board-title");
        titleNodes(it.title, it.titleBlueWord).forEach(function (n) { title.appendChild(n); });
        card.appendChild(title);
        card.appendChild(el("div", "card-instruction",
          viewer.name ? viewer.name + " — " + it.subtitle : it.subtitle));

        /* B57 ARRANGEMENT (Rob, 5 Dec 2026): before the finished-board
           actions, the viewer arranges their picks — reorder the tiles
           (tap two to swap; drag on desktop) and choose a layout. The
           arrangement drives the on-screen collage AND the exported
           image (Save / Wallpaper), so what they arrange is what they
           get. Skipped subjects keep their (empty) tile, as before. */
        var arrangeNote = el("div", "arrange-note",
          tx("Arrange your board — pick a layout, or turn on Customize Order to swap dreams around."));
        /* B61.1: the note coaches the Customize mode, so it shows
           only while that mode is on — the board opens calm and the
           collage gets the height (catalogue D9). */
        arrangeNote.hidden = true;
        card.appendChild(arrangeNote);
        var collageBox = el("div", "board-collage-box");
        card.appendChild(collageBox);
        var arrangeSelected = null;
        var arrangeEnabled = false;   // B60: reordering is opt-in (Customize Order)
        function swapCats(a, b) {
          var ia = boardOrder.indexOf(a), ib = boardOrder.indexOf(b);
          if (ia < 0 || ib < 0 || ia === ib) return;
          boardOrder[ia] = b; boardOrder[ib] = a;
          arrangeSelected = null;
          renderCollage();
        }
        function renderCollage() {
          collageBox.replaceChildren();
          var collage = el("div", "board-collage layout-" + boardLayoutKind);
          boardOrder.forEach(function (catId, di) {
            var cat = catById(catId);
            if (!cat) return;
            var t = tileEl(cat, di);
            if (boardLayoutKind === "grid") t.className = t.className.replace(/ s\d+/, " lay-cell");
            else if (boardLayoutKind === "collage") t.className = t.className.replace(/ s\d+/, " cx" + di);
            t.dataset.cat = catId;
            /* B61: Gemini's "#1 Priority" badge on the hero tile. */
            if (boardLayoutKind === "hero" && di === 0) t.appendChild(el("div", "tile-priority", tx("#1 Priority")));
            t.classList.add("arrange-tile");
            if (arrangeSelected === catId) t.classList.add("selected");
            t.setAttribute("draggable", "true");
            t.addEventListener("click", function () {
              if (!arrangeEnabled) return;
              if (!arrangeSelected) { arrangeSelected = catId; renderCollage(); }
              else if (arrangeSelected === catId) { arrangeSelected = null; renderCollage(); }
              else swapCats(arrangeSelected, catId);
            });
            t.addEventListener("dragstart", function (ev) {
              if (!arrangeEnabled) { if (ev.preventDefault) ev.preventDefault(); return; }
              try { ev.dataTransfer.setData("text/plain", catId); } catch (err) { /* shim */ }
            });
            t.addEventListener("dragover", function (ev) { if (ev.preventDefault) ev.preventDefault(); });
            t.addEventListener("drop", function (ev) {
              if (ev.preventDefault) ev.preventDefault();
              if (!arrangeEnabled) return;
              var src = null;
              try { src = ev.dataTransfer.getData("text/plain"); } catch (err) { /* shim */ }
              if (src) swapCats(src, catId);
            });
            collage.appendChild(t);
          });
          var words = el("div", "tile words-tile s5");
          if (boardLayoutKind === "grid") words.className = words.className.replace(/ s\d+/, " lay-cell");
          else if (boardLayoutKind === "collage") words.className = words.className.replace(/ s\d+/, " cx5");
          var wp = el("div", "words-text");
          wp.appendChild(document.createTextNode(langES() ? "QUÉDATE CON ESA " : "HOLD THAT "));
          wp.appendChild(el("span", "blue", langES() ? "IMAGEN" : "PICTURE"));
          words.appendChild(wp);
          collage.appendChild(words);
          collageBox.appendChild(collage);
          var pbtns = picker.querySelectorAll("button");
          for (var pb = 0; pb < pbtns.length; pb++) {
            if (pbtns[pb].dataset.layout === boardLayoutKind) pbtns[pb].classList.add("active");
            else pbtns[pb].classList.remove("active");
          }
          /* Keep the recorded answer in step with the arrangement —
             the first record happens at the end of renderBoard; every
             later swap/layout change re-records over it. */
          if (recorded) {
            recordAnswer(it, {
              board: sanitizedBoard(),
              arrangement: { order: boardOrder.slice(), layout: boardLayoutKind }
            });
          }
        }
        /* B60 (Gemini package, adjudicated): the layout switcher is a
           pill bar with the three named presets, and reordering sits
           behind a Customize Order toggle — off by default, so the
           board opens calm. */
        var controls = el("div", "composer-controls");
        var picker = el("div", "layout-picker");
        [["hero", tx("Hero Spotlight")], ["grid", tx("Balanced Grid")], ["collage", tx("Editorial Collage")]].forEach(function (opt) {
          var b = el("button", "btn btn-ghost small layout-btn", opt[1]);
          b.dataset.layout = opt[0];
          b.addEventListener("click", function () {
            boardLayoutKind = opt[0];
            arrangeSelected = null;
            renderCollage();
          });
          picker.appendChild(b);
        });
        controls.appendChild(picker);
        var custBtn = el("button", "btn btn-ghost small customize-toggle", tx("Customize Order"));
        custBtn.setAttribute("aria-pressed", "false");
        custBtn.addEventListener("click", function () {
          arrangeEnabled = !arrangeEnabled;
          arrangeSelected = null;
          arrangeNote.hidden = !arrangeEnabled;
          if (arrangeEnabled) custBtn.classList.add("active");
          else custBtn.classList.remove("active");
          custBtn.setAttribute("aria-pressed", arrangeEnabled ? "true" : "false");
          renderCollage();
        });
        controls.appendChild(custBtn);
        card.appendChild(controls);
        renderCollage();

        /* B58: a dashed "+ Add Dream" slot in the bento — the custom-
           dream entry on the arrangement screen (the filmstrip keeps
           its own "+ Your own" tile during picking). It returns the
           viewer to the first subject still missing a dream — or the
           first subject when all five are filled — with that subject's
           custom panel open. */
        var addSlot = el("button", "add-dream-slot");
        addSlot.appendChild(el("span", "add-dream-plus", "+"));
        addSlot.appendChild(el("span", "add-dream-text", tx("Add Dream — type it or upload a photo")));
        addSlot.addEventListener("click", function () {
          var target = 0;
          for (var i = 0; i < it.categories.length; i++) {
            var ei = entries[it.categories[i].id];
            if (!ei.photo && !ei.upload && !ei.text) { target = i; break; }
          }
          openCustomOnStep = it.categories[target].id;
          step = target;
          renderStep();
        });
        card.appendChild(addSlot);

        var close = el("div", "validation b2-close");
        textValidation(close, it.completeLine);
        card.appendChild(close);
        if (it.audio && it.audio.boardComplete) playNarration(it.audio.boardComplete);

        var actions = el("div", "board-actions");
        var saveBtn = el("button", "btn btn-ghost", tx("Save my board"));
        saveBtn.addEventListener("click", function () { exportBoard("standard"); });
        var wallBtn = el("button", "btn btn-ghost", tx("Save as phone wallpaper"));
        wallBtn.addEventListener("click", function () { exportBoard("wallpaper"); });
        var textBtn = el("button", "btn btn-ghost", tx("Text it to me"));
        var cont = el("button", "btn btn-primary board-continue", tx("Continue ▶"));
        cont.addEventListener("click", function () {
          var picks = {};
          it.categories.forEach(function (cat) {
            var e = entries[cat.id] || {};
            picks[cat.id] = e.photo ? e.photo.file : (e.upload ? "upload" : (e.text ? "text" : null));
          });
          emitEvent("dreamboard_completed", { picks: picks });
          closeCardAndProceed(it);
        });
        actions.appendChild(saveBtn);
        actions.appendChild(wallBtn);
        actions.appendChild(textBtn);
        actions.appendChild(cont);
        /* B49: the finished board's actions are pinned at WRAP level
           too (same discipline as the step navigation), so Continue
           and the save controls never scroll away with the summary
           card. */
        actions.classList.add("board-actions-pinned");
        var actWrap = card.parentNode;
        if (actWrap) actWrap.insertBefore(actions, actWrap.querySelector(".card-fallback-row"));
        else card.appendChild(actions);

        var note = el("div", "textback-note");
        note.hidden = true;
        /* B31 (workstream 5): the saved-board link line, revealed by the
           "Text it to me" tap alongside the confirmation note. */
        var linkLine = el("div", "board-link-line");
        linkLine.hidden = true;
        var linkA = document.createElement("a");
        linkA.className = "board-link";
        linkLine.appendChild(linkA);
        textBtn.addEventListener("click", function () {
          /* The request event now CARRIES the board link — a player URL
             that rebuilds this exact board — on every sink: the local
             event log, the §3 outbox, and (when lt is present) the
             our-CRM watch feed. The sending relay itself is CRM-side;
             what the player promises is only what it does here: the
             link exists and the request is recorded. */
          var link = buildBoardLink(sanitizedBoard());
          logEvent("dreamboard_text_requested", { interaction: it.id, board_link: link });
          emitEvent("dreamboard_text_requested", { board_link: link });
          ltEvent("dreamboard_text_requested", { board_link: link });
          note.replaceChildren();
          note.appendChild(document.createTextNode(
            it.textBackNote || "Your board is on its way — and it's saved at this link too."));
          note.hidden = false;
          if (link) {
            linkA.href = link;
            linkA.textContent = link;
            linkLine.hidden = false;
          }
        });
        card.appendChild(note);
        card.appendChild(linkLine);

        if (!recorded) {
          recorded = true;
          recordAnswer(it, {
            board: sanitizedBoard(),
            arrangement: { order: boardOrder.slice(), layout: boardLayoutKind }
          });
        }
      }

      /* -------- board export: pure layout spec + canvas render -------- */

      var EXPORT_SIZES = {
        standard: { width: 1200, height: 1500 },
        wallpaper: { width: 1179, height: 2556 }
      };

      function boardLayout(W, H, kind) {
        var pad = Math.round(W * 0.045);
        var headerH = Math.round(H * 0.12);
        var footerH = Math.round(H * 0.045);
        var gap = Math.round(W * 0.016);
        var gridX = pad, gridY = pad + headerH;
        var gridW = W - pad * 2;
        var gridH = H - gridY - footerH - pad;
        /* B57: the export honors the viewer's arrangement layout.
           hero = the original spans; grid = six equal cells (3×2);
           strip = one row of six square tiles, vertically centered. */
        var cols, rows, spans, origins, cellW, cellH;
        /* B60 (Gemini package, director-adjudicated): the third
           preset is Editorial Collage — a mosaic distinct from the
           hero spans — replacing the short-lived strip. */
        if (kind === "grid") {
          cols = 3; rows = 2;
          cellW = (gridW - gap * (cols - 1)) / cols;
          cellH = (gridH - gap * (rows - 1)) / rows;
          spans = [[1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1]];
          origins = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]];
        } else if (kind === "collage") {
          cols = 4; rows = 3;
          cellW = (gridW - gap * (cols - 1)) / cols;
          cellH = (gridH - gap * (rows - 1)) / rows;
          spans = [[2, 1], [1, 1], [1, 1], [2, 2], [1, 2], [1, 2]];
          origins = [[0, 0], [2, 0], [3, 0], [0, 1], [2, 1], [3, 1]];
        } else {
          cols = 4; rows = 3;
          cellW = (gridW - gap * (cols - 1)) / cols;
          cellH = (gridH - gap * (rows - 1)) / rows;
          spans = [[2, 2], [2, 1], [1, 1], [1, 1], [2, 1], [2, 1]];
          origins = [[0, 0], [2, 0], [2, 1], [3, 1], [0, 2], [2, 2]];
        }
        var tiles = spans.map(function (sp, i) {
          return {
            index: i,
            x: Math.round(gridX + origins[i][0] * (cellW + gap)),
            y: Math.round(gridY + origins[i][1] * (cellH + gap)),
            w: Math.round(cellW * sp[0] + gap * (sp[0] - 1)),
            h: Math.round(cellH * sp[1] + gap * (sp[1] - 1))
          };
        });
        return {
          width: W, height: H, pad: pad,
          header: { x: pad, y: pad, w: gridW, h: headerH },
          tiles: tiles,
          footer: { x: pad, y: H - pad - footerH, w: gridW, h: footerH }
        };
      }

      function exportBoard(kind) {
        var size = EXPORT_SIZES[kind] || EXPORT_SIZES.standard;
        var spec = boardLayout(size.width, size.height, boardLayoutKind);
        spec.kind = kind;
        spec.layout = boardLayoutKind;
        spec.order = boardOrder.slice();
        lastExport = spec;
        logEvent("dreamboard_export", { interaction: it.id, kind: kind, width: spec.width, height: spec.height });
        drawExport(spec);
        return spec;
      }

      function roundRectPath(g, x, y, w, h, r) {
        g.beginPath();
        g.moveTo(x + r, y);
        g.arcTo(x + w, y, x + w, y + h, r);
        g.arcTo(x + w, y + h, x, y + h, r);
        g.arcTo(x, y + h, x, y, r);
        g.arcTo(x, y, x + w, y, r);
        g.closePath();
      }

      function fitFont(g, text, maxW, basePx, weightStyle) {
        var px = basePx;
        g.font = weightStyle + " " + px + "px Montserrat, sans-serif";
        while (px > 12 && g.measureText(text).width > maxW) {
          px -= 2;
          g.font = weightStyle + " " + px + "px Montserrat, sans-serif";
        }
        return px;
      }

      function drawCover(g, img, r) {
        var iw = img.naturalWidth, ih = img.naturalHeight;
        if (!iw || !ih) return;
        var scale = Math.max(r.w / iw, r.h / ih);
        var sw = r.w / scale, sh = r.h / scale;
        g.save();
        roundRectPath(g, r.x, r.y, r.w, r.h, 18);
        g.clip();
        g.drawImage(img, (iw - sw) / 2, (ih - sh) / 2, sw, sh, r.x, r.y, r.w, r.h);
        g.restore();
      }

      function drawTileLabel(g, tile, cat, e, spec) {
        var label = cat ? entryLabel(cat) : null;
        g.save();
        roundRectPath(g, tile.x, tile.y, tile.w, tile.h, 18);
        g.clip();
        var bandH = Math.round(spec.height * 0.028) + 34;
        var grad = g.createLinearGradient(0, tile.y + tile.h - bandH, 0, tile.y + tile.h);
        grad.addColorStop(0, "rgba(11,21,38,0)");
        grad.addColorStop(1, "rgba(11,21,38,0.88)");
        g.fillStyle = grad;
        g.fillRect(tile.x, tile.y + tile.h - bandH, tile.w, bandH);
        g.fillStyle = "#9DBEFF";
        g.font = "800 " + Math.round(spec.width * 0.016 + 8) + "px Montserrat, sans-serif";
        g.fillText(cat.title, tile.x + 14, tile.y + tile.h - 34);
        if (label) {
          g.fillStyle = "#F5F6F8";
          /* B58: dream titles set in the editorial serif (titles only —
             the category line above stays Montserrat). */
          var lpx = fitFont(g, label, tile.w - 28, Math.round(spec.width * 0.02 + 10), "800");
          g.font = "italic 700 " + lpx + "px Georgia, 'Times New Roman', serif";
          g.fillText(label, tile.x + 14, tile.y + tile.h - 12);
        }
        g.restore();
      }

      function drawExport(spec) {
        var c = document.createElement("canvas");
        if (!c.getContext) return;      // headless shim: the spec is the product
        c.width = spec.width; c.height = spec.height;
        var g = c.getContext("2d");
        if (!g) return;
        try {
          var bg = g.createLinearGradient(0, 0, spec.width, spec.height);
          bg.addColorStop(0, "#0F2D5F"); bg.addColorStop(1, "#1B2C3E");
          g.fillStyle = bg;
          g.fillRect(0, 0, spec.width, spec.height);

          // header: title with the blue word, then the name/subtitle line
          var titlePx = fitFont(g, it.title, spec.header.w, Math.round(spec.width * 0.062), "italic 900");
          g.font = "italic 900 " + titlePx + "px Montserrat, sans-serif";
          var words = String(it.title).split(" ");
          var totalW = words.reduce(function (acc, w, i) {
            return acc + g.measureText(w).width + (i ? g.measureText(" ").width : 0);
          }, 0);
          var tx = spec.header.x + Math.max(0, (spec.header.w - totalW) / 2);
          var ty = spec.header.y + titlePx;
          words.forEach(function (w, i) {
            if (i) { tx += g.measureText(" ").width; }
            g.fillStyle = w === it.titleBlueWord ? "#007AFF" : "#F5F6F8";
            g.fillText(w, tx, ty);
            tx += g.measureText(w).width;
          });
          g.globalAlpha = 0.85;
          g.fillStyle = "#F5F6F8";
          var sub = (viewer.name ? viewer.name + " — " : "") + it.subtitle;
          fitFont(g, sub, spec.header.w, Math.round(spec.width * 0.024), "700");
          g.textAlign = "center";
          g.fillText(sub, spec.width / 2, ty + Math.round(spec.width * 0.045));
          g.textAlign = "left";
          g.globalAlpha = 1;

          // tiles without photos first (text / empty), placeholders for photos
          var jobs = spec.tiles.slice(0, it.categories.length).map(function (tile, i) {
            /* B57: tiles are in the viewer's arranged display order. */
            var cat = (spec.order && catById(spec.order[i])) || it.categories[i], e = entries[cat.id];
            var src = e.upload ? e.upload.dataUrl : (e.photo ? e.photo.file : null);
            return { tile: tile, cat: cat, e: e, src: src };
          });
          jobs.forEach(function (j) {
            g.save();
            roundRectPath(g, j.tile.x, j.tile.y, j.tile.w, j.tile.h, 18);
            g.clip();
            if (!j.src && j.e.text) {
              var tg = g.createLinearGradient(j.tile.x, j.tile.y, j.tile.x + j.tile.w, j.tile.y + j.tile.h);
              tg.addColorStop(0, "#007AFF"); tg.addColorStop(1, "#1E66BA");
              g.fillStyle = tg;
              g.fillRect(j.tile.x, j.tile.y, j.tile.w, j.tile.h);
              g.fillStyle = "#F5F6F8";
              g.textAlign = "center";
              var tpx = fitFont(g, "“" + j.e.text + "”", j.tile.w - 36, Math.round(spec.width * 0.03), "italic 900");
              g.font = "italic 700 " + tpx + "px Georgia, 'Times New Roman', serif";
              g.fillText("“" + j.e.text + "”", j.tile.x + j.tile.w / 2, j.tile.y + j.tile.h / 2);
              g.textAlign = "left";
            } else {
              g.fillStyle = "#394553";
              g.fillRect(j.tile.x, j.tile.y, j.tile.w, j.tile.h);
              if (!j.src) {
                g.fillStyle = "rgba(245,246,248,0.6)";
                g.textAlign = "center";
                fitFont(g, j.cat.descriptor, j.tile.w - 30, Math.round(spec.width * 0.02), "italic 700");
                g.fillText(j.cat.descriptor, j.tile.x + j.tile.w / 2, j.tile.y + j.tile.h / 2);
                g.textAlign = "left";
              }
            }
            g.restore();
            if (!j.src) drawTileLabel(g, j.tile, j.cat, j.e, spec);
          });

          // words tile
          var wt = spec.tiles[5];
          g.save();
          roundRectPath(g, wt.x, wt.y, wt.w, wt.h, 18);
          g.fillStyle = "#1B2C3E";
          g.fill();
          g.strokeStyle = "rgba(0,122,255,0.5)";
          g.stroke();
          g.textAlign = "center";
          var wpx = fitFont(g, langES() ? "QUÉDATE CON ESA IMAGEN" : "HOLD THAT PICTURE", wt.w - 30, Math.round(spec.width * 0.032), "italic 900");
          g.font = "italic 900 " + wpx + "px Montserrat, sans-serif";
          var seg1 = langES() ? "QUÉDATE CON ESA " : "HOLD THAT ", seg2 = langES() ? "IMAGEN" : "PICTURE";
          var w1 = g.measureText(seg1).width, w2 = g.measureText(seg2).width;
          var wx = wt.x + (wt.w - w1 - w2) / 2;
          g.fillStyle = "#F5F6F8";
          g.fillText(seg1, wx + w1 / 2, wt.y + wt.h / 2 + wpx * 0.35);
          g.fillStyle = "#007AFF";
          g.fillText(seg2, wx + w1 + w2 / 2, wt.y + wt.h / 2 + wpx * 0.35);
          g.textAlign = "left";
          g.restore();

          var pending = jobs.filter(function (j) { return j.src; });
          function finish() {
            jobs.forEach(function (j) { if (j.src) drawTileLabel(g, j.tile, j.cat, j.e, spec); });
            g.globalAlpha = 0.75;
            g.fillStyle = "#F5F6F8";
            var foot = (langES()
              ? (viewer.name ? "El tablero de sueños de " + viewer.name : "Mi tablero de sueños")
              : (viewer.name ? viewer.name + "'s dream board" : "My dream board")) +
              " · " + new Date().toISOString().slice(0, 10);
            fitFont(g, foot, spec.footer.w, Math.round(spec.width * 0.018), "700");
            g.textAlign = "center";
            g.fillText(foot, spec.width / 2, spec.footer.y + spec.footer.h * 0.7);
            g.textAlign = "left";
            g.globalAlpha = 1;
            try {
              if (c.toBlob) {
                c.toBlob(function (blob) {
                  if (!blob) return;
                  var a = document.createElement("a");
                  a.href = window.URL.createObjectURL(blob);
                  a.download = spec.kind === "wallpaper" ? "my-dream-board-wallpaper.jpg" : "my-dream-board.jpg";
                  a.click();
                  setTimeout(function () { window.URL.revokeObjectURL(a.href); }, 2000);
                }, "image/jpeg", 0.92);
              }
            } catch (err) { /* tainted canvas (file://) — export is best-effort in v1 */ }
          }
          if (!pending.length) { finish(); return; }
          var done = 0;
          pending.forEach(function (j) {
            var img = new window.Image();
            img.onload = function () { drawCover(g, img, j.tile); if (++done === pending.length) finish(); };
            img.onerror = function () { if (++done === pending.length) finish(); };
            img.src = j.src;
          });
        } catch (err) { /* export is best-effort; the board on screen is the product */ }
      }

      S.currentCard = {
        interaction: it,
        answer: function (spec) {
          it.categories.forEach(function (cat) {
            var s = spec && spec[cat.id];
            if (!s) return;
            if (s.photo != null && cat.gallery && cat.gallery[s.photo]) {
              entries[cat.id].photo = cat.gallery[s.photo];
              entries[cat.id].upload = null;
            }
            if (s.upload) { entries[cat.id].upload = { dataUrl: s.upload }; entries[cat.id].photo = null; }
            if (s.text) entries[cat.id].text = s.text;
          });
          step = it.categories.length;
          renderStep();
        },
        pickPhoto: function (catId, index) {
          var cat = catById(catId);
          if (cat && cat.gallery && cat.gallery[index]) pickPhoto(cat, cat.gallery[index]);
        },
        selectSubcategory: function (catId, subId) {
          var cat = catById(catId);
          if (cat) setSubcategory(cat, subId);
        },
        getSubcategory: function (catId) {
          var cat = catById(catId);
          var s = cat ? activeSubcat(cat) : null;
          return s ? s.id : null;
        },
        typeText: function (catId, text) {
          var cat = catById(catId);
          if (cat) { setText(cat, text); if (isCurrent(cat) && refreshStep) refreshStep(); }
        },
        upload: function (dataUrl) {
          var cat = it.categories[step];
          if (cat) setUpload(cat, dataUrl);
        },
        next: function () { if (step < it.categories.length) { step++; renderStep(); } },
        exportBoard: function (kind) { return exportBoard(kind); },
        getEntry: function (catId) { return entries[catId]; },
        getLastExport: function () { return lastExport; },
        continue: function () {
          /* B49: the board's Continue lives at wrap level now (with
             the rest of the pinned board actions), so look in the
             wrap, not just the card. */
          var scope = card.parentNode || card;
          var btn = scope.querySelector("button.board-continue");
          if (btn) btn.click();
        }
      };
      renderStep();
    },

    /* B52 (2 Dec 2026) — the Section 7 recap stop-cards are RETIRED.
       The closeNumber (I-12) and closeBoard (I-13) renderers that stood
       here paused the film mid-recap: I-12 with a KEEP GOING button the
       viewer had to tap, I-13 on a 7-second hold — and both duplicated
       recap cards the film itself bakes in. Rob, from his phone
       recording of the live cut: the recap "should just be playing
       like a video... it keeps stopping and starting and you have to
       keep pressing play — all that should be eliminated." So the two
       interactions are out of the manifest and their renderers are gone:
       from the Section 7 start to the fork, playback is continuous.
       What personalizes the stretch now rides the PLAYING film — the
       dynamic number chips (the viewer's calculator result over the
       baked reveal cards) and the play-over Dream Board cover + zoom
       (its heading strings live in manifest.closeCover). The five real
       interactions keep their stop-and-answer design — except the
       fork, which since Rob's 15 Dec 2026 restructure no longer stops
       the film at all (see the fork renderer below). The cards' overlay-only written lines are inventoried
       in hidden_files/recap-straight-through-fix-20261202.md for Rob's
       decision; nothing they carried was spoken. */

    /* The Fork (I-11) — the film's final beat and only ask. The film itself
       speaks the question mid-close, and the COMPLETE close plays for
       every viewer first — benediction, music tail, motto end card
       (Rob's restructure, 15 Dec 2026: "the whole close before you say
       yes"). The card opens only once the film has ended: checkTriggers
       defers the fork and onEnded fires it at the end. RED: the
       enrollment screen follows (completeSection -> finish). BLUE: the
       blue readback plays, then Continue completes to the recap end
       screen. Neither path replays the close. (History: the card used
       to open in the film's decision hold at the fork trigger, RED
       resuming the tail and BLUE skipping it.)
       B48 (Rob, 1 Dec 2026): the two pill BUTTONS are retired — the fork
       renders as two stacked cards (a bold brand-blue primary over a
       muted slate secondary; B82: the badge tags read THE WAY OUT /
       STAY THE COURSE, the film's own fork labels — copy locked in
       FORK_CARDS, branched on the I-04 jar pick). The
       paths, events and response boxes below are the old fork's,
       unchanged. */
    fork: function (it) {
      var ctx = openCard(it), card = ctx.card;
      addQuestion(card, it);
      var stack = el("div", "fork-stack");
      card.appendChild(stack);
      var box = addValidation(card);
      var state = { done: false, choice: null };
      var copy = forkCards();
      var byId = {};
      ["red", "blue"].forEach(function (id) {
        var opt = null;
        it.options.forEach(function (o) { if (o.id === id) opt = o; });
        if (!opt) return;
        var isPrimary = id === "red";
        var c = isPrimary ? copy.primary : copy.secondary;
        var b = el("button", "opt-btn fork-card " + (isPrimary ? "fork-primary pill-red" : "fork-secondary pill-blue"));
        var badge = el("span", "fork-badge");
        if (c.hero) {
          var hp = c.badge.split(c.hero);
          badge.appendChild(document.createTextNode(hp[0]));
          badge.appendChild(el("span", "fork-badge-hero", c.hero));
          badge.appendChild(document.createTextNode(hp[1] || ""));
        } else {
          badge.textContent = c.badge;
        }
        b.appendChild(badge);
        b.appendChild(el("span", "fork-headline", c.headline));
        b.appendChild(el("span", "fork-sub", c.subtext));
        b.addEventListener("click", function () {
          /* B40 (Rob's UI rule, 30 Nov 2026): after a BLUE tap the RED
             pill stays ACTIVE at full strength — tapping it takes the
             normal red path, and the recorded choice + fork_chosen
             event reflect the FINAL choice. Re-tapping the same pill,
             or blue after any choice, is a no-op. */
          if (state.done && state.choice === opt.id) return;
          if (state.done && opt.id === "blue") return;
          state.done = true;
          state.choice = opt.id;
          recordAnswer(it, { option: opt.id, label: opt.label });
          emitEvent("fork_chosen", { choice: opt.id });
          ltEvent("fork_chosen", { choice: opt.id });
          if (opt.id === "red") {
            stopNarration();
            $("overlay").hidden = true;
            $("overlay").replaceChildren();
            S.currentCard = null;
            /* Closing restructure (Rob, 15 Dec 2026): the card now opens
               AFTER the film's close has played in full, so there is no
               tail left to resume — completing the section routes to
               the enrollment screen. (An ended film must never be
               "resumed": play() would restart it from the top.) The
               mid-film branch is kept for any legacy mid-film showing. */
            if (video.ended) completeSection(); else playVideo();
            return;
          }
          b.classList.add("picked");
          showValidation(box, it, function (bx) {
            /* B112: the NO-path screen — Rob's warm not-yet copy as
               paragraphs, then a clearly tappable door into the FAQ
               library (the same openFaq() the recap end screen's GO
               DEEPER button uses, after the section completes the way
               Continue completes it). */
            var full = noPathText(forkCopyText(it.blueValidation || ""));
            full.split(/\n\n+/).forEach(function (para) {
              if (para.trim()) textValidation(bx, para.trim());
            });
            /* NOTE: this button must NOT carry the btn-primary class.
               After showValidation, the fork handler finds the box's
               first "button.btn-primary" (the Continue button) and
               clones-and-rebinds it — a btn-primary FAQ button placed
               here would be cloned (listeners stripped) and rebound
               to Continue's behavior. The primary look is therefore
               inlined from the .btn-primary rule instead. */
            var faqBtn = el("button", "btn btn-big fork-faq-btn", tx("Check out our FAQ section"));
            if (langES()) faqBtn.style.display = "none";  /* ES skip (Kevin, 29 Dec 2026): GO DEEPER hidden until Spanish FAQ films exist */
            faqBtn.style.marginTop = "14px";
            faqBtn.style.background = "var(--blue-grad)";
            faqBtn.style.boxShadow = "0 8px 24px rgba(36, 86, 216, .45)";
            faqBtn.addEventListener("click", function () {
              stopNarration();
              $("overlay").hidden = true;
              $("overlay").replaceChildren();
              S.currentCard = null;
              /* Complete the section exactly the way Continue does,
                 then open the FAQ library — finish() is synchronous,
                 so on the ended film the end screen exists by the
                 time openFaq() runs. On a not-yet-ended film (legacy
                 mid-film showing) the tail plays out first and the
                 library opens the moment finish() lands. */
              if (video.ended) { completeSection(); openFaq(); }
              else {
                playVideo();
                var faqPoll = setInterval(function () {
                  if (S.finished) { clearInterval(faqPoll); openFaq(); }
                }, 400);
                setTimeout(function () { clearInterval(faqPoll); }, 90000);
              }
            });
            bx.appendChild(faqBtn);
          });
          if (it.blueAudio) playNarration(it.blueAudio);
          var link = forkContactLink();
          if (link) box.appendChild(link);
          /* Closing restructure (Rob, 15 Dec 2026): the fork card opens
             only AFTER the film's complete close has played for every
             viewer, so Continue no longer resumes anything — it
             completes the section, and finish() sends the blue choice
             to the recap screen (red goes to enrollment). The mid-film
             branch is kept for any legacy mid-film showing. */
          var cont = box.querySelector("button.btn-primary");
          if (cont) {
            var fresh = cont.cloneNode(true);
            cont.replaceWith(fresh);
            fresh.addEventListener("click", function () {
              stopNarration();
              $("overlay").hidden = true;
              $("overlay").replaceChildren();
              S.currentCard = null;
              if (video.ended) completeSection(); else playVideo();
            });
          }
        });
        stack.appendChild(b);
        byId[id] = b;
      });
      var buttons = it.options.map(function (opt) { return byId[opt.id]; });
      S.currentCard = { interaction: it, answer: function (id) {
        buttons.forEach(function (b, i) { if (it.options[i].id === id) b.click(); });
      }, continue: function () { var btn = box.querySelector("button.btn-primary"); if (btn) btn.click(); } };
      spotlight(buttons, state);
    }
  };

  /* B29 (28 Nov 2026): a picked photo is shown WHOLE on every board
     surface — never cropped by its tile. The tile keeps its grid shape;
     inside it, a blurred, darkened copy of the same photo fills the tile
     (object-fit: cover, see .tile-bg in the CSS) and the photo proper
     sits on top with object-fit: contain. Full car, full faces — no
     stretched pixels, no bare letterbox bars. Shared by the board
     screen's tileEl and by savedCollageEl so the finished board, the
     recap, the enrollment screen and the I-13 close card all treat
     photos identically. (Before B29 the single img used object-fit:
     cover in 4:3 cells, which cut the nose and tail off wide photos —
     the Z06 pick is 1.65:1 — on the finished-board screen.) */
  /* ---------------- B36: gallery image resilience ----------------
   * Diagnosis (30 Nov 2026): all 392 Dream Board image references
   * are valid JPEGs, present in the repo, and served live with
   * byte-identical content (verified file by file) — yet on Rob's
   * phone, scattered photos failed: Safari's broken-image glyph on
   * some, a silent black box on others. The board created up to 290
   * <img> requests at once (the Ride stream) and had NO error
   * handling anywhere, so one transient failure was permanent and
   * ugly. The fix, in three parts: stream photos load only as they
   * approach the viewport (see the dreamboard renderer), every
   * gallery photo gets ONE automatic retry, and a photo that still
   * fails hides itself while its frame falls back to the label on
   * the brand background — never a glyph, never a black hole. */
  function armImgFallback(img, onGiveUp) {
    var retried = false;
    img.addEventListener("error", function () {
      var src = img.src || img.getAttribute("src") || "";
      if (!retried && src && src.indexOf("data:") !== 0) {
        retried = true;
        /* A cache-busting retry: Pages serves the same file, but a
           poisoned cache entry or a reset connection gets a fresh
           request instead of an instant replay of the failure. */
        img.src = src + (src.indexOf("?") >= 0 ? "&" : "?") + "r=1";
        return;
      }
      img.hidden = true;
      if (onGiveUp) onGiveUp();
    });
  }

  function appendTilePhoto(tile, src, alt) {
    var bg = document.createElement("img");
    bg.className = "tile-bg";
    bg.alt = "";
    bg.setAttribute("aria-hidden", "true");
    armImgFallback(bg, function () { tile.classList.add("img-fallback"); });
    bg.src = src;
    tile.appendChild(bg);
    var fg = document.createElement("img");
    fg.className = "tile-fg";
    fg.alt = alt || "";
    armImgFallback(fg, function () { tile.classList.add("img-fallback"); });
    fg.src = src;
    tile.appendChild(fg);
  }

  /* The viewer's saved Dream Board as the same mosaic the board screen
     shows (B20, 28 Nov 2026) — built from the sanitized answer, so photo
     picks render from their file paths and text picks from their words;
     an uploaded photo keeps its label only (its image data lives just in
     the picking session). Returns null when the manifest carries no
     dreamboard interaction to take the category set from. */
  function savedCollageEl(board) {
    var db = null;
    (S.manifest.sections || []).forEach(function (sec) {
      (sec.interactions || []).forEach(function (x) { if (x.type === "dreamboard") db = x; });
    });
    if (!db) return null;
    var collage = el("div", "board-collage");
    db.categories.forEach(function (cat, i) {
      var e = board[cat.id] || {};
      var t = el("div", "tile s" + i);
      /* B40 dream-passage zoom: tiles carry their category + whether
         they hold a real pick, so the close cover can pan/zoom to the
         viewer's own ride/home tile (never to an empty/stock tile). */
      t.dataset.cat = cat.id;
      if (e.photo || e.upload || e.text) t.dataset.pick = "1";
      if (e.photo) {
        appendTilePhoto(t, e.photo, e.label || cat.title);
      } else if (e.text) {
        t.classList.add("text-tile");
        t.appendChild(el("div", "tile-text", "\u201C" + e.text + "\u201D"));
      } else {
        t.classList.add("empty-tile");
        t.appendChild(el("div", "tile-text muted", e.uploaded ? "My own photo" : (cat.descriptor || "")));
      }
      var lab = el("div", "tile-label");
      lab.appendChild(el("span", "tile-cat", cat.title));
      if (e.photo && e.label) lab.appendChild(el("span", "tile-pick", e.label));
      if (e.uploaded) lab.appendChild(el("span", "tile-pick", tx("My own photo")));
      if (!e.photo && e.text) lab.appendChild(el("span", "tile-words", "\u201C" + e.text + "\u201D"));
      t.appendChild(lab);
      collage.appendChild(t);
    });
    var words = el("div", "tile words-tile s5");
    var wp = el("div", "words-text");
    wp.appendChild(document.createTextNode(langES() ? "QUÉDATE CON ESA " : "HOLD THAT "));
    wp.appendChild(el("span", "blue", langES() ? "IMAGEN" : "PICTURE"));
    words.appendChild(wp);
    collage.appendChild(words);
    return collage;
  }

  /* ---------------- Dream Board share link (B31 workstream 5) ----------------
   * The board travels as a compact pick list in a player URL:
   *   ?board=<token>.<token>.<token>.<token>.<token>
   * One token per Dream Board category, in manifest order. A token is
   * "-" for no pick, or parts joined by "+": a catalog photo pick is
   * its index in the category's flattened gallery, base-36 (e.g. "a9");
   * an upload is "u"; typed words are "t" + base64url(text). Opening
   * the URL rebuilds the identical sanitized board (same shape
   * sanitizedBoard() records) and shows it on the board view screen. */
  function dreamboardInteraction() {
    var db = null;
    (S.manifest.sections || []).forEach(function (sec) {
      (sec.interactions || []).forEach(function (x) { if (x.type === "dreamboard") db = x; });
    });
    return db;
  }
  function encodeTextToken(text) {
    try {
      if (typeof window.btoa === "function") {
        return window.btoa(unescape(encodeURIComponent(text)))
          .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
      }
    } catch (e) { /* fall through to the percent form */ }
    return encodeURIComponent(text).replace(/\./g, "%2E");
  }
  function decodeTextToken(tok) {
    try {
      if (tok.indexOf("%") >= 0) return decodeURIComponent(tok);
      if (typeof window.atob === "function") {
        var b = tok.replace(/-/g, "+").replace(/_/g, "/");
        while (b.length % 4) b += "=";
        return decodeURIComponent(escape(window.atob(b)));
      }
    } catch (e) { /* undecodable text decodes to empty */ }
    return "";
  }
  function encodeBoard(board) {
    var db = dreamboardInteraction();
    if (!db) return "";
    return db.categories.map(function (cat) {
      var e = (board || {})[cat.id] || {};
      var parts = [];
      if (e.photo) {
        var idx = -1;
        (cat.gallery || []).forEach(function (item, i) { if (item.file === e.photo) idx = i; });
        if (idx >= 0) parts.push(idx.toString(36));
      }
      if (e.uploaded) parts.push("u");
      if (e.text) parts.push("t" + encodeTextToken(e.text));
      return parts.length ? parts.join("+") : "-";
    }).join(".");
  }
  function decodeBoard(str) {
    var db = dreamboardInteraction();
    if (!db || !str) return null;
    var tokens = String(str).split(".");
    var board = {}, any = false;
    db.categories.forEach(function (cat, ci) {
      var entry = { label: null, photo: null, uploaded: false, text: "" };
      var tok = tokens[ci];
      if (tok && tok !== "-") {
        tok.split("+").forEach(function (part) {
          if (part === "u") entry.uploaded = true;
          else if (part.charAt(0) === "t") entry.text = decodeTextToken(part.slice(1));
          else {
            var idx = parseInt(part, 36);
            var item = (cat.gallery || [])[idx];
            if (item) entry.photo = item.file;
          }
        });
      }
      /* Label follows the same precedence sanitizedBoard records:
         photo label, then "My own photo" for uploads, then the words. */
      if (entry.photo) {
        (cat.gallery || []).forEach(function (item) { if (item.file === entry.photo) entry.label = item.label; });
      } else if (entry.uploaded) entry.label = tx("My own photo");
      else if (entry.text) entry.label = entry.text;
      if (entry.photo || entry.uploaded || entry.text) any = true;
      board[cat.id] = entry;
    });
    return any ? board : null;
  }
  function buildBoardLink(board) {
    var b = board || ((S.answers.dream_board && S.answers.dream_board.board) || {});
    var enc = encodeBoard(b);
    if (!enc) return "";
    var q = [];
    if (viewer.ref) q.push("ref=" + encodeURIComponent(viewer.ref));
    if (viewer.name) q.push("name=" + encodeURIComponent(viewer.name));
    q.push("board=" + encodeURIComponent(enc));
    var base = "";
    try { base = String(window.location.href || "").split(/[?#]/)[0]; } catch (e) { /* shim */ }
    return base + "?" + q.join("&");
  }
  function showBoardView(board) {
    var screen = $("screen-board"), wrap = $("board-view-collage");
    if (!screen || !wrap) return false;
    wrap.replaceChildren();
    var c = savedCollageEl(board);
    if (c) wrap.appendChild(c);
    showScreen("screen-board");
    return true;
  }

  /* ---------------- enrollment screen (RED branch) ---------------- */

  function renderEnrollment() {
    emitEvent("enrollment_viewed", {});
    var M = S.manifest, en = M.enrollmentScreen;
    $("enroll-heading").textContent = viewer.name ? viewer.name + " — " + en.heading : en.heading;
    /* B40 (Rob's copy ruling, 30 Nov 2026): the RED fork response box
       lives HERE — the red choice transitions to enrollment without
       delaying the s07 tail playback, and "Complete your setup below" is true
       on this screen. Text only (no spoken version — s07's film tail
       already spoke the red response). Shown when the FINAL fork
       choice is red. */
    var fnote = $("enroll-fork-note");
    if (fnote) {
      fnote.replaceChildren();
      var forkIt = null;
      M.sections.forEach(function (sec) { (sec.interactions || []).forEach(function (x) { if (x.id === "I-11") forkIt = x; }); });
      if (forkIt && forkIt.redValidation && S.answers.fork_choice && S.answers.fork_choice.option === "red") {
        fnote.appendChild(el("p", "enroll-fork-text", forkCopyText(forkIt.redValidation)));
        var flink = forkContactLink();
        if (flink) fnote.appendChild(flink);
        fnote.hidden = false;
      } else { fnote.hidden = true; }
    }
    // Personalization: the viewer's own Dream Board picture (their Ride pick).
    var board = (S.answers.dream_board && S.answers.dream_board.board) || {};
    var pic = null;
    ["ride", "home", "escape", "calendar", "legacy"].forEach(function (k) {
      if (!pic && board[k] && board[k].photo) pic = board[k].photo;
    });
    var img = $("enroll-dream-img");
    if (pic) { img.src = pic; img.hidden = false; } else { img.hidden = true; }
    /* B20: the whole board leads the enrollment screen, not one photo —
       whenever the viewer built a board, the collage replaces the
       single-photo banner. */
    var eb = $("enroll-board");
    if (eb) {
      eb.replaceChildren();
      var ec = pic ? savedCollageEl(board) : null;
      if (ec) { eb.appendChild(ec); eb.hidden = false; img.hidden = true; }
      else { eb.hidden = true; }
    }
    /* Dream line (recap beat 3): with a picture, the built dream line; with
       NO picture selected, Rob's approved beat-3 alternate (22 Nov 2026) —
       the line must not point at a picture that doesn't exist. */
    var rb3 = (M.endScreen && M.endScreen.recapBeats && M.endScreen.recapBeats.beat3_picture) || {};
    $("enroll-dream-line").textContent = pic ? en.dreamLine
      : (rb3.noPicture ? rb3.noPicture.text : en.dreamLine);
    var calc = S.answers.calculator_spend;
    var cl = $("enroll-calc-line");
    var calcMo = calc ? (calc.backMonthly != null ? calc.backMonthly : calc.floorBackMonthly) : null;
    /* B56: a stored 0 is NOT a viewer number (see the calculator's
       zero-entry rule) — the line hides rather than print $0/mo · $0/yr
       next to the viewer's real figures. */
    if (calc && calcMo != null && calcMo > 0) {
      cl.textContent = en.calcLineTemplate
        .replace("{monthly}", fmtMoney(calcMo))
        .replace("{yearly}", fmtYearlyFromMonthly(calcMo));
      cl.hidden = false;
    } else { cl.hidden = true; }
    $("enroll-due-title").textContent = en.dueTodayTitle;
    var due = $("enroll-due"); due.replaceChildren();
    en.dueToday.forEach(function (line) { due.appendChild(el("li", null, line)); });
    $("enroll-renew-title").textContent = en.renewalsTitle;
    var ren = $("enroll-renew"); ren.replaceChildren();
    en.renewals.forEach(function (line) { ren.appendChild(el("li", null, line)); });
    var pn = $("enroll-programs-note");
    if (pn && en.programsNote) pn.textContent = en.programsNote;
    $("enroll-refund").textContent = en.refund;
    $("enroll-ids").textContent = en.idsNote;
    var ids = $("enroll-ids-link");
    ids.href = en.idsUrl; ids.textContent = en.idsLabel;
    /* Enroll bailout (Rob, 6 Dec 2026): a viewer who reaches this
       screen and isn't ready had no way back. A small, quiet link in
       the IDS link's own treatment, right under it, opens the FAQ
       library — the library's Get Started returns here, so the trip
       is round. The click is wired once in boot (below), like the
       other FAQ entries; this render only sets the words. */
    var mi = $("enroll-more-info");
    if (mi) mi.textContent = en.moreInfoLabel || "Not ready yet? Get more information";
    var btn = $("enroll-button");
    btn.href = ctaHref();
    btn.textContent = en.buttonLabel;
    btn.addEventListener("click", function () {
      logEvent("enroll_clicked", { href: btn.href, ref: viewer.ref || null });
      S.enrollClickedAt = new Date().toISOString();
      emitEvent("enroll_clicked", { via: "enrollment_screen" });
      ltEvent("enroll_clicked", { via: "enrollment_screen" });
    });
    $("enroll-note").textContent = viewer.ref
      ? M.cta.noteWithRef.replace("{ref}", refDisplay())
      : M.cta.noteGeneric;
  }

  /* ---------------- end screen: answer recap + CTA ---------------- */

  function summarizeAnswer(it, value) {
    if (value == null) return null;
    switch (it.type) {
      case "binary":
      case "fork":
        return value.label || null;
      case "quiz":
        return value.text + (value.correct ? (langES() ? " — correcto" : " — right") : "");
      case "ranking": {
        var top = it.options.filter(function (o) { return o.id === value.order[0]; })[0];
        if (!top) return null;
        return it.variant === "personal"
          ? top.label + (langES() ? " es a donde va la mayor parte del dinero" : " is where the most money goes")
          : top.label + (langES() ? " fue tu n.º 1" : " was your #1");
      }
      case "multiselect":
        if (value.response === "none" || !(value.labels && value.labels.length)) return langES() ? "ninguna de ellas" : "none of them";
        return (value.labels || []).join(" · ");
      case "bestyear":
        return value.label + (langES() ? " al año" : " a year");
      case "calculator":
        return fmtMoney(value.totalMonthly || 0) + (langES() ? " al mes" : " a month");
      case "dreamboard": {
        var labels = [];
        (it.categories || []).forEach(function (c) {
          var e = (value.board || {})[c.id];
          if (e && e.label) labels.push(e.label);
        });
        return labels.length ? (langES() ? "imaginaste la vida: " : "you pictured the life: ") + labels.join(" · ") : (langES() ? "empezaste tu tablero" : "you started your board");
      }
    }
    return null;
  }

  function finish() {
    S.finished = true;
    /* B31 (workstream 3): finish() is the completion signal — set the
       persistent seek-unlock flag the moment it is reached. */
    markCompleted();
    /* B44: the finish is reported too — a returning open of this
       link on ANY device then gets the completion unlock, never a
       stale resume offer. */
    reportFinished();
    /* B32: completion supersedes resume — no saved progress survives
       the finish line (the B31 unlock governs returning viewers). */
    try { window.localStorage.removeItem(PROGRESS_KEY); } catch (e) { /* in-session state still correct */ }
    pauseVideo();
    logEvent("finished", { answers: S.answers });
    var M = S.manifest, end = M.endScreen;

    // RED fork branch: the personalized enrollment screen replaces the recap.
    if (M.enrollmentScreen && S.answers.fork_choice && S.answers.fork_choice.option === "red") {
      renderEnrollment();
      showScreen("screen-enroll");
      persist();
      return;
    }

    // Motto beat — one word in blue per line.
    var motto = $("motto");
    motto.replaceChildren();
    end.motto.forEach(function (line) {
      var div = el("div");
      var words = line.split(" ");
      words.forEach(function (w, i) {
        if (i) div.appendChild(document.createTextNode(" "));
        if (i === words.length - 1) { var s = el("span", "blue", w); div.appendChild(s); }
        else div.appendChild(document.createTextNode(w));
      });
      motto.appendChild(div);
    });

    $("recap-title").textContent = viewer.name ? viewer.name + " — " + end.recapTitle : end.recapTitle;

    var list = $("recap-list");
    list.replaceChildren();
    M.sections.forEach(function (sec) {
      sec.interactions.forEach(function (it) {
        if (!it.recap) return;
        var meta = S.answerMeta[it.id];
        if (!meta) return;
        var said = summarizeAnswer(it, meta.value);
        if (!said) return;
        var item = el("div", "recap-item");
        var text = end.recapPattern
          .replace("{question}", it.recap.questionShort)
          .replace("{answer}", said);
        item.appendChild(document.createTextNode(text));
        list.appendChild(item);
        /* B12 (27 Nov 2026): the Golden Lid branch of the lids beat. The
           lids recap is this dynamic-text item (the three voiced beats are
           belief / rewards / picture — the lids beat is never voiced), so
           when the viewer's picks include the Golden Lid, the approved
           branch line follows the standard readback as its own recap line.
           All other categories' readback is untouched. */
        if (it.id === "I-04" && it.recap.goldenLine && meta.value &&
            meta.value.selected && meta.value.selected.indexOf("golden") >= 0) {
          var gItem = el("div", "recap-item recap-golden");
          gItem.appendChild(document.createTextNode(it.recap.goldenLine));
          list.appendChild(gItem);
        }
      });
    });

    /* The recap state the board mosaic needs (the prose beats that
       used to compose here were removed by Rob's 30 Nov 2026 ruling —
       see the B40 RECAP note below). */
    var beliefMeta = S.answerMeta["I-01"];
    var beliefOpt = beliefMeta && beliefMeta.value ? beliefMeta.value.option : null;
    var calcAns = S.answers.calculator_spend;
    var calcResultMo = calcAns ? (calcAns.backMonthly != null ? calcAns.backMonthly : calcAns.floorBackMonthly) : null;
    var hasCalcResult = !!(calcAns && calcResultMo > 0);
    var boardAns = S.answers.dream_board && S.answers.dream_board.board;
    var hasBoardEntry = false, hasPicture = false;
    if (boardAns) {
      for (var bk in boardAns) {
        var be = boardAns[bk];
        if (be && (be.photo || be.upload || be.text || be.label)) hasBoardEntry = true;
        if (be && (be.photo || be.upload)) hasPicture = true;
      }
    }
    // B20: the board itself, front and center at the top of the recap.
    var rb = $("recap-board");
    if (rb) {
      rb.replaceChildren();
      var rc = (boardAns && hasPicture) ? savedCollageEl(boardAns) : null;
      if (rc) { rb.appendChild(rc); rb.hidden = false; } else { rb.hidden = true; }
    }
    /* B40 RECAP (Rob's rulings, 30 Nov 2026): the prose block is GONE
       from this page — the belief callback, the rewards paragraph, the
       picture/pivot paragraph, the Best Case paragraph and the
       Joneses line, together with their narration chain. The answer
       CARDS are the recap; the $52.80 average lives at the calculator
       reveal only and appears nowhere on this page. The manifest
       keeps the retired texts on file (beat 3's no-picture line still
       serves the enrollment screen's dream line); nothing renders
       them here anymore. */

    var cta = $("cta-button");
    var href = ctaHref();
    cta.href = href;
    cta.textContent = M.cta.buttonLabel;
    cta.addEventListener("click", function () {
      logEvent("cta_clicked", { href: href, ref: viewer.ref || null });
      S.enrollClickedAt = new Date().toISOString();
      emitEvent("enroll_clicked", { via: "end_screen" });
      ltEvent("enroll_clicked", { via: "end_screen" });
    });
    $("cta-note").textContent = viewer.ref
      ? M.cta.noteWithRef.replace("{ref}", refDisplay())
      : M.cta.noteGeneric;

    showScreen("screen-end");
    persist();
  }


  /* ---------------- FAQ library (player v3, 27 Nov 2026) ----------------
   * The blue path's final stop. finish() builds the recap end screen; its
   * GO DEEPER button opens this library: the Revision 3 landing text, then
   * the category menu under "GO DEEPER \u2014 PICK YOUR QUESTION". Entries
   * play inside the player; an entry earns a watched tick when its video
   * plays to the end. The get-started button sits at the bottom of the
   * landing, the menu, and every entry screen, and routes to the SAME
   * enrollment screen the red path uses. FAQ activity is logged locally
   * only (logEvent): the CRM sender prompt is driven by the fork_chosen
   * event the fork already emits \u2014 no new outbound events are invented
   * for browsing the library. */
  var faqVideoEl = null;
  var faqGreetEl = null, faqSenderEl = null;  // B19 name spots, created once in renderFaq
  var faqCurrentEntry = null;

  function faqEntryTitle(e) { return (countryCA() && e.titleCA) ? e.titleCA : e.title; }
  function faqEntryById(id) {
    var found = null;
    if (!S.manifest.faq) return null;
    S.manifest.faq.categories.forEach(function (cat) {
      (cat.entries || []).forEach(function (e) { if (e.id === id) found = e; });
    });
    return found;
  }
  function fmtDuration(sec) {
    sec = Math.round(sec || 0);
    return Math.floor(sec / 60) + ":" + ("0" + (sec % 60)).slice(-2);
  }
  function renderFaq() {
    var faq = S.manifest.faq;
    if (!faq) return;
    $("faq-headline").textContent = faq.headline;
    $("faq-small").textContent = faq.smallLine;
    $("faq-landing").textContent = faq.landingText;
    $("btn-faq-start").textContent = faq.getStartedLabel;
    $("btn-faq-back").textContent = faq.backLabel;
    /* Name spots (B19, 28 Nov 2026): the library greets the viewer by
       name, and the sender is named beside the get-started button —
       the same two names the start screen carries. The elements are
       created once and reused on every render; with no name/ref on
       the link they stay hidden and the library renders as before. */
    if (!faqGreetEl) {
      var landEl = $("faq-landing");
      if (landEl && landEl.parentNode && landEl.parentNode.insertBefore) {
        faqGreetEl = el("div", "faq-greeting");
        landEl.parentNode.insertBefore(faqGreetEl, landEl);
      } else if ($("screen-faq")) {
        faqGreetEl = el("div", "faq-greeting");
        $("screen-faq").appendChild(faqGreetEl);
      }
    }
    if (faqGreetEl) {
      faqGreetEl.textContent = viewer.name ? "Hi, " + viewer.name : "";
      faqGreetEl.hidden = !viewer.name;
    }
    if (!faqSenderEl) {
      var startBtn = $("btn-faq-start");
      if (startBtn && startBtn.parentNode && startBtn.parentNode.insertBefore) {
        faqSenderEl = el("div", "faq-sender");
        startBtn.parentNode.insertBefore(faqSenderEl, startBtn);
      } else if ($("screen-faq")) {
        faqSenderEl = el("div", "faq-sender");
        $("screen-faq").appendChild(faqSenderEl);
      }
    }
    if (faqSenderEl) {
      faqSenderEl.textContent = viewer.ref ? S.manifest.cta.noteWithRef.replace("{ref}", refDisplay()) : "";
      faqSenderEl.hidden = !viewer.ref;
    }
    /* B42 sponsor door: a viewer sent here by their sponsor needs the
       way back into the film to be unmissable — the footer's ghost
       back-button is BURIED under the big Get Started button. For a
       door arrival only, promote that same button (no duplicate) to
       the primary style with plain words, and move it ahead of Get
       Started in the footer. Its click is re-routed in boot (door
       arrivals resume / restart under the normal rules). Every other
       arrival keeps the standard footer, label and ghost style. */
    if (faqDoorEntry) {
      var watchBtn = $("btn-faq-back");
      var startBtnF = $("btn-faq-start");
      if (watchBtn) {
        watchBtn.textContent = "Watch The Way Out presentation";
        watchBtn.className = "btn btn-primary btn-big";
        if (startBtnF && startBtnF.parentNode && startBtnF.parentNode.insertBefore) {
          startBtnF.parentNode.insertBefore(watchBtn, startBtnF);
        }
      }
    }
    var menu = $("faq-menu");
    menu.replaceChildren();
    /* B46 (30 Nov 2026): the same two actions at the TOP of the list.
       Rob, from his screenshot of the library: a viewer sent here to
       rewatch the presentation or to get started should not have to
       scroll the whole library to reach the buttons waiting at the
       bottom. The pair is rebuilt with the menu on every render, as
       the menu's first child — directly under the greeting/header,
       above the first category heading. Same labels verbatim, same
       classes, and the SAME handlers as the footer pair (faqGetStarted
       for Get Started, faqBackAction for the way back): a second
       instance, never a second logic — so the top Get Started lands
       on the same enrollment screen, whose CTA carries the B43
       ctaHref() address and fires enroll_clicked exactly as the
       bottom path does, and the top watch button follows the same
       B42 door / B44 resume rules. In door mode the watch copy takes
       the same promotion (primary, "Watch The Way Out presentation")
       and leads the pair, mirroring the footer's own arrangement;
       other arrivals keep the standard order and the ghost back
       button. The sender line ("Your link comes from ...") is NOT
       duplicated — it stays with the footer pair only. */
    var topPair = el("div", "faq-footer faq-footer-top");
    var topStart = el("button", "btn btn-primary btn-big", faq.getStartedLabel);
    topStart.addEventListener("click", faqGetStarted);
    var topWatch = el("button", "btn btn-ghost", faq.backLabel);
    topWatch.addEventListener("click", faqBackAction);
    if (faqDoorEntry) {
      topWatch.textContent = "Watch The Way Out presentation";
      topWatch.className = "btn btn-primary btn-big";
      topPair.appendChild(topWatch);
      topPair.appendChild(topStart);
    } else {
      topPair.appendChild(topStart);
      topPair.appendChild(topWatch);
    }
    menu.appendChild(topPair);
    faq.categories.forEach(function (cat) {
      if (!cat.entries || !cat.entries.length) return;  // a category with no built video stays hidden
      var block = el("div", "faq-cat");
      block.appendChild(el("div", "faq-cat-title", cat.id + ". " + cat.title));
      /* FAQ restructure (20 Dec 2026, Rob's ruling): a category may carry
         a highlight card at its head — the Economic Realities category
         (last in the library) points at the Occupation Calculator, the
         tool its films keep referencing. Manifest-driven (cat.highlight:
         title, text, buttonLabel, href); renders only when present, and
         opens in a new tab so the library stays where the viewer left it. */
      if (cat.highlight && cat.highlight.href) {
        var hlCard = el("a", "faq-entry faq-highlight");
        hlCard.href = cat.highlight.href;
        hlCard.target = "_blank";
        hlCard.rel = "noopener";
        var hlMain = el("span", "faq-entry-main");
        hlMain.appendChild(el("span", "faq-entry-title", cat.highlight.title || "Occupation Calculator"));
        if (cat.highlight.text) hlMain.appendChild(el("span", "faq-entry-note", cat.highlight.text));
        hlCard.appendChild(hlMain);
        hlCard.appendChild(el("span", "faq-highlight-btn", cat.highlight.buttonLabel || "Open"));
        block.appendChild(hlCard);
      }
      cat.entries.forEach(function (e) {
        var row = el("button", "faq-entry");
        row.appendChild(el("span", "faq-play", "\u25B6"));
        var main = el("span", "faq-entry-main");
        main.appendChild(el("span", "faq-entry-title", faqEntryTitle(e)));
        if (e.note) main.appendChild(el("span", "faq-entry-note", e.note));
        row.appendChild(main);
        row.appendChild(el("span", "faq-dur", fmtDuration((countryCA() && e.durationCA) ? e.durationCA : e.duration)));
        row.appendChild(el("span", "faq-tick", S.faqWatched[e.id] ? "\u2713 watched" : ""));
        row.addEventListener("click", function () { openFaqEntry(e.id); });
        block.appendChild(row);
      });
      menu.appendChild(block);
    });
  }
  /* Watched-tick rule (28 Nov 2026): an entry earns its tick when the
     viewer reaches the end of the video — inside the last 15 seconds
     or past 92% — not only when the literal 'ended' event fires. A
     viewer who backs out during the closing seconds has watched the
     video; before this change the tick almost never landed (Rob
     watched nearly the whole library and only one entry ticked). The
     check runs on timeupdate, on 'ended', and when the entry closes. */
  function markFaqWatched() {
    if (faqCurrentEntry && !S.faqWatched[faqCurrentEntry.id]) {
      S.faqWatched[faqCurrentEntry.id] = true;
      logEvent("faq_watched", { entry: faqCurrentEntry.id });
      persist();
    }
  }
  function faqWatchProgress() {
    if (!faqCurrentEntry) return;
    var v = faqVideoEl || $("video-faq");
    if (!v) return;
    var d = v.duration || 0, t = v.currentTime || 0;
    if (d > 0 && (t >= d - 15 || t >= d * 0.92)) markFaqWatched();
  }
  function openFaq() {
    /* ES skip (Kevin, 29 Dec 2026): the FAQ films are English-only —
       the library never opens on a Spanish link until Spanish
       versions exist. */
    if (langES()) return;
    renderFaq();
    logEvent("faq_opened", {});
    showScreen("screen-faq");
    /* B31 spoken names: the named lead-in greets the viewer at the FAQ
       landing (once per session; silent skip without a clip). */
    var leadFaqUrl = spokenUrl("lead_faq");
    if (leadFaqUrl && !spoken.faqPlayed) {
      spoken.faqPlayed = true;
      playNarration(leadFaqUrl);
    }
  }
  function openFaqEntry(id) {
    var e = faqEntryById(id);
    if (!e) return;
    faqCurrentEntry = e;
    $("faq-entry-title").textContent = faqEntryTitle(e);
    $("btn-faqentry-start").textContent = S.manifest.faq.getStartedLabel;
    $("btn-faqentry-back").textContent = S.manifest.faq.menuBackLabel;
    faqVideoEl = $("video-faq");
    /* AUDIO FOCUS: an FAQ video takes the audio — every auxiliary
       voice stops before it starts. */
    stopAuxAudio();
    if (video) { try { video.pause(); } catch (err) { /* shim */ } }
    faqVideoEl.src = (S.manifest.presentation.mediaBase || "") + ((countryCA() && e.fileCA) ? e.fileCA : e.file);
    try { faqVideoEl.load(); } catch (err) { /* shim */ }
    /* Seek guard: each FAQ entry starts unwatched — reset its watermark. */
    if (faqSeek) { faqSeek.max = 0; faqSeek.lastCT = -1; }
    logEvent("faq_entry_opened", { entry: e.id });
    showScreen("screen-faq-entry");
    var pr = faqVideoEl.play && faqVideoEl.play();
    if (pr && pr.catch) pr.catch(function () { /* autoplay policy \u2014 controls are on screen */ });
  }
  function closeFaqEntry() {
    faqWatchProgress();
    if (faqVideoEl) { try { faqVideoEl.pause(); } catch (e) { /* shim */ } }
    faqCurrentEntry = null;
    renderFaq();
    showScreen("screen-faq");
  }
  function faqGetStarted() {
    faqWatchProgress();
    if (faqVideoEl) { try { faqVideoEl.pause(); } catch (e) { /* shim */ } }
    renderEnrollment();
    showScreen("screen-enroll");
  }
  function backToPresentation() {
    /* Restart the film from section 1: interaction cards re-arm, the
       viewer's answers stay on the session. */
    S.fired = {};
    S.finished = false;
    showScreen("screen-player");
    loadSection(0);
    playVideo();
  }

  /* The library's way-back-into-the-film action — ONE handler shared
     by the footer back button and (B46) its top-of-list copy, so the
     two instances can never diverge: B42 door arrivals take the
     normal-rules door path (resume if this device holds their
     progress, restart otherwise); everyone else restarts. */
  function faqBackAction() {
    if (faqDoorEntry) { watchFromFaqDoor(); return; }
    backToPresentation();
  }

  /* B42: the sponsor-door viewer's way back into the film follows the
     normal rules — the Welcome Back resume when this device holds
     worthwhile progress for them (resumeOffer, decided at boot
     exactly as the start screen decides it), otherwise the same
     restart into Section 1 every FAQ arrival gets: guided first pass,
     seek clamp in force, cards armed. */
  function watchFromFaqDoor() {
    if (resumeOffer) { startResumed(); return; }
    backToPresentation();
  }

  /* ---------------- debug panel ---------------- */

  function renderDebug() {
    $("debug-content").textContent = JSON.stringify({
      sessionId: S.sessionId, viewer: viewer, demoPassage: resolveDemoPassage(),
      answers: S.answers, events: S.events, outbox: loadOutbox()
    }, null, 1);
  }

  function toggleDebug(force) {
    var p = $("debug-panel");
    p.hidden = force != null ? !force : !p.hidden;
    if (!p.hidden) renderDebug();
  }

  /* ---------------- boot ---------------- */

  function boot() {
    video = $("video-main");
    preloadVideo = $("video-preload");

    if (langES()) {
      /* ES ship: the start screen's own words go Spanish — tab title
         and social meta from the manifest's ES strings, the greeting
         and inviter lines, and the watch buttons. The brand lockup
         and the tagline stay English, as the Spanish film's own
         surfaces keep them. */
      var pres = S.manifest.presentation || {};
      if (pres.titleES) document.title = pres.titleES;
      if (pres.descriptionES) {
        ["description", "og:description", "twitter:description"].forEach(function (k) {
          var sel = k.indexOf(":") >= 0 ? 'meta[property="' + k + '"]' : 'meta[name="' + k + '"]';
          if (k === "twitter:description") sel = 'meta[name="' + k + '"]';
          var m = document.querySelector(sel);
          if (m) m.setAttribute("content", pres.descriptionES);
        });
      }
      var bs = $("btn-start");
      if (bs) bs.textContent = "▶ Ver la presentación";
      var bbw = $("btn-board-watch");
      if (bbw) bbw.textContent = "Ver la presentación ▶";
      /* Written layer (9 Dec 2026): the kicker/tagline and the saved-
         board screen's heading go Spanish too (packet U-2/U-45/U-46). */
      document.querySelectorAll(".wo-kicker, .tagline.end-tagline").forEach(function (k) {
        k.textContent = "Tres pasos para salir del frasco financiero";
      });
      var bh = document.querySelector("#screen-board .headline");
      if (bh) bh.textContent = "Tu tablero de sueños";
      var bn = document.querySelector(".board-view-note");
      if (bn) bn.textContent = "Este es el tablero que guardaste: la vida que imaginaste.";
      /* ES skips (Kevin, 29 Dec 2026): the start screen's runtime line
         ("About 21 minutes · Sound on") and the GO DEEPER entry point
         exist only in English — hidden on a Spanish link until
         Spanish versions exist. */
      var sn = document.querySelector(".start-note");
      if (sn) sn.style.display = "none";
      var bf = $("btn-faq");
      if (bf) bf.style.display = "none";
    }
    if (viewer.name) {
      var g = $("greeting");
      g.textContent = (langES() ? "Hola, " : "Hi, ") + viewer.name + (viewer.city ? " · " + viewer.city : "");
      g.hidden = false;
    }
    if (viewer.ref) {
      var ib = $("invited-by");
      ib.textContent = (langES() ? "Invitado por " : "Invited by ") + refDisplay();
      ib.hidden = false;
      $("sharer-credit").textContent = (langES() ? "Compartido por " : "Shared by ") + refDisplay();
    }

    /* B38: both stage elements get the full binding (bindVideo routes
       by element role at event time, so a promoted standby keeps every
       hook — triggers, watermark, spinner, speed, overlays). */
    elMain0 = video; elPre0 = preloadVideo;
    bindVideo(video);
    bindVideo(preloadVideo);
    /* B66: the pool's third element — the prev holder. Created in JS
       so index.html is untouched; the .stage video CSS covers it, and
       it starts hidden + muted exactly like the preload element. If
       creation ever fails, prevVideo stays null and the pool degrades
       to the B38 two-element machine (settleSwap's legacy path). */
    try {
      prevVideo = document.createElement("video");
      prevVideo.setAttribute("playsinline", "");
      prevVideo.setAttribute("webkit-playsinline", "");
      prevVideo.preload = "auto";
      prevVideo.muted = true;
      prevVideo.hidden = true;
      if (video.parentNode && video.parentNode.appendChild) video.parentNode.appendChild(prevVideo);
      elPrev0 = prevVideo;
      bindVideo(prevVideo);
    } catch (e) { prevVideo = null; }
    closeCoverEl = $("close-cover");
    /* B31 spoken names: fetch the clips index async and prefetch this
       viewer's clips quietly — never blocks boot or the film. */
    initSpokenNames();
    initSpokenES();
    /* B28 name chips: build the chip DOM, then keep it frame-synced —
       a rAF loop where available (frame-accurate around the film's
       cuts), the timeupdate call above as the floor. */
    buildChips();
    /* B37 acronym stacks: same treatment — built once, then kept in
       sync by the rAF loop + timeupdate + seeking hooks above. */
    buildAcro();
    buildDemo();
    if (typeof requestAnimationFrame === "function") {
      var chipLoop = function () { syncChips(); syncAcro(); syncDemo(); syncCloseCover(); syncCloseSwap(); syncSenderSwap(); if (!s07VariantActive()) { syncRecapSwap(); syncBeliefSwap(); syncAvgSkip(); syncHookTieback(); } requestAnimationFrame(chipLoop); };
    var signpostEl = $("signpost");
    if (signpostEl) signpostEl.addEventListener("click", dismissSignpost);
      requestAnimationFrame(chipLoop);
    }
    if (typeof window.addEventListener === "function") window.addEventListener("resize", layoutChipFrame);
    if (typeof window.addEventListener === "function") window.addEventListener("resize", layoutAcroFrame);
    if (typeof window.addEventListener === "function") window.addEventListener("resize", layoutDemoFrame);
    /* Seek guards (owner rule, 27 Nov 2026): the presentation element and
       the FAQ element (separate handling, native controls) each get the
       furthest-watched watermark + seek clamp. B38: BOTH stage elements
       carry a guard — the standby's grows while it primes and resets at
       promotion, so the clamp always belongs to the active element. */
    mainSeek = makeSeekGuard(video, updateForwardBtn);
    preSeek = makeSeekGuard(preloadVideo, null);
    if (prevVideo) prevSeek = makeSeekGuard(prevVideo, null);
    var faqVideo0 = $("video-faq");
    if (faqVideo0) faqSeek = makeSeekGuard(faqVideo0, null, { faq: true });
    if (typeof setInterval === "function") {
      var wd = setInterval(watchdogTick, 1000);
      if (wd && typeof wd.unref === "function") wd.unref(); // Node test rigs: never hold the process open
      var sw = setInterval(stallWatchTick, 1000);
      if (sw && typeof sw.unref === "function") sw.unref();
    }

    $("btn-start").addEventListener("click", function () {
      logEvent("started", { viewer: viewer, presentation: S.manifest.presentation.id });
      showScreen("screen-player");
      loadSection(0);
      /* Quickstart links (30 Dec 2026): this Watch tap is the start.
         beginPlayback() runs in this same gesture, so the welcome
         stitch / hook / film play WITH sound, skipping the B67 start
         state below; the fallback watchdog covers the tap itself
         being refused sound. (The first build also auto-started on
         arrival — removed the same day after Kevin's test showed
         the ungesteured start burning the spoken opening silently.)
         Non-quickstart links keep the B67 behaviour below, byte for
         byte. */
      if (quickstart) { beginPlayback(); armQuickstartFallback(); return; }
      /* B67 (Rob, 11 Dec 2026): the film no longer starts on this
         tap. The player lands on the on-video start state — the
         transport overlay's big Play over Section 1's held first
         frame — so the viewer sees where the controls live before
         anything moves; tapping it runs beginPlayback() (the hook /
         welcome-stitch / play sequence that used to run here). */
      enterStartState();
    });

    /* B67: the board's circular toggle calls the same
       transportToggle() the overlay's center button calls, so every
       stand-down and proceed rule applies identically. (Before B67
       it clicked the deck's Play/Pause button; that button is gone
       and transportToggle() is the handler it used to run.) */
    var boardPlayBtn = $("btn-playpause-board");
    if (boardPlayBtn) boardPlayBtn.addEventListener("click", function () { transportToggle(); });

    /* B67: the on-video transport — center Play/Pause, Back 15s,
       Forward 15s. The side buttons call the SAME back15() /
       forward15() the Menu panel calls, so the B35 watermark clamp
       and the forward-limit note are shared, not re-implemented.
       Button taps stop propagation so the stage's tap-to-show
       handler below never double-fires. */
    var tPlay = $("btn-t-play"), tBack = $("btn-t-back"), tFwd = $("btn-t-fwd");
    if (tPlay) tPlay.addEventListener("click", function (ev) {
      if (ev && ev.stopPropagation) ev.stopPropagation();
      transportToggle();
      showTransport();
    });
    if (tBack) tBack.addEventListener("click", function (ev) {
      if (ev && ev.stopPropagation) ev.stopPropagation();
      if (startArmed) return;
      back15();
      showTransport();
    });
    if (tFwd) tFwd.addEventListener("click", function (ev) {
      if (ev && ev.stopPropagation) ev.stopPropagation();
      if (startArmed) return;
      forward15();
      showTransport();
    });
    /* Tap-the-film: a tap anywhere else on the stage brings the
       overlay up; a tap on the overlay's own background dismisses
       it while the film is playing (while paused it stays up, so
       the Play button is never more than the center button away).
       Taps that land on a card never reach the transport —
       transportAllowed() stands the overlay down while a card owns
       the stage. */
    var tOverlay = $("transport-overlay");
    if (tOverlay) tOverlay.addEventListener("click", function (ev) {
      if (ev && ev.target !== tOverlay) return;
      if (startArmed) return;
      var playingNow = hookChainState ? !hookChainState.paused : (video && !video.paused);
      if (playingNow) hideTransport();
    });
    var stageEl = null;
    try { stageEl = document.querySelector(".stage"); } catch (e) { stageEl = null; }
    if (stageEl && stageEl.addEventListener) stageEl.addEventListener("click", function (ev) {
      var t = ev ? ev.target : null;
      if (t && tOverlay && (t === tOverlay || (typeof tOverlay.contains === "function" && tOverlay.contains(t)))) return;
      showTransport();
    });
    $("btn-restart-section").addEventListener("click", function () {
      if (!$("overlay").hidden || S.pendingInteraction) return; // B41: pending card owns the flow
      var sec = currentSection();
      sec.interactions.forEach(function (it) { if (it.timing.mode === "at") delete S.fired[it.id]; });
      video.currentTime = sectionStartOffset(sec);  // B27: restart honors the start skip
      updateForwardBtn();
      playVideo();
    });

    /* Forward 15s (27 Nov 2026): exists only inside already-watched
       territory — hidden at the furthest-watched point, each tap +15s
       clamped at the watermark, and a tap that cannot advance shows the
       owner's note instead of looking broken. Null-guarded like the
       fullscreen button for older test rigs. */
    fwdBtn = $("btn-forward");
    if (fwdBtn) {
      fwdBtn.hidden = true;
      fwdBtn.addEventListener("click", forward15);
    }

    /* B35: Back 15s — backward is always free, so the button is
       always available during playback (it stands down while a card
       is open; the card's own Back control is the way out there).
       Null-guarded like the forward button for older test rigs. */
    var backBtn = $("btn-back");
    if (backBtn) backBtn.addEventListener("click", back15);

    /* B35: Sections drop-up — same shape as the B34 Speed menu.
       Items are rebuilt at each open (reachability grows with the
       viewer's marks); picking an earlier section jumps there with
       its watched watermark restored. Null-guarded throughout. */
    sectionsCtlEl = $("sections-control");
    sectionsToggleEl = $("sections-toggle");
    sectionsMenuEl = $("sections-menu");
    if (sectionsToggleEl && sectionsToggleEl.addEventListener) {
      sectionsToggleEl.addEventListener("click", function (ev) {
        if (ev && ev.stopPropagation) ev.stopPropagation();
        if (sectionsMenuEl && sectionsMenuEl.hidden) buildSectionsMenu();
        closeSpeedMenu();
        toggleSectionsMenu();
      });
    }
    if (typeof document !== "undefined" && document.addEventListener) {
      document.addEventListener("click", function (ev) {
        if (!sectionsMenuEl || sectionsMenuEl.hidden) return;
        var t = ev ? ev.target : null;
        if (t && sectionsCtlEl && typeof sectionsCtlEl.contains === "function" && sectionsCtlEl.contains(t)) return;
        closeSectionsMenu();
      });
      document.addEventListener("keydown", function (ev) {
        if (ev && (ev.key === "Escape" || ev.keyCode === 27)) closeSectionsMenu();
      });
    }

    /* Full screen (27 Nov 2026): fullscreen the player container so the
       header, stage (film + any open card) and controls stay together.
       S07 V5 (15 Dec 2026): iPhone Safari has no element fullscreen —
       the container now expands as a pseudo-fullscreen instead of
       falling back to the video element's webkitEnterFullscreen,
       whose native player hides the overlay layer (the personalized
       figures vanished; Rob's Section 7 portrait catch). The single
       main element carries every section, so this works across
       section changes and never touches playback state. Null-guarded:
       older test rigs whose DOM predates the button must still boot. */
    var fsBtn = $("btn-fullscreen");
    if (fsBtn) {
      fsBtn.addEventListener("click", function () {
        /* S07 V5: one door for both fullscreen forms — real element
           fullscreen where the platform offers it, the pseudo
           container everywhere else; the bare video element is never
           handed to a native player (its overlay layer would be
           lost). fsEnterPlayer owns the choice. */
        if (fsIsActive()) {
          if (fsPseudo) { fsSetPseudo(false); return; }
          if (document.exitFullscreen) document.exitFullscreen();
          else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
          else if (video && video.webkitExitFullscreen) video.webkitExitFullscreen();
          return;
        }
        fsEnterPlayer();
      });
      if (typeof document.addEventListener === "function") {
        var onFsChange = function () {
          fsBtn.textContent = fsIsActive() ? "⛶ Exit full screen" : "⛶ Full screen";
          layoutChipFrame();  // B28: chips track the picture into/out of fullscreen
        };
        document.addEventListener("fullscreenchange", onFsChange);
        document.addEventListener("webkitfullscreenchange", onFsChange);
      }
    }

    $("btn-faq").addEventListener("click", openFaq);
    /* Enroll-screen bailout link (Rob, 6 Dec 2026): same FAQ library
       the btn-faq entry opens. Null-guarded — older test rigs whose
       DOM predates the link must still boot. */
    var enrollMoreInfo = $("enroll-more-info");
    if (enrollMoreInfo) enrollMoreInfo.addEventListener("click", function (ev) {
      if (ev && ev.preventDefault) ev.preventDefault();
      logEvent("enroll_more_info", {});
      openFaq();
    });
    $("btn-faq-start").addEventListener("click", faqGetStarted);
    $("btn-faq-back").addEventListener("click", faqBackAction);
    $("btn-faqentry-back").addEventListener("click", closeFaqEntry);
    $("btn-faqentry-start").addEventListener("click", faqGetStarted);
    $("video-faq").addEventListener("ended", markFaqWatched);
    $("video-faq").addEventListener("timeupdate", faqWatchProgress);

    /* B32: playback speed — the player's own control (1x / 1.25x /
       1.5x, nothing faster). B34: the rates moved into a drop-down
       behind one "Speed" toggle. Null-guarded like the fullscreen
       button: older test rigs whose DOM predates the control (or the
       drop-down) must still boot. */
    speedRate = readSpeed();
    speedCtlEl = $("speed-control");
    speedToggleEl = $("speed-toggle");
    speedMenuEl = $("speed-menu");
    speedCurrentEl = $("speed-current");
    if (speedCtlEl && typeof speedCtlEl.querySelectorAll === "function") {
      speedBtnEls = Array.prototype.slice.call(speedCtlEl.querySelectorAll(".speed-btn"));
      speedBtnEls.forEach(function (b) {
        b.addEventListener("click", function () {
          setSpeed(parseFloat(b.dataset ? b.dataset.rate : b.getAttribute("data-rate")));
          closeSpeedMenu();
        });
      });
    }
    if (speedToggleEl && speedToggleEl.addEventListener) {
      speedToggleEl.addEventListener("click", function (ev) {
        /* Keep the document-level closer below from re-closing the
           menu on the very tap that opened it. */
        if (ev && ev.stopPropagation) ev.stopPropagation();
        closeSectionsMenu();
        toggleSpeedMenu();
      });
    }
    if (typeof document !== "undefined" && document.addEventListener) {
      /* Tap anywhere outside the speed control closes the menu. */
      document.addEventListener("click", function (ev) {
        if (!speedMenuEl || speedMenuEl.hidden) return;
        var t = ev ? ev.target : null;
        if (t && speedCtlEl && typeof speedCtlEl.contains === "function" && speedCtlEl.contains(t)) return;
        closeSpeedMenu();
      });
      document.addEventListener("keydown", function (ev) {
        if (ev && (ev.key === "Escape" || ev.keyCode === 27)) closeSpeedMenu();
      });
    }
    applySpeed();

    /* B47 (30 Nov 2026): the transport Menu. The deck is now ONE slim
       row — the big primary Play/Pause plus this Menu button — and the
       panel re-houses the SAME control elements with the SAME handlers
       wired above (restart, back, forward, fullscreen, sections,
       speed). This block only opens and closes the panel: it closes
       when an action is chosen, on an outside tap, and on Escape.
       Nothing about the controls' own rules changes — the B41
       stand-downs (overlay open / pending card), the B35 forward
       watermark clamp and reached-only sections, and the B34 speed
       set all live in their original handlers. Null-guarded like the
       other controls: test rigs whose DOM predates the menu must
       still boot. */
    var menuCtlEl = $("menu-control");
    var menuToggleEl = $("menu-toggle");
    var transportMenuEl = $("transport-menu");
    function closeTransportMenu() {
      if (!transportMenuEl) return;
      transportMenuEl.hidden = true;
      if (menuCtlEl && menuCtlEl.classList) menuCtlEl.classList.remove("open");
      if (menuToggleEl && menuToggleEl.setAttribute) menuToggleEl.setAttribute("aria-expanded", "false");
      closeSectionsMenu();
      closeSpeedMenu();
    }
    if (menuToggleEl && menuToggleEl.addEventListener) {
      menuToggleEl.addEventListener("click", function (ev) {
        /* Keep the document-level closer below from re-closing the
           panel on the very tap that opened it. */
        if (ev && ev.stopPropagation) ev.stopPropagation();
        if (!transportMenuEl) return;
        if (transportMenuEl.hidden) {
          transportMenuEl.hidden = false;
          if (menuCtlEl && menuCtlEl.classList) menuCtlEl.classList.add("open");
          if (menuToggleEl.setAttribute) menuToggleEl.setAttribute("aria-expanded", "true");
        } else closeTransportMenu();
      });
    }
    /* Choosing an action fires it (its own handler, registered above)
       and closes the panel — these listeners only close. Section and
       speed PICKS close too, by delegation from their sub-menu
       containers (their toggles merely expand inline and must not
       close anything). */
    ["btn-restart-section", "btn-back", "btn-forward", "btn-fullscreen"].forEach(function (id) {
      var b = $(id);
      if (b && b.addEventListener) b.addEventListener("click", closeTransportMenu);
    });
    if (sectionsMenuEl && sectionsMenuEl.addEventListener) sectionsMenuEl.addEventListener("click", closeTransportMenu);
    if (speedMenuEl && speedMenuEl.addEventListener) speedMenuEl.addEventListener("click", closeTransportMenu);
    if (typeof document !== "undefined" && document.addEventListener) {
      document.addEventListener("click", function (ev) {
        if (!transportMenuEl || transportMenuEl.hidden) return;
        var t = ev ? ev.target : null;
        if (t && menuCtlEl && typeof menuCtlEl.contains === "function" && menuCtlEl.contains(t)) return;
        closeTransportMenu();
      });
      document.addEventListener("keydown", function (ev) {
        if (ev && (ev.key === "Escape" || ev.keyCode === 27)) closeTransportMenu();
      });
    }

    /* B32: resume — wire the Continue button, then decide whether
       this visit earns the offer: saved progress that matches this
       viewer, is worthwhile, and is NOT a completed viewing (the B31
       seek-unlock governs completed viewers, byte-identical). */
    var resumeBtn = $("btn-resume");
    if (resumeBtn) resumeBtn.addEventListener("click", startResumed);
    function showResumeOffer(p) {
      resumeOffer = p;
      var resumeNote = $("resume-note");
      if (resumeNote) {
        /* The greeting prefers the LINK's name; a bare return visit
           falls back to the name the progress was saved under. */
        var greetName = viewer.name || p.name || "";
        var firstName = greetName ? greetName.split(/\s+/)[0] : "";
        /* ES ship: the resume offer speaks Spanish on a Spanish link. */
        if (langES()) {
          resumeNote.textContent = "Bienvenido de nuevo" + (firstName ? ", " + firstName : "") +
            " — te quedaste en la sección " + (p.sectionIndex + 1) + " de " + S.manifest.sections.length +
            ". Tus respuestas están guardadas.";
          if (resumeBtn) resumeBtn.textContent = "▶ Continúa donde lo dejaste";
        } else {
          resumeNote.textContent = "Welcome back" + (firstName ? ", " + firstName : "") +
            " — you left off in Section " + (p.sectionIndex + 1) + " of " + S.manifest.sections.length +
            ". Your answers are saved.";
        }
        resumeNote.hidden = false;
      }
      if (resumeBtn) resumeBtn.hidden = false;
    }
    function hideResumeOffer() {
      resumeOffer = null;
      var rn = $("resume-note");
      if (rn) rn.hidden = true;
      if (resumeBtn) resumeBtn.hidden = true;
    }
    var savedProgress = loadProgress();
    if (savedProgress && !seekUnlocked && progressMatchesViewer(savedProgress) && progressWorthwhile(savedProgress)) {
      showResumeOffer(savedProgress);
    }
    /* B44: ask our CRM for this link's server-side record and let
       the further-along of the two win — this is the path that
       rescues viewers whose device kept nothing (Amy's case). A
       finished server record supersedes resume entirely: the local
       save is cleared and the completion unlock governs, exactly as
       an on-device finish behaves. The FAQ door never comes here. */
    if (ltToken && !faqDoorEntry) {
      fetchServerProgress(function (srv) {
        if (!srv) return;
        if (srv.finished) {
          hideResumeOffer();
          try { window.localStorage.removeItem(PROGRESS_KEY); } catch (e) { /* in-session state still correct */ }
          if (!seekUnlocked) markCompleted();
          return;
        }
        if (seekUnlocked) return;
        if (!progressMatchesViewer(srv) || !progressWorthwhile(srv)) return;
        if (!resumeOffer || progressScore(srv) > progressScore(resumeOffer)) {
          try { window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(srv)); } catch (e) { /* server remains the source */ }
          showResumeOffer(srv);
        }
      });
    }

    $("btn-download-log").addEventListener("click", function () {
      var blob = new window.Blob([$("debug-content").textContent], { type: "application/json" });
      var a = document.createElement("a");
      a.href = window.URL.createObjectURL(blob);
      a.download = "thewayout-player-log.json";
      a.click();
      setTimeout(function () { window.URL.revokeObjectURL(a.href); }, 2000);
    });
    $("btn-clear-log").addEventListener("click", function () {
      try { window.localStorage.removeItem(LOG_KEY); window.localStorage.removeItem(STATE_KEY); window.localStorage.removeItem(PROGRESS_KEY); } catch (e) {}
      S.events = []; S.answers = {}; S.answerMeta = {};
      renderDebug();
    });
    $("btn-close-debug").addEventListener("click", function () { toggleDebug(false); });

    var lPresses = 0, lTimer = null;
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "l" || ev.key === "L") {
        lPresses++;
        clearTimeout(lTimer);
        lTimer = setTimeout(function () { lPresses = 0; }, 900);
        if (lPresses >= 3) { lPresses = 0; toggleDebug(); }
      }
    });
    if (params.get("debug") === "1") toggleDebug(true);

    // Event layer: flush triggers (no-ops until an endpoint is configured)
    // and the session opener — spec §3 requires a ref, so generic loads
    // (no inviter) do not open a tracked session.
    if (typeof window.addEventListener === "function") {
      window.addEventListener("online", flushOutbox);
      window.addEventListener("pagehide", flushOutboxBeacon);
      /* B32: leaving the page snapshots resume progress. */
      window.addEventListener("pagehide", saveProgress);
      /* B44: leaving the page also pins the server record — this is
         the exact moment Amy's visits used to evaporate. */
      window.addEventListener("pagehide", function () { reportProgress(true); });
    }
    if (typeof document.addEventListener === "function") {
      document.addEventListener("visibilitychange", function () {
        try { if (document.hidden) { saveProgress(); reportProgress(true); } } catch (e) { /* shim */ }
      });
    }
    if (viewer.ref) emitEvent("session_started", { ua_class: uaClass() });

    showScreen("screen-start");

    /* B31 (workstream 5): a board link (?board=<picks>) rebuilds the
       saved board into state and lands on the board view — the same
       board the recap / enrollment / close surfaces read. The watch
       button returns to the normal start screen. */
    var boardViewBtn = $("btn-board-watch");
    if (boardViewBtn) boardViewBtn.addEventListener("click", function () { showScreen("screen-start"); });
    var boardParam = params.get("board");
    if (boardParam) {
      var decodedBoard = decodeBoard(boardParam);
      if (decodedBoard) {
        S.answers.dream_board = { board: decodedBoard };
        /* Item 14: this board arrived with the link — its recap
           photos can preload from this moment (buildChips ran
           before the param was decoded). */
        preloadPickImages();
        persist();
        showBoardView(decodedBoard);
      }
    }

    // B42 sponsor-sent questions door (30 Nov 2026): a tracked CRM
    // link carrying view=faq (lt present — faqDoorEntry) lands on the
    // FAQ library instead of the start screen. The session's FAQ seek
    // guard is unlocked (faqDoorSession — the film's guards are
    // separate objects and keep the normal rules), the film is NOT
    // started, and the CRM hears faq_opened with the link token so
    // the sponsor's follow-up can show the questions page was opened.
    if (faqDoorEntry && !langES()) {
      faqDoorSession = true;
      openFaq();
      ltEvent("faq_opened", { via: "faq_link" });
    }
    // Direct FAQ door for testing (28 Nov 2026, Rob's request): ?faq=1
    // lands straight on the FAQ library instead of the start screen.
    // Normal prospect links never carry the parameter, so the standard
    // flow (film -> fork -> blue -> GO DEEPER) is unchanged.
    else if (params.get("faq") === "1" && !langES()) openFaq();
    // STAGING-ONLY section door (15 Dec 2026): ?section=N lands
    // directly on section N with the exact landing the start button
    // gives Section 1 — player screen, the section loaded and held,
    // the on-video start state armed — except sections before N are
    // never loaded or played. The armed-start tap then runs the
    // normal transport toggle for that section (the B82 fall-through:
    // no hook, no welcome stitch — those belong to Section 1), so the
    // section's own interactions and the closing fork fire exactly as
    // they do for a viewer who arrives the long way.
    else if (sectionDoorIndex() >= 0) {
      showScreen("screen-player");
      loadSection(sectionDoorIndex());
      enterStartState();
    }
    /* Quickstart links (30 Dec 2026, corrected after Kevin's test):
       NO door here, on purpose. The first build started the opening
       on arrival; browsers refuse sound without a tap, the spoken
       chain burned silently, and the viewer landed on the question
       card having heard nothing. A quickstart link therefore falls
       through to the start screen exactly like every other link,
       and the start screen's Watch tap is the start (see the
       btn-start handler). */
  }

  /* Test/automation hook — drives the exact same handlers the buttons call. */
  window.TWPlayer = {
    get manifest() { return S.manifest; },
    get session() { return S; },
    get viewer() { return viewer; },
    start: function () { $("btn-start").click(); },
    currentCard: function () { return S.currentCard; },
    video: function () { return video; },
    finish: finish,
    /* Event layer + personalization (spec §3; word map §10.1). */
    demoPassage: function () { return resolveDemoPassage(); },
    capture: function (fields) { submitCapture(fields); },
    outbox: function () { return loadOutbox(); },
    /* FAQ library (v3). */
    faq: {
      open: openFaq,
      entry: openFaqEntry,
      menu: closeFaqEntry,
      getStarted: faqGetStarted,
      back: backToPresentation,
      watched: function () { return S.faqWatched; }
    },
    /* B31 hooks (spoken names / completion unlock / close pass / board
       link / CRM tracking) — read-only views for tests and debugging. */
    spokenState: function () {
      return {
        nameKey: spokenNameKey(), inviterKey: spokenInviterKey(),
        indexLoaded: spoken.indexLoaded,
        prefetched: spoken.prefetched.slice(), played: spoken.played.slice(),
        urlFor: spokenUrl
      };
    },
    completed: function () { return seekUnlocked; },
    closeState: function () {
      return {
        coverActive: closeCoverActive, coverDismissed: closeCoverDismissed,
        swapActive: closeSwap.active, swapClipPlayed: closeSwap.clipPlayed,
        muted: !!(video && video.muted)
      };
    },
    /* I-00 hook (7 Dec 2026): read-only views for tests + debugging. */
    /* I-01 belief swap (15 Dec 2026): read-only view for tests. */
    beliefState: function () {
      return {
        configured: !!beliefSwapCfg(),
        active: beliefSwap.active, done: beliefSwap.done,
        clipPlayed: beliefSwap.clipPlayed, lineKey: beliefSwap.lineKey,
        audioSrc: beliefAudio ? beliefAudio.src : null
      };
    },
    hookState: function () {
      var stage = $("hook-stage");
      var cap = $("tieback-caption");
      return {
        configured: !!hookIt(),
        fired: !!S.fired["I-00"],
        stageUp: !!(stage && !stage.hidden),
        stageLine: hookCueState ? hookCueState.line : null,
        tieActive: hookTie.active, tieDone: hookTie.done,
        tieCaptionUp: !!(cap && !cap.hidden),
        tieCaptionText: (cap && !cap.hidden) ? cap.textContent : ""
      };
    },
    boardLink: function (board) { return buildBoardLink(board); },
    encodeBoard: function (board) { return encodeBoard(board || {}); },
    decodeBoard: function (s) { return decodeBoard(s); },
    ltToken: function () { return ltToken; },
    /* B32 hooks (resume / speed / fullscreen x interactions). */
    resume: {
      available: function () { return !!resumeOffer; },
      offer: function () { return resumeOffer; },
      start: startResumed,
      save: saveProgress,
      load: loadProgress,
      /* B44: server-side resume hooks. */
      report: reportProgress,
      reportFinished: reportFinished,
      fetchServer: fetchServerProgress,
      buildRecord: buildProgressRecord
    },
    speed: {
      get: function () { return speedRate; },
      set: setSpeed,
      options: function () { return SPEED_OPTIONS.slice(); }
    },
    fsState: function () { return { cardExit: fsCardExit, active: fsIsActive() }; },
    /* B38 hook: standby priming/promotion state, for tests + debugging.
       B66: extended with the pool's prev slot. */
    bufferState: function () {
      return {
        standbyIdx: standby.idx,
        standbyId: (standby.idx >= 0 && S.manifest && S.manifest.sections[standby.idx]) ? S.manifest.sections[standby.idx].id : null,
        standbyReady: standby.ready, swapPending: swapPending,
        prevIdx: prevHeld.idx,
        prevId: (prevHeld.idx >= 0 && S.manifest && S.manifest.sections[prevHeld.idx]) ? S.manifest.sections[prevHeld.idx].id : null,
        prevReady: prevHeld.ready,
        poolSize: prevVideo ? 3 : 2,
        labelPending: labelPending,
        /* B95: start-gate + settle-freeze state, for tests. */
        gate: gateHold ? { idx: gateHold.idx, mode: gateHold.mode, anchor: Math.round(gateHold.anchor * 10) / 10,
                           ready: gateHold.bufferReady, suspended: gateHold.suspended,
                           waitedMs: Date.now() - gateHold.since } : null,
        settleFreeze: settleFreeze,
        activeIsPreloadEl: !!(elPre0 && video === elPre0)
      };
    }
  };

  loadManifest();
})();
