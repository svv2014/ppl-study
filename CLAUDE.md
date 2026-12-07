# CLAUDE.md — PPL Study

## What This Is

A structured study project for the Canadian Private Pilot Licence (PPL) written exam
administered by Transport Canada. Goal: pass with 70%+ (minimum); target 80%+.

## Exam Facts

Verified 2026-12-06 against tc.canada.ca (see `docs/EXAM-READINESS-REVIEW-2026-12.md`).

- **Exam:** Transport Canada Private Pilot – Aeroplane written exam (PPAER)
- **Format:** 100 multiple-choice questions, **3 hours**
- **Pass rule:** **60% overall AND 60% in each of the four subjects** (Air Law, Navigation,
  Meteorology, Aeronautics – General Knowledge). 60%+ overall with a failed subject = partial
  pass: rewrite only the failed subjects as supplementary exams (PALAW 20 q / PANAV 20 q /
  PAMET 30 q / PAGEN 30 q, 60% each). TC does not publish the per-subject split of the 100.
- **Prerequisite for solo:** PSTAR — 50 questions drawn from TP 11919 (7th ed., Dec 2022),
  pass mark 90%, no published time limit. The web PSTAR practice exam uses that official bank.
- **ROC-A (radio):** issued by ISED Canada, exam by an accredited examiner; study guide RIC-21.
  ISED publishes no pass mark or question count — never state one as official.
- **Official resources:**
  - TP 12880E — Study and Reference Guide for the PPL-A written exam (6th ed., May 2025): syllabus + exam rules
  - TP 1102E — Flight Training Manual
  - TP 14371E — TC AIM (Aeronautical Information Manual)
  - TP 13014E — Sample exam for RPP/PPL (free PDF)
  - TP 12863E — Human Factors for Aviation – Basic Handbook
  - TP 11919E — PSTAR question guide

## Syllabus Topics (Transport Canada)

Per TP 12880 6th ed.:

1. **Air Law and Procedure** — CARs Parts I, II (registration), III (aerodromes), IV (licensing, medical), VI; TSB reporting; ATS procedures (clearances, MF/ATF, VFR holding, LAHSO, runway incursions)
2. **Navigation and Radio Aids** — charts (VNC/VTA), time/UTC, pilot navigation, diversions, lost procedures, flight computer, EFB/PEDs, GNSS, transponder, ADS-B, ELT, radar, TCAS
3. **Meteorology** — atmosphere, altimetry, stability, clouds, fog, wind, air masses, fronts, icing, thunderstorms, met services and products (METAR, TAF, GFA, PIREP, FB, AIRMET, SIGMET)
4. **Aeronautics – General Knowledge** — airframes/engines/systems, theory of flight, flight instruments, flight operations (PIC duties, winter/mountain ops, performance, W&B, wake turbulence, SAR, surface contamination) and **human factors**

## Lesson Design Rules

- Each lesson = exactly 20 minutes of study material
- Lessons are audio-first: narrated explanation + key points
- Each lesson ends with 3–5 practice questions
- Lessons are self-contained — no prior lesson required to understand
- File naming: `lessons/{topic}/{NNN}-{slug}.md` (e.g. `lessons/air-law/001-airspace-classes.md`)

## Project Structure

```
ppl-study/
├── lessons/          Study content — one file per 20-min lesson
│   ├── air-law/
│   ├── navigation/
│   ├── meteorology/
│   └── general-knowledge/
├── audio/            Generated narration files per lesson
├── web/              Future web app for others to study
├── scripts/          Utility scripts
├── docs/             Reference docs, exam tips, resources
└── orchestrator/     ASDLC-compatible dev cycle (GitHub issue automation)
```

## Audio Generation

Lesson narration is generated with Kokoro TTS (voice `am_echo`, speed 1.1) and hosted on Cloudflare R2.
See **`docs/audio-standards.md`** for the canonical parameters, R2 path convention, generation command, and idempotency rule.
See `docs/audio-hosting.md` for infrastructure and upload details.

## Critical Rules

- All lesson content must be factually accurate against Transport Canada sources
- Never make up regulations — cite the CARs section if claiming a rule
- Lessons are for the Canadian exam, not FAA — regulations differ significantly
- Always cite source (TP number or CAR section) for any specific number or rule

## Design System — binding for every page and component

**`docs/design/DESIGN-SYSTEM.md` is the canonical spec.** Any PR that touches UI (new pages, components, styling, theme, layout) MUST adhere to it. If a PR needs a pattern not covered in the doc, the PR must amend the doc in the same commit.

Visual direction: **Variant A · Cockpit Briefing**, dual-scheme (dark default + light), mobile-first 360 px minimum.

Tokens live in `web-app/src/tokens.ts`; theme in `web-app/src/theme.ts`. No hardcoded hex in components. No Georgia/Roboto/serif fonts. No MUI blue. No radii > 8 px outside full pills. No box-shadows in dark mode.

## GitHub Workflow

- Label issues `dev` for automatic implementation by ASDLC cycle
- Label issues `po-review` for planning/scoping
- Issue format: what to create, which topic, lesson number

## Audio Generation Standard

**TTS Tool:** Kokoro  
**Voice Profile:** echo  

All lesson narration (past and future) uses Kokoro TTS with the echo voice profile. This is the project standard — ASDLC agents should use this configuration when generating audio for lessons.

## Visuals Standard

Lesson visuals are standalone dark-aviation HTML files stored in `web-app/public/visuals/` and served by Firebase Hosting. See **`docs/visuals-standards.md`** for palette, file naming, accessibility rules, and the canonical style sample.
