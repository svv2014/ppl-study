---
id: AL-010
topic: air-law
order: 10
slug: notams
title: "NOTAMs"
duration_min: 20
status: complete
audio: https://media.suprun.workers.dev/ppl/lessons/air-law/010-notams.m4a?v=2
visual: null
sources:
  - TP 12880E
  - CAR 602.71
  - TC AIM MAP 3.0
  - TC AIM RAC 1.1
questions:
  - id: q1
    prompt: "In what format are Canadian NOTAMs (other than runway surface condition reports) published?"
    choices:
      A: "A Canadian-only plain-language format with no coded line"
      B: "The internationally recognized ICAO format, with numbered items such as Q), A), B), C) and E)"
      C: "Two classes: Class I for urgent items and Class II for items published in the CFS"
      D: "The US domestic format, divided into (D), (L) and FDC NOTAMs"
    answer: B
    explanation: "TC AIM MAP 3.2 states that all Canadian NOTAMs, with the exception of the runway surface condition NOTAM, are presented in the internationally recognized ICAO format prescribed by ICAO Annex 15. That format is built from items: Q) coded line, A) location, B) start, C) end, D) schedule, E) text. (D), (L) and FDC NOTAMs are US FAA terms. Source: TC AIM MAP 3.2."
  - id: q2
    prompt: "A NOTAM header reads: F0344/26 NOTAMR F0213/26. What does this tell you?"
    choices:
      A: "NOTAM F0344/26 is a new NOTAM; F0213/26 is its expiry date"
      B: "NOTAM F0344/26 cancels F0213/26 and replaces nothing"
      C: "NOTAM F0344/26 replaces the earlier NOTAM F0213/26"
      D: "NOTAM F0213/26 replaces the newer NOTAM F0344/26"
    answer: C
    explanation: "The NOTAM number is the series letter, four digits, a stroke and the year — F0344/26 is the 344th NOTAM in series F in 2026. The type follows: NOTAMN is new, NOTAMR is a replacing NOTAM, NOTAMC is a cancelling NOTAM. A NOTAMR names the NOTAM it replaces, so F0344/26 replaces F0213/26. Source: TC AIM MAP 3.2.3.1, MAP 3.3."
  - id: q3
    prompt: "How can a pilot reach a NAV CANADA flight information centre (FIC) by phone for a pre-flight briefing, including NOTAMs, from anywhere in Canada?"
    choices:
      A: "Call 1-800-WX-BRIEF"
      B: "Call 1-866-WXBRIEF (1-866-992-7433)"
      C: "Call the nearest control tower on 121.5 MHz"
      D: "Call Transport Canada's regional office"
    answer: B
    explanation: "TC AIM RAC 1.1 gives the toll-free number 1-866-WXBRIEF (1-866-992-7433). The call is routed to the FIC serving the area the call comes from. 1-800-WX-BRIEF is the US number, and 121.5 MHz is an emergency frequency, not a briefing line. Source: TC AIM RAC 1.1."
  - id: q4
    prompt: "Decode this NOTAM: A0093/26 NOTAMN ... A) CYYZ B) 2604210600 C) 2604211400 E) RWY 05/23 CLSD. What does it say?"
    choices:
      A: "Toronto Pearson runway 05/23 is closed on 21 April 2026 from 0600 UTC until 1400 UTC"
      B: "Toronto Pearson runway 05/23 is closed on 21 April 2026 from 0600 until 1400 local time"
      C: "Toronto Pearson runway 05/23 is closed from 26 April 2026 at 0421 UTC for 93 minutes"
      D: "Toronto Pearson taxiway 05/23 is closed on 26 April 2026 from 0600 UTC until 1400 UTC"
    answer: A
    explanation: "Items B) and C) are always a 10-digit group in the format YYMMDDHHMM, and all NOTAM dates and times are UTC. 2604210600 is year 26, month 04, day 21, 0600 UTC; 2604211400 is the same day at 1400 UTC. A) CYYZ is the aerodrome and E) RWY 05/23 CLSD is the plain-language text: runway 05/23 closed. A0093/26 is just the NOTAM number. Source: TC AIM MAP 3.2.3.4."
  - id: q5
    prompt: "Which CAR requires the pilot-in-command, before commencing a flight, to be familiar with the available information that is appropriate to the intended flight (which includes NOTAMs)?"
    choices:
      A: "CAR 602.71"
      B: "CAR 602.73"
      C: "CAR 602.88"
      D: "CAR 605.95"
    answer: A
    explanation: "CAR 602.71: 'The pilot-in-command of an aircraft shall, before commencing a flight, be familiar with the available information that is appropriate to the intended flight.' CAR 602.72 adds the same duty for weather information. 602.73 covers filing a flight plan or flight itinerary, 602.88 covers fuel, and 605.95 requires the journey log to be on board. Source: CAR 602.71, CAR 602.72."
