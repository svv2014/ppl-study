# PPL-A question bank

Original practice questions for the Transport Canada PPL-A written exam (PPAER), one folder
per subject: `air-law/`, `navigation/`, `meteorology/`, `general-knowledge/`. The web app's
mock exam draws from these plus the five questions in each lesson.

Rules (see `docs/EXAM-READINESS-REVIEW-2026-12.md`):

- Written for this project in TC exam style. Never copied from commercial banks or from
  Transport Canada's own sample exams.
- Canadian rules only. Every question cites its source (CAR section, TC AIM section, TP
  document) and explains the answer. Distractors are plausible but clearly wrong.
- A question ships only after an independent fact-check against the cited source. Anything
  that could not be confirmed goes to `docs/question-bank-human-check.md`, not into the bank.
- Checked by `web-app/scripts/validate-question-bank.mjs` (part of `npm test`), and for copied
  source wording by `scripts/check-source-overlap.py` (no run of 12+ words from any source).

File format (YAML):

```yaml
subject: air-law            # air-law | navigation | meteorology | general-knowledge
questions:
  - id: ALQ-0001            # unique across the bank: ALQ / NVQ / MTQ / GKQ + 4 digits
    area: "VFR weather minima"   # TP 12880 syllabus area
    lesson: AL-003          # optional: the lesson that teaches it
    prompt: "…"
    choices:
      A: "…"
      B: "…"
      C: "…"
      D: "…"
    answer: B               # must be one of the choice keys
    explanation: "Why B is right (and the trap in the others)."
    source: "CAR 602.114(c); TC AIM RAC 2.7.3"
```
