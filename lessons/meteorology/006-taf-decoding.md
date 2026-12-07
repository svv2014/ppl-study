---
id: MET-006
topic: meteorology
order: 6
slug: taf-decoding
title: "TAF Decoding"
duration_min: 20
status: complete
audio: https://media.suprun.workers.dev/ppl/lessons/meteorology/006-taf-decoding.m4a?v=2
visual: /visuals/met006-taf-decoding.html
sources:
  - TP 12880E Chapter 8
  - TC AIM MET 7.0–7.5
  - NAV CANADA Aviation Weather Services Guide
questions:
  - id: q1
    prompt: "What is the maximum period of validity of a Canadian TAF?"
    choices:
      A: "6 hours"
      B: "12 hours"
      C: "24 hours"
      D: "30 hours"
    answer: D
    explanation: "Canadian TAFs have various validity periods; the maximum is 30 hours. Many are 24 hours and some are shorter, and some sites have staggered issue times. The next issue time is given in the remarks (e.g. NXT FCST BY 281800Z). Source: TC AIM MET 7.3."
  - id: q2
    prompt: "In a Canadian TAF, the group 'TEMPO 2114/2116 3SM -SHRA OVC015' means:"
    choices:
      A: "From 1400 to 1600 UTC on the 21st, conditions will gradually and permanently change to 3 SM, light rain showers, overcast 1,500 feet"
      B: "Between 1400 and 1600 UTC on the 21st, temporary fluctuations to 3 SM, light rain showers and overcast 1,500 feet, each lasting less than an hour"
      C: "Between 1400 and 1600 local time, temporary fluctuations to 3 SM, light rain showers and overcast 1,500 feet"
      D: "There is a 30% chance of 3 SM in light rain showers between 1400 and 1600 UTC"
    answer: B
    explanation: "TEMPO is a temporary fluctuation: each occurrence lasts less than one hour and, in total, covers less than half of the period. 2114/2116 = day 21, 1400 to 1600 UTC (all TAF times are UTC). Elements not repeated after TEMPO stay as previously forecast. Source: TC AIM MET 7.3."
  - id: q3
    prompt: "The TAF group 'BECMG 2118/2120 VRB03KT P6SM SKC' indicates:"
    choices:
      A: "A gradual, permanent change between 1800 and 2000 UTC on the 21st to variable wind at 3 knots, visibility more than 6 SM and sky clear"
      B: "A rapid change at exactly 1820 UTC"
      C: "Temporary periods of clear sky between 1800 and 2000 UTC"
      D: "Visibility of 6 SM or less with variable winds"
    answer: A
    explanation: "BECMG is a permanent change expected to happen gradually during the period given (normally one to two hours, never more than four). VRB03KT = variable at 3 kt; P6SM = more than 6 statute miles; SKC = sky clear. Source: TC AIM MET 7.3."
  - id: q4
    prompt: "A forecaster expects a change in conditions that will last more than one hour. Which change group cannot be used?"
    choices:
      A: "FM"
      B: "BECMG"
      C: "TEMPO"
      D: "Either FM or BECMG may be used"
    answer: C
    explanation: "TEMPO is only used when the modified condition is expected to last less than one hour in each instance. When it is expected to last more than one hour, FM or BECMG must be used. Source: TC AIM MET 7.3."
  - id: q5
    prompt: "In a Canadian TAF, the group 'PROB30 2120/2122 TSRA' indicates:"
    choices:
      A: "A 30% probability of a thunderstorm with rain between 2000 and 2200 UTC on the 21st"
      B: "Thunderstorms with rain for 30% of the time between 2000 and 2200 UTC"
      C: "Thunderstorms expected for 30 minutes starting at 2120 UTC"
      D: "A 30% chance of rain only, with no thunderstorm"
    answer: A
    explanation: "PROB30 or PROB40 gives the probability that the weather will occur during the period — not the fraction of time it lasts. A probability under 30% does not justify a PROB group, and 50% or more is shown with BECMG, TEMPO or FM. Source: TC AIM MET 7.3."
---

# Lesson MET-006: TAF — Aerodrome Forecast

**Section:** Meteorology  
**Lesson number:** 006  
**Estimated time:** 20 minutes  
**Source:** TP 12880E Chapter 8, TC AIM MET 7.0–7.5, NAV CANADA Aviation Weather Services Guide

---

## Narration Script

The TAF — the aerodrome forecast — is the forecast for one specific airport. Where the METAR tells you what the weather is right now, the TAF tells you what it is expected to be over the coming hours. Every cross-country flight plan in Canada should include a TAF check for the departure airport, the destination, and alternates.

---

**What Is a TAF**