---

# Lesson AL-010: NOTAMs

**Section:** Air Law  
**Lesson number:** 010  
**Estimated time:** 20 minutes  
**Source:** TP 12880E, CAR 602.71, CAR 602.72, TC AIM MAP 3.0, TC AIM RAC 1.1

---

## Narration Script

Welcome to Lesson AL-010. This lesson covers NOTAMs — what they are, how Canadian NOTAMs are laid out, how to read one, where to get them before flight, and what the regulations require you to do with them. NOTAMs show up on the written exam and in every real flight you'll plan.

---

**What Is a NOTAM?**

The TC AIM defines a NOTAM as a notice that contains information concerning the establishment or condition of, or any changes in, any aeronautical facility, service, procedure or hazard, the timely knowledge of which is essential to people involved in flight operations.

A NOTAM is issued when the information is temporary and of short duration, or when an operationally significant permanent change, or a long temporary change, is made at short notice.

In plain language: a NOTAM tells you that something in the aviation system is different from what the charts and the Canada Flight Supplement say. Examples include:

- A runway or taxiway is closed
- A VOR or other navaid is out of service
- A new crane or tower is near an aerodrome
- An area of airspace has been restricted for a period of time
- A parachute or other activity is taking place

Source: TC AIM MAP 3.1.

---

**The Canadian NOTAM Format**

All Canadian NOTAMs, except the runway surface condition NOTAM, use the international ICAO format. The format is made up of numbered "items", and each item has a job.

Here is a sample:

```
A0093/26 NOTAMN
Q) CZYZ/QMRLC/IV/NBO/A/000/999/4341N07938W005
A) CYYZ
B) 2604210600
C) 2604211400
E) RWY 05/23 CLSD
```

**NOTAM number and type: `A0093/26 NOTAMN`**

- The number starts with the series letter, then four digits, a stroke, and the year. A0093/26 is NOTAM number 93 in series A, issued in 2026.
- Canada uses 18 series letters, assigned by NOTAM region, dissemination category and subject.
- The type is one of three:
  - **NOTAMN** — a new NOTAM
  - **NOTAMR** — a replacing NOTAM, which names the NOTAM it replaces
  - **NOTAMC** — a cancelling NOTAM, which names the NOTAM it cancels

Replacements and cancellations always stay in the same series.

**Item Q) — the coded line**

Item Q) is mandatory, but it is meant mainly for computer filtering and tailored briefings. It contains, in order: the flight information region, the NOTAM code (which always starts with Q), the type of traffic affected (I for IFR, V for VFR, IV for both), the briefing purpose, the scope (aerodrome, en route, or navigation warning), the lower and upper limits as flight levels, and the position and radius of the area of influence in nautical miles.

You do not need to decode every Q-code subject for the exam. The plain-language text in item E) tells you what you need to know.

**Item A)** — the location: a four-letter aerodrome indicator, or one or more FIRs.

**Item B)** — the start date and time, always ten digits in the form YYMMDDHHMM.

**Item C)** — the end date and time. It can be:

- a fixed date and time, after which the NOTAM simply expires;
- a date and time followed by EST — meaning estimated. The NOTAM stays in force until someone replaces or cancels it;
- PERM — a permanent change.

**Item D)** — an optional schedule, used when the NOTAM is active during more than one period inside the B) to C) window. For example, "DAILY 1700-2230".

**Item E)** — the NOTAM text, in plain language and standard abbreviations. This is what you read.

**Items F) and G)** — lower and upper limits, required when the NOTAM is a navigation warning, such as airspace activity.

One rule to remember above all: **all NOTAM dates and times are in UTC.**

Source: TC AIM MAP 3.2 and MAP 3.3.

