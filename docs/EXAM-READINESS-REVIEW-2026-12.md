# Exam-readiness review — December 2026

Question asked: could someone who studies only this site pass the real Transport Canada
(and ISED) exams? Reviewed 2026-12-06 against the live site (ppl.suprun.ca), the local build,
the lesson files, the current CARs (Justice Canada XML, current to 2026-06-17), the TC AIM
(edition 2026-2, October 1, 2026), TP 12880 (6th ed., May 2025) and TP 11919 (7th ed., Dec 2022).

Four independent fact-checks read every PPL-A lesson (air law, navigation, meteorology,
general knowledge) and the radio track, question by question, against those sources.

## Verdict per track

| Track | Verdict | Why |
|---|---|---|
| **PSTAR** | **Not yet → close after this round** | Before: the 18 Air Law lessons taught several FAA rules as Canadian (VFR cloud clearances, Class B "IFR only", right-of-way "aircraft on the left", flight-plan trigger, wake-turbulence timing) and the practice exam used 90 lesson questions, a few with wrong keys, under an invented 40-minute limit. After: practice draws from all 185 official TP 11919 questions (the real PSTAR's own pool) with TC's answer key, and the lesson errors are corrected. Remaining gap: corrected lessons have no narration until re-recorded. |
| **ROC-A** | **Not yet** | 9 lessons and 45 questions cover the basics (phonetics, phraseology, emergencies, light signals), but several facts were wrong (FAA "alternating red/green" light signal, "station licence required on board" — aircraft radios are licence-exempt domestically, 121.5 "monitored by all ATC", MF "usually 122.8", 1200 "in Class G", Class E called uncontrolled) and RIC-21 topics are missing: privacy of communications, message priority order, station identification, signal checks, distress relay and silence (SEELONCE), cancellation format. The site also stated an exam format ISED does not publish. With the corrections it is a reasonable primer; read RIC-21 alongside it. |
| **PPL-A (PPAER)** | **Not ready** | Coverage: the whole Human Factors block was missing, and theory of flight (stability, propellers, wing design), radio aids (NDB/DME, ADS-B, ELT, radar, TCAS), met products (FB, AIRMET/SIGMET, charts, stability, air masses), aerodromes (CARs Part III), registration (Part II), TSB reporting, winter/mountain ops are thin or absent. Practice: 70–90 questions per subject (the real exam needs a bank of several hundred per subject to practise on). Accuracy: dozens of P0 errors across all four subjects. Mock exam: wrong time (3.5 h vs 3 h), no per-subject pass rule, and a bug that shared answers between questions. Someone who studies only this site would probably still fail; it is a useful audio companion to a ground school, not a replacement yet. |

## Exam facts (verified on tc.canada.ca, fixed in CLAUDE.md, README and the site)

- **PPAER:** 100 questions, **3 hours**, **60% overall and 60% in each of the four subjects**
  (Air Law; Navigation; Meteorology; Aeronautics – General Knowledge). 60%+ overall with a
  subject under 60% = partial pass; rewrite only that subject (PALAW 20 q / 1 h, PANAV 20 q / 2 h,
  PAMET 30 q / 1.5 h, PAGEN 30 q / 1.5 h, 60% each). Source: TP 12880 6th ed. TC does **not**
  publish how the 100 questions split across subjects; the site's 30/25/25/20 is now labelled a
  study split, not "TC exam weight".
- **TP numbers:** TP 12880 is the PPL-A *Study and Reference Guide* (not a flight training
  manual); TP 1102 is the Flight Training Manual; TP 13014 is the RPP/PPL sample exam (the site
  linked it as the PSTAR guide); TP 13723 is the PPL flight test guide; TP 11919 is the PSTAR guide.
- **PSTAR:** 50 questions selected from TP 11919, pass mark 90%, corrected to 100% afterwards.
  **No time limit is published**; the site claimed 40 minutes.
- **ROC-A:** issued by ISED; exam by an accredited examiner; scope in RIC-21. ISED publishes no
  pass mark or question count (prep sites say 70%); the site must not state one as official.

## Accuracy findings (summary)

Full per-lesson findings with sources were collected during the review; the main patterns:

**Air Law (AL-001…018)** — FAA material mixed in throughout:
- VFR minima: controlled airspace taught as 500/1,000/2,000 ft and 5 SM at night; real CAR
  602.114 is 3 SM, 500 ft vertical, **1 mile** horizontal, no night change. Class G ≥1,000 AGL
  is 500 ft / 2,000 ft (602.115). SVFR is "control zone", not "Class C or D" (602.117).
- Class B "VFR not permitted" (wrong: controlled VFR with clearance, CAR 601.07); Class C
  "separates IFR from VFR" (wrong: IFR–IFR only, AIM RAC 2.8.3).
- Right-of-way: "aircraft on the left has right of way" and the landing-priority rule reversed
  (CAR 602.19). Airships listed as unpowered.
- Flight plans: required "over remote terrain" (wrong: beyond 25 NM, CAR 602.73), SAR "+30 min"
  (wrong: 1 h / 24 h defaults, 602.77), 1-800-WXBRIEF (US number; Canada 1-866-WXBRIEF).
- Readbacks: "required by 602.136" (602.136 is listening watch; VFR read back only when asked,
  602.31). Light-gun signals partly wrong.
- Altimetry: Standard Pressure Region missing; an invented "update every 100 NM" rule.
- Recency: "PPL privileges never lapse" (wrong: 5-year rule and 24-month recurrent training,
  CAR 401.05). Visual al012 invented recency and medical rules.
- Documents: FAA "ARROW" list taught as CAR 605.03; insurance (606.02) and licence + medical
  (401.03) missing; radio licence not required domestically.
- Emergencies cite CAR 602.135 (repealed; now 602.01.3) and an FAA "written report" rule.
- Transponder: Canadian VFR codes 1200/1400 missing; airspace rules wrong. Wake turbulence:
  FAA timings, "flaps out = strongest" (AIM: clean configuration). Low flying: 602.13 misused,
  noise abatement called voluntary (602.105 makes it mandatory), aerobatics 1,000 ft (2,000).
- NOTAMs: Class I/II, FDC/(D)/(L), SNOWTAM — none are Canadian formats.
- Many wrong CAR section numbers (601.0x airspace sections off by one, 602.72 vs 602.71…).

**Navigation (NAV-001…014)** — deviation sign rule reversed (NAV-003, two answer keys wrong);
wind-correction worked example crabs the wrong way; flight-plan rule, minimum heights and
"1800wxbrief.com" in NAV-008; transponder "7000 VFR" (European) in NAV-014; 121.5 "monitored
everywhere"; VOR band and station-passage flag; chart scale arithmetic (4 cm = 20 km, not NM).

**General Knowledge (GK-001…014)** — carb heat "leans" (it enriches); torque needs right rudder;
static blockage "freezes the ASI" (ASI misreads; altimeter/VSI freeze); slip/skid reversed;
forward CG "less back pressure" (more); tailwind "doubles" ground roll (+~21% for 10%);
"halving headwind doubles roll"; ARROW documents again.

**Meteorology (MET-001…014)** — Canadian report formats were mixed with US ones: METAR wind
"magnetic" (true), VRB rules, P6SM and M1/4SM in METARs (TAF/GFA only), FG below 1 SM (5/8 SM),
an invented RVR remark, "BINOVC"; TAF times keyed as local, TEMPO keyed for >1 h changes,
US "9999"; GFA called "Graphical Forecast for Aviation" (Canada: Graphic Area Forecast) with a
24 h period (charts at 0/+6/+12 h plus a 12 h IFR outlook); AIRMET/SIGMET criteria and validity
wrong; LLWS 2,000 ft (1,500 ft); tailplane-stall recovery "forward pressure" (aft); ISA at
6,000 ft keyed −3 °C (+3 °C); a cloud-base question with two correct answers; "VFR ceiling
1,500 ft" (no such rule); 1-800-WXBRIEF. Most "AIM MET x.x" citations point to the wrong section.

**Radio (ROC-001…009)** — see the ROC-A verdict; also altitudes spoken "fower fife hundred"
(RIC-21: "four thousand five hundred"), ICAO "always read back" list (Canada: VFR when asked,
plus HOLD / HOLD SHORT), Cospas-Sarsat still described as detecting 121.5 ELTs, NORDO
"continue as filed" (IFR rule; VFR follows CAR 602.138).

**Visuals** — several visual pages repeat the lesson errors (and some add their own: invented
RMZ/TMZ zones, invented recency rules); fixed together with their lessons.

**Audio** — AL-013's narration is a 17-second fragment of a full lesson (truncated when made).
Narrations run 3–13 minutes, not the "20 min" shown on every lesson.

## Practice and exam mode

| Item | Before | After this round |
|---|---|---|
| PSTAR bank | 90 Air Law lesson questions | 185 official TP 11919 questions (TC answer key, TC references) |
| PSTAR exam | 50 q, invented 40-min limit, per-lesson breakdown only | 50 q from the official pool, untimed with elapsed clock, per-section breakdown, every miss listed with answer and reference ("correct to 100%") |
| PPL bank | 70 (NAV/MET/GK) and 90 (AL) questions | +5 (Human Factors); keys corrected |
| PPL mock exam | 100 q / 3 h 30; pass = 60% overall only; answers shared between questions with the same id (`q1` in every lesson) | 100 q / 3 h; pass = 60% overall **and** each subject; partial pass explained; ids unique |
| Pass check | rounded percentage (59.5% → "60%" pass) | raw counts |

Question quality where correct: exam-style stems, plausible distractors and cited explanations
are generally good. The problem is volume and the errors above.

## Learner experience

- **Start:** Home shows "Continue lesson AL-001" — clear. But a new learner saw "517 cards due"
  in spaced repetition before studying anything.
- **Mobile 360 px:** the eight track pills wrapped to three rows and covered the page title.
- **Audio:** plays on the live site (checked AL-001, 4:33). Lessons without audio show
  "Audio: In production"; there was no way to explain *why* one is missing.
- **Track naming:** "RROE" is not a real certificate name; the ISED certificate is the ROC-A.
- **Body:** lessons show "Narration Script / Lesson number: 013" boilerplate (cosmetic).
- **Durations:** every lesson says 20 min regardless of real length.

## Improvements list

Effort: S < 1 h, M 1–3 h, L > 3 h. "Now" = done in this round.

### P0 — wrong facts or broken things

| # | Item | Effort | Now |
|---|---|---|---|
| 1 | Correct all P0/P1 facts, keys and citations in AL-001…018 lessons + visuals | L | yes |
| 2 | Correct NAV-001…014 and GK-001…014 lessons + visuals | L | yes |
| 3 | Correct MET-001…014 and ROC-001…009 lessons + visuals | L | yes |
| 4 | Withhold narration that now contradicts the corrected text, with a plain note to the learner, until re-recorded | S | yes |
| 5 | Hide AL-013's truncated narration | S | yes |
| 6 | Mock exam: 3 h, 60% per subject + overall, partial pass, unique question ids (answers were shared between questions) | S | yes |
| 7 | PSTAR: remove invented 40-min limit, fix TP 13014 → TP 11919 link | S | yes |
| 8 | Exam facts in CLAUDE.md / README / home copy | S | yes |
| 9 | Re-record the withheld narrations (TTS + R2 upload) | M | no — out of scope tonight, needs Vadim's go |

### P1 — coverage gaps that cost exam points

| # | Item | Effort | Now |
|---|---|---|---|
| 10 | PSTAR practice on the official TP 11919 bank (185 q) | M | yes |
| 11 | Human Factors lesson (physiology, CAR 602.02/602.03/605.32) | M | yes (GK-015, text only) |
| 12 | Human Factors II: decision making, situational awareness, stress, threat and error management (TP 12863) | M | no |
| 13 | Theory of flight: stability, propellers, wing design | L | no |
| 14 | Radio aids: NDB/ADF, DME, ADS-B, ELT, radar, TCAS; time zones/UTC | L | no |
| 15 | Met products: FB winds aloft, AIRMET/SIGMET, charts; stability, air masses, local winds | L | no |
| 16 | Air law: aerodromes (Part III), registration/marking (Part II), TSB reporting, cruising altitudes 602.34, MF/ATF in depth, LAHSO, fitness/equipment rules | L | partly (short additions inside existing lessons) |
| 17 | Grow the PPL bank to several hundred questions per subject (needs a source decision: write our own vs. license) | L | no — decision for Vadim |
| 18 | ROC-A: RIC-21 gaps (privacy, priority, identification, signal checks, distress relay/silence) | M | partly (short additions inside existing lessons) |

### P2 — UX

| # | Item | Effort | Now |
|---|---|---|---|
| 19 | Spaced repetition: count new cards only for lessons the learner completed | S | yes |
| 20 | Mobile: track pills in one scrolling row | S | yes |
| 21 | Show measured audio length per lesson instead of a flat "20 min" | S | yes |
| 22 | "RROE" → "ROC-A" in the UI | S | yes |
| 23 | Drop the "Narration Script / Lesson number" boilerplate from lesson pages | S | no (shared file format with the iPhone app; needs a coordinated change) |
| 24 | PPL-A practice quiz lists CPL, helicopter and night lessons too | S | no |
| 25 | Main JS bundle is 1.9 MB (all lessons eagerly bundled) | M | no |

## Outcome of this round (2026-12-06)

- All 69 PPL-A and radio lessons were corrected question by question, with their visuals
  (schema check 102/102; iPhone importer finds no content errors, its bundled JSON just needs
  a re-import).
- **Narration withheld for 60 lessons** whose recording now contradicts the corrected text
  (AL-001…018, 10 NAV, 13 MET, 10 GK, ROC-001…009; list in `web-app/src/lib/lesson-loader.ts`).
  The lesson page says the narration is being re-recorded; playlists skip them. Still playing:
  NAV-002/004/006/009, MET-013, GK-001/005/009/013, plus the other tracks. Re-recording them
  (Kokoro TTS + R2, `scripts/generate-lesson-audio.sh`) brings the site back to audio-first;
  remove each id from `AUDIO_OUTDATED` as its file is replaced.
- Items left for a human check, from the fact-checkers: MEF and 30′ grid on current VNCs;
  a few kept rules of thumb (120 ft DA per °C, TAS +2%/1,000 ft, 6 lb/USG); tailplane-stall
  recovery wording (no Canadian source found); Super Heavy "(S)" letter; Oshawa used as a
  tower + ground example; Standard 625 Appendix B wording; current ISED radio-licence policy
  for international flights; CPL/ATPL hours removed from AL-012 pending a check.

## Follow-up, 2026-12-07 (Vadim approved both recommendations)

- **Question bank shipped:** 1,259 original questions in `question-bank/` — Air Law 300,
  Navigation 309, Meteorology 337, General Knowledge 313 — each cited and explained, each
  subject independently fact-checked before shipping (0 rejected; 61 fixed in total). The
  mock exam draws Air Law 20 / Navigation 20 / Meteorology 30 / General Knowledge 30 from the
  bank plus lesson questions. Items that could not be confirmed are listed in
  `docs/question-bank-human-check.md` and are not in the bank.
- **Narration re-recorded** for the 60 withheld lessons (same voice and settings), shipped
  subject by subject; see `docs/audio-standards.md` for the procedure.
- PPL-A track now lists only the four PPAER subjects (P2 item 24 done). Lesson pages hide the
  production header (item 23 done, web only).