A TAF is a coded description of the most probable weather at an aerodrome, and when it is expected. In Canada (TC AIM MET 7.2–7.3):
- Validity periods vary; the maximum is **30 hours**. Some TAFs have staggered issue times and more frequent updates.
- TAFs are issued about 20 minutes before the validity period begins, and the next issue time is given in the remarks.
- A TAF covers the area within **5 nautical miles** of the centre of the runway complex. Significant weather such as thunderstorms within 5 to 10 NM is also included.
- A TAF needs a full observation program — regular METARs and SPECIs — at the site.

Not every airport has a TAF. When planning to an airport without one, use the GFA and nearby TAFs and METARs.

---

**TAF Structure**

Let's decode the example from the TC AIM:

```
TAF CYXE 281139Z 2812/2912 24010G25KT WS011/27050KT 3SM -SN BKN010 OVC040
TEMPO 2818/2901 1 1/2SM -SN BLSN BKN008
PROB30 2820/2822 1/2SM SN VV005
FM290130 28010KT 5SM -SN BKN020
BECMG 2906/2908 00000KT P6SM SKC
RMK NXT FCST BY 281800Z
```

---

**Header Fields**

`TAF` — Message type. `TAF AMD` means an amended forecast.

`CYXE` — Saskatoon.

`281139Z` — Issued on the 28th at 1139 UTC.

`2812/2912` — Valid from the 28th at 1200 UTC to the 29th at 1200 UTC.

---

**Opening Conditions**

`24010G25KT WS011/27050KT 3SM -SN BKN010 OVC040`

- `24010G25KT` — Wind 240° **true** at 10 knots, gusting 25. `VRB` is normally used only when the speed is 3 knots or less.
- `WS011/27050KT` — Low-level wind shear: from the surface to 1,100 feet AGL, with the wind at that height 270° true at 50 knots. The WS group is used when the forecaster expects significant non-convective wind shear within **1,500 feet AGL**.
- `3SM -SN` — Visibility 3 statute miles in light snow. Visibility greater than 6 SM is coded `P6SM`.
- `BKN010 OVC040` — Broken at 1,000 feet, overcast at 4,000 feet AGL. Only `CB` is added as a cloud type in a TAF.

---

**Change Groups**

**FM (From)** — `FM290130` means from the 29th at 0130 UTC. A rapid, permanent change. Everything before it is replaced, so all elements are listed after FM.

**BECMG (Becoming)** — `BECMG 2906/2908` means a permanent change happening gradually between 0600 and 0800 UTC on the 29th — normally over one to two hours, never more than four. Only the elements that change are listed; anything not listed stays the same.

**TEMPO (Temporary)** — `TEMPO 2818/2901` means temporary fluctuations between 1800 UTC on the 28th and 0100 UTC on the 29th. TEMPO is only used when each fluctuation is expected to last **less than one hour**, and in total less than half of the period. If a change will last more than an hour, the forecaster must use FM or BECMG. The prevailing conditions still apply between the fluctuations.

**PROB30 / PROB40 (Probability)** — `PROB30 2820/2822` means a 30% chance that the listed weather will occur between 2000 and 2200 UTC. It is a chance of occurrence, not a fraction of the time. Rules from TC AIM MET 7.3:
- Only PROB30 and PROB40 are used. Less than 30% does not justify a PROB group; 50% or more is shown with BECMG, TEMPO or FM.
- PROB is restricted to hazards to aviation — thunderstorms, freezing precipitation, low-level wind shear at or below 1,500 feet AGL, and ceiling or visibility values that matter for operations.
- A PROB must fall entirely inside or entirely outside a TEMPO period and is written after it. TEMPO, PROB and BECMG may not all be combined.

---

**Using the TAF for Flight Planning**

1. **Check the valid time** — does the TAF cover your arrival time?
2. **Read the opening conditions.**
3. **Scan the change groups** — will conditions improve or deteriorate during your flight window?
4. **Look at TEMPO and PROB groups** — even temporary or possible conditions below your minimums deserve a plan.
5. **Look for CB, WS, freezing precipitation.**
6. **Margin check** — for VFR, you want the forecast to stay comfortably above your minimums for the whole flight.

---

**TAF Amendments**

A TAF is amended (`TAF AMD`) when the forecast is no longer representative — for better or worse weather. The amended TAF covers the rest of the original period. Always check for the latest issue before departure.

---

## Key Points

- TAF = aerodrome forecast for the area within **5 NM**; maximum validity **30 hours**; all times UTC
- **FM** = rapid permanent change; everything before is replaced
- **BECMG** = gradual permanent change (normally 1–2 hours, never more than 4)
- **TEMPO** = fluctuations lasting less than 1 hour each, less than half the period in total
- **PROB30/PROB40** = probability of occurrence; used only for aviation hazards
- `WS` group = forecast non-convective wind shear within 1,500 feet AGL
- Visibility in statute miles; `P6SM` = more than 6 SM

---

*End of Lesson MET-006.*