---

**Runway Surface Condition NOTAMs**

In winter you'll see a special kind of NOTAM: the runway surface condition NOTAM, or RSC NOTAM. It reports what's on the runway — for example, a percentage of dry snow or compacted snow and its depth — for the full runway length or by thirds. It can also include the Canadian Runway Friction Index, CRFI.

Canada does not use the SNOWTAM. Runway surface conditions are reported in the RSC NOTAM instead.

Source: TC AIM MAP 3.8.

---

**Worked Decode**

Let's decode the sample NOTAM above.

| Item | Value | Meaning |
|------|-------|---------|
| Number | A0093/26 | NOTAM 93 in series A, 2026 |
| Type | NOTAMN | New NOTAM |
| A) | CYYZ | Toronto Pearson International Airport |
| B) | 2604210600 | 21 April 2026, 0600 UTC |
| C) | 2604211400 | 21 April 2026, 1400 UTC |
| E) | RWY 05/23 CLSD | Runway 05/23 is closed |

**Operational meaning:** Runway 05/23 at Toronto Pearson is closed from 0600 to 1400 UTC on 21 April 2026. That's an eight-hour window. If you're planning to use CYYZ during that time, plan for a different runway. And remember — those times are UTC, not local.

---

**Where to Get NOTAMs**

You get NOTAMs as part of your pre-flight briefing from NAV CANADA.

**NAV CANADA's online flight planning service** lets you pull NOTAMs for your departure, route, destination and alternates along with the weather.

**A flight information centre (FIC) by phone.** From anywhere in Canada you can call toll-free at 1-866-WXBRIEF (1-866-992-7433). The call is routed to the FIC serving your area, and a flight service specialist will brief you on weather and NOTAMs together. For bilingual service in Quebec, the number is 1-866-GOMÉTÉO.

The Canada Flight Supplement is not a NOTAM source. It holds the permanent aerodrome and facility information that NOTAMs then amend. Always check NOTAMs on top of the CFS.

Source: TC AIM RAC 1.1, MAP 2.5.

---

**The Regulation: CAR 602.71**

**CAR 602.71** says:

> *The pilot-in-command of an aircraft shall, before commencing a flight, be familiar with the available information that is appropriate to the intended flight.*

**CAR 602.72** adds the same duty for weather: the pilot-in-command shall, before commencing a flight, be familiar with the available weather information that is appropriate to the intended flight.

NOTAMs are part of the "available information". So before every flight you need to know what's NOTAMed at your departure aerodrome, along your route, at your destination, and at any alternate.

This applies to every flight — a short local flight just as much as a long cross-country. If you fly into a closed runway or active restricted airspace that was NOTAMed, and you didn't check, you haven't met CAR 602.71.

Source: CAR 602.71, CAR 602.72.

---

**Common Exam Points**

- CAR 602.71: be familiar with all available information appropriate to the flight — including NOTAMs — before every flight
- Canadian NOTAMs use the ICAO format, made of items Q), A), B), C), D), E), F), G)
- NOTAMN = new, NOTAMR = replacing, NOTAMC = cancelling
- All NOTAM times are **UTC**, in the format YYMMDDHHMM
- C) can be a fixed time, an estimated time (EST), or PERM
- Runway conditions come in the RSC NOTAM — Canada doesn't use SNOWTAM
- Phone briefing: 1-866-WXBRIEF

---

## Quick Reference

| Item | Detail |
|------|--------|
| Regulatory requirement | CAR 602.71 — be familiar with available information before flight; CAR 602.72 — weather |
| Format | ICAO format (TC AIM MAP 3.2) |
| NOTAM number | Series letter + 4 digits + / + year, e.g. A0093/26 |
| New / Replace / Cancel | NOTAMN / NOTAMR / NOTAMC |
| Time standard | Always UTC |
| Item A) | Location (aerodrome or FIR) |
| Item B) | Start, YYMMDDHHMM |
| Item C) | End: fixed time, EST (estimated), or PERM |
| Item D) | Schedule (optional) |
| Item E) | Plain-language text |
| Winter runway reports | RSC NOTAM with CRFI (not SNOWTAM) |
| Phone briefing | 1-866-WXBRIEF (1-866-992-7433) |

---

*End of Lesson AL-010.*
