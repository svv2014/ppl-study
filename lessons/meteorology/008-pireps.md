---
id: MET-008
topic: meteorology
order: 8
slug: pireps
title: "PIREPs"
duration_min: 20
status: complete
audio: https://media.suprun.workers.dev/ppl/lessons/meteorology/008-pireps.m4a?v=2
visual: /visuals/met008-pireps.html
sources:
  - TP 12880E Chapter 8
  - TC AIM MET 2.0–2.4
  - TC AIM MET 5.0–6.16
questions:
  - id: q1
    prompt: "A PIREP is particularly valuable to other pilots because:"
    choices:
      A: "It is issued by ECCC meteorologists who have detailed forecast models"
      B: "It provides up-to-the-minute information about conditions actually encountered by aircraft in flight"
      C: "It supersedes all TAF and GFA forecasts for the area it covers"
      D: "It is the only official source of turbulence intensity data for Canadian airspace"
    answer: B
    explanation: "A PIREP reports weather actually encountered in flight. It supplements observing stations, may be the only information between them, and either confirms a forecast or shows it needs amending. Source: TC AIM MET 2.1."
  - id: q2
    prompt: "In Canada, a SIGMET (rather than an AIRMET) is issued for:"
    choices:
      A: "Moderate icing not already forecast in the GFA"
      B: "Isolated thunderstorms"
      C: "Severe turbulence"
      D: "Widespread visibility below 3 SM"
    answer: C
    explanation: "SIGMET criteria include frequent or squall-line thunderstorms, severe turbulence, severe icing (including freezing rain), severe mountain wave, low-level wind shear, heavy dust or sand storms, radioactive cloud, volcanic ash and tropical cyclones. Moderate icing, isolated thunderstorms and widespread low visibility are AIRMET criteria. Source: TC AIM MET 5.2, 6.2."
  - id: q3
    prompt: "Using the TC AIM turbulence reporting criteria, a pilot who experienced large, abrupt changes in altitude and attitude, with occupants forced violently against their seat belts, should report:"
    choices:
      A: "Light turbulence"
      B: "Light chop"
      C: "Moderate turbulence"
      D: "Severe turbulence"
    answer: D
    explanation: "Severe turbulence causes large, abrupt changes in altitude and/or attitude and usually large airspeed variations; the aircraft may be momentarily out of control. Occupants are forced violently against their belts and unsecured objects are tossed about. Moderate turbulence causes changes but the aircraft stays in positive control. Source: TC AIM MET 2.2.2."
  - id: q4
    prompt: "In Canada, an AIRMET is issued for which of the following, when it was not already forecast in the GFA?"
    choices:
      A: "Moderate icing, not in convective cloud"
      B: "Frequent thunderstorms"
      C: "Volcanic ash"
      D: "Severe icing due to freezing rain"
    answer: A
    explanation: "AIRMETs cover weather that was not in the GFA and does not warrant a SIGMET: widespread surface wind above 30 kt, widespread visibility below 3 SM or BKN/OVC cloud below 1,000 ft AGL, isolated or occasional thunderstorms or towering cumulus, and moderate turbulence, icing or mountain wave. Frequent thunderstorms, volcanic ash and severe icing are SIGMET criteria. Source: TC AIM MET 5.2."
  - id: q5
    prompt: "After landing, a pilot wants to report the moderate icing encountered en route. The TC AIM recommends:"
    choices:
      A: "Noting it in the journey log only"
      B: "A toll-free call to a Flight Information Centre"
      C: "Filing an Aviation Safety Report with the TSB within 24 hours"
      D: "Reporting it only if the aircraft was damaged"
    answer: B
    explanation: "For timely distribution, PIREPs should be filed with a FIC via an en route frequency, or by a toll-free call to a FIC after landing. FIC numbers are in the Flight Planning entry of each aerodrome in the CFS. Source: TC AIM MET 2.1."
---

# Lesson MET-008: PIREPs, AIRMETs and SIGMETs

**Section:** Meteorology  
**Lesson number:** 008  
**Estimated time:** 20 minutes  
**Source:** TP 12880E Chapter 8, TC AIM MET 2.0–2.4, TC AIM MET 5.0–6.16

---

## Narration Script

Weather forecasts are predictions. No matter how good the models are, they can miss local conditions, underestimate icing, or misjudge where a thunderstorm will pop up. The products in this lesson fill that gap: PIREPs tell you what pilots are actually meeting in the air, and AIRMETs and SIGMETs warn of hazardous weather — and update the GFA when it has changed.

---

**PIREPs — Pilot Weather Reports**

A PIREP is a report of weather actually encountered by an aircraft in flight. It is up-to-the-minute, it fills the gaps between observing stations, and it tells forecasters whether their forecast is holding up. PIREPs of hazardous conditions can trigger a SIGMET. (TC AIM MET 2.1)

**Filing a PIREP:** in flight, give it to a Flight Information Centre on an en route frequency, or to ATC or a flight service specialist — they may also ask you for one. After landing, make a toll-free call to a FIC; the numbers are in the CFS.

**PIREP Format**

Here is the example from the TC AIM:

```
UACN10 CYXU 032133 YZ UA /OV YXU 090010 /TM 2120 /FL080 /TP PA31 /SK 020BKN040 110OVC /TA -12 /WV 030045 /TB MOD BLO 040 /IC LGT RIME 020-040 /RM NIL TURB CYYZ-CYHM
```

| Code | Meaning |
|------|---------|
| `UA` | Routine PIREP (`UUA` = urgent) |
| `/OV` | Location — here the London VOR 090° radial, 10 NM |
| `/TM` | Time (UTC) |
| `/FL` | Altitude — FL080 = 8,000 ft ASL (or DURC, DURD, UNKN) |
| `/TP` | Aircraft type |
| `/SK` | Sky cover — here a layer based 2,000 ft, tops 4,000 ft, and a layer based 11,000 ft |
| `/TA` | Air temperature (°C) |
| `/WV` | Wind, degrees **true** and knots |
| `/TB` | Turbulence |
| `/IC` | Icing |
| `/RM` | Remarks |

**Turbulence reporting criteria** (TC AIM MET 2.2.2):
- **Light** — slight, erratic changes in altitude or attitude; occupants feel a slight strain against their belts. "Light chop" is slight, rapid, rhythmic bumpiness.
- **Moderate** — changes in altitude or attitude, but the aircraft stays in positive control at all times; usually airspeed variations; definite strain against belts, unsecured objects dislodged.
- **Severe** — large, abrupt changes in altitude or attitude, usually large airspeed variations; the aircraft may be **momentarily out of control**; occupants forced violently against their belts.

Turbulence is "occasional" less than 1/3 of the time, "intermittent" 1/3 to 2/3, "continuous" more than 2/3.

**Icing intensity** (TC AIM MET 2.4):
- **Trace** — ice becomes perceptible; not hazardous unless encountered for over an hour
- **Light** — may become a problem if flight is prolonged (over an hour)
- **Moderate** — even short encounters are potentially hazardous; de-icing or anti-icing equipment, or diversion, is necessary
- **Severe** — de-icing or anti-icing equipment fails to control the hazard; immediate diversion is necessary

---

**AIRMETs**

An AIRMET is issued for weather that **was not already in the GFA** and does not warrant a SIGMET, up to 24,000 feet. It **amends the GFA**. AIRMET criteria (TC AIM MET 5.2):
- Widespread mean surface wind above 30 knots
- Widespread visibility below 3 SM, or widespread broken or overcast cloud based below 1,000 feet AGL
- Isolated or occasional thunderstorms (with or without hail), and isolated, occasional or frequent towering cumulus
- Moderate turbulence, moderate icing, or moderate mountain wave (not in convective cloud)

An AIRMET is valid for **4 hours** (TC AIM MET 5.6).

---

**SIGMETs**

A SIGMET warns of the most hazardous weather. SIGMET criteria (TC AIM MET 6.2):
- Thunderstorms: frequent (FRQ) or in a squall line, with or without hail or tornadoes
- Severe turbulence
- Severe icing, including severe icing in freezing rain
- Severe mountain wave
- Low-level wind shear
- Heavy dust storm or heavy sandstorm
- Radioactive cloud, volcanic ash, tropical cyclone

Thunderstorms already imply severe icing and turbulence, so separate SIGMETs aren't issued for those inside convective cloud. A SIGMET is valid for **4 hours**; volcanic ash and tropical cyclone SIGMETs are valid for **6 hours** (TC AIM MET 6.6). SIGMETs and urgent PIREPs are also broadcast by flight service on 126.7 MHz.

**SIGMET example (national format):**

```
CZWG SIGMET A4 VALID 162225/170225 CWEG-
CZWG WINNIPEG FIR ... SEV ICE ... 
RMK GFACN33
```

Decoding the header: SIGMET A4 for the Winnipeg FIR, valid four hours from the 16th at 2225 UTC to the 17th at 0225 UTC, issued by the Canadian Meteorological Aviation Centre – West. The remark shows which GFA region it amends.

---

**When to File a PIREP**

File one when you meet:
- Icing
- Moderate or greater turbulence
- Cumulonimbus or thunderstorms
- Cloud bases or tops quite different from the forecast
- Low visibility en route
- Wind shear — report the airspeed gain or loss and the altitude

And whenever conditions differ significantly from what was forecast. The pilot behind you depends on it.

---

## Key Points

- **PIREP** = weather encountered in flight; file with a FIC en route or by toll-free call after landing
- Turbulence criteria: **Light, Moderate, Severe** — severe can mean momentarily out of control
- Icing: **Trace → Light → Moderate → Severe**
- **AIRMET** = weather not in the GFA, below SIGMET level: surface wind > 30 kt, vis < 3 SM or cloud < 1,000 ft AGL, isolated/occasional TS, moderate turbulence, icing or mountain wave — valid 4 h
- **SIGMET** = frequent or squall-line TS, severe turbulence, icing or mountain wave, LLWS, heavy dust or sand storm, volcanic ash, tropical cyclone, radioactive cloud — valid 4 h (6 h for volcanic ash and tropical cyclone)
- Both AIRMETs and SIGMETs amend the GFA

---

*End of Lesson MET-008.*
