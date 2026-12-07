---
id: MET-005
topic: meteorology
order: 5
slug: metar-decoding
title: "METAR Decoding"
duration_min: 20
status: complete
audio: https://media.suprun.workers.dev/ppl/lessons/meteorology/005-metar-decoding.m4a?v=2
visual: /visuals/met005-metar-decoding.html
sources:
  - TP 12880E Chapter 8
  - TC AIM MET 8.0–8.3
  - NAV CANADA Aviation Weather Services Guide
questions:
  - id: q1
    prompt: "In a METAR, the sky condition group 'BKN015CB' means:"
    choices:
      A: "Broken clouds at 1,500 feet AGL, with cumulonimbus in that layer"
      B: "Broken clouds at 15,000 feet, clear below"
      C: "Sky obscured, vertical visibility 150 feet"
      D: "Scattered cumulonimbus at 1,500 feet"
    answer: A
    explanation: "The cloud amount (FEW/SCT/BKN/OVC) is followed by the base height in hundreds of feet above the station: BKN015 = broken layer at 1,500 feet AGL. CB is appended when cumulonimbus is the cloud type in that layer. BKN is 5/8 to less than 8/8 of the sky and forms a ceiling. Source: TC AIM MET 8.2."
  - id: q2
    prompt: "In a Canadian METAR, the surface wind group '24015G22KT' gives the wind direction in degrees:"
    choices:
      A: "Magnetic, because pilots fly magnetic headings"
      B: "True"
      C: "Relative to the active runway"
      D: "Grid"
    answer: B
    explanation: "METAR winds are the 2-minute mean direction in degrees true, rounded to the nearest 10°, with speed in knots. Winds broadcast by ATIS or given by the tower for takeoff and landing are magnetic — so expect a difference when you compare the two. Source: TC AIM MET 8.2."
  - id: q3
    prompt: "A Canadian METAR contains the group 'R28/1200FT/D'. This means:"
    choices:
      A: "Runway 28 has 1,200 feet of landing distance remaining"
      B: "The runway visual range for Runway 28 is 1,200 feet, with a downward trend"
      C: "Wind shear on Runway 28 below 1,200 feet"
      D: "Runway 28 is closed until 1200Z"
    answer: B
    explanation: "R + runway designator / RVR value in feet + trend (/U up, /D down, /N no change). RVR is reported when the prevailing visibility is 1 SM or less and/or the RVR is 6,000 feet or less. Source: TC AIM MET 8.2."
  - id: q4
    prompt: "A Canadian METAR reports '1/2SM FG'. Fog (FG) rather than mist (BR) is reported because the visibility is:"
    choices:
      A: "Less than 5/8 SM"
      B: "Less than 3 SM"
      C: "Less than 6 SM"
      D: "Less than 1 SM"
    answer: A
    explanation: "In Canadian METARs, FG is used when the visibility is less than 5/8 SM; BR (mist) is used when it is 5/8 SM or more, up to 6 SM. Source: TC AIM MET 8.2 (Table 8.1)."
  - id: q5
    prompt: "A METAR ends with 'RMK SC6AC2 SLP136'. The remark SC6AC2 means:"
    choices:
      A: "Stratocumulus covering 6/8 of the sky, with altocumulus adding 2/8 (summation)"
      B: "Six layers of stratocumulus and two of altocumulus"
      C: "Stratocumulus at 600 feet and altocumulus at 200 feet"
      D: "Surface conditions 6, air conditions 2"
    answer: A
    explanation: "Canadian METAR remarks give the cloud type and amount in oktas for each reported layer, from the lowest up. SC6 = stratocumulus, 6 oktas; AC2 = altocumulus, 2 more oktas. SLP136 = sea-level pressure 1013.6 hPa. Source: TC AIM MET 8.2."
---

# Lesson MET-005: METAR — Aerodrome Routine Meteorological Report

**Section:** Meteorology  
**Lesson number:** 005  
**Estimated time:** 20 minutes  
**Source:** TP 12880E Chapter 8, TC AIM MET 8.0–8.3, NAV CANADA Aviation Weather Services Guide

---

## Narration Script

The METAR is the standard weather observation for an aerodrome. Every preflight weather briefing in Canada includes METARs for the departure airport, destination, and alternates. Being able to decode one quickly and accurately is not just an exam skill — it is a flight safety skill.

---

**METAR Structure**

A METAR is a coded string. Let's decode a Canadian example, built on the one in the TC AIM:

```
METAR CYXE 292000Z 30015G25KT 3/4SM R33/4000FT/D -RA BR BKN008 OVC040 21/19 A2992 WS RWY33 RMK SF5NS3 VIS NW 3/8 SLP134
```

We'll work through it field by field.

---

**Field 1: Report Type**

`METAR` — Routine observation, taken on the hour.
`SPECI` — Special observation, taken between the hourly reports when the weather changes significantly.

---

**Field 2: Station Identifier**

`CYXE` — The four-letter ICAO identifier, here Saskatoon. Canadian identifiers begin with C (most with CY, but also CZ, CW and others).

---

**Field 3: Date/Time**

`292000Z` — Day 29, 2000 UTC. All aviation weather times are in UTC. Eastern Standard Time is UTC–5; Eastern Daylight Time is UTC–4.

---

**Field 4: Wind**

`30015G25KT` — Wind from 300° **true** at 15 knots, gusting to 25 knots.
- Direction is the 2-minute mean, in degrees **true**, rounded to the nearest 10°. (ATIS and tower winds are magnetic — don't mix them up.)
- Speed is in knots (KT). Calm is `00000KT`.
- `G` shows gusts; `Q` shows squalls.
- `VRB` is used when the wind speed is less than 3 knots and the direction varies, or when the direction varies by 180° or more.
- A group like `260V340` after the wind is added when the direction varies by 60° or more but less than 180° and the speed is more than 3 knots.

(TC AIM MET 8.2)

---

**Field 5: Prevailing Visibility**

`3/4SM` — Visibility three-quarters of a statute mile. Canadian METARs report visibility in statute miles and fractions, and there is **no maximum value** — a clear day might read `15SM` or `30SM`. (`P6SM`, "more than 6 SM", is a forecast code used in TAFs and the GFA, not in METARs.) Lower visibility in one sector can appear in remarks, such as `VIS NW 3/8`.

---

**Field 6: Runway Visual Range**

`R33/4000FT/D` — RVR for Runway 33 is 4,000 feet with a downward trend. RVR is included when the prevailing visibility is 1 SM or less and/or the RVR is 6,000 feet or less. The trend is `/U` (up), `/D` (down) or `/N` (no change). (TC AIM MET 8.2)

---

**Field 7: Present Weather**

`-RA BR` — Light rain and mist.

Weather codes are built from:
| Intensity / Proximity | Descriptor | Phenomenon |
|---|---|---|
| `-` = light | `TS` = thunderstorm | `RA` = rain |
| (none) = moderate | `SH` = showers | `SN` = snow |
| `+` = heavy | `FZ` = freezing | `FG` = fog (visibility < 5/8 SM) |
| `VC` = vicinity | `BL` = blowing | `BR` = mist (visibility 5/8 SM or more) |
| | `DR` = drifting | `HZ` = haze |
| | `MI` = shallow | `GR` = hail |
| | `BC` = patches | `PL` = ice pellets |
| | `PR` = partial | `DZ` = drizzle |

The intensity sign describes the precipitation, not the thunderstorm: `-TSRA` is a thunderstorm with light rain. Freezing rain or drizzle (`FZRA`, `FZDZ`) is always reported in its own group. (TC AIM MET 8.2)

---

**Field 8: Sky Condition**

`BKN008 OVC040`

Format: amount + base height in hundreds of feet above the station + `CB` or `TCU` if applicable.

Amounts are **summation** amounts — each layer includes everything below it:
- `FEW` — less than 1/8 to 2/8
- `SCT` — 3/8 to 4/8
- `BKN` — 5/8 to less than 8/8
- `OVC` — 8/8

So `BKN008 OVC040` means a broken layer at 800 feet, and at 4,000 feet the sky, counting the lower layer too, becomes overcast.

**Ceiling:** the lowest layer reported as `BKN` or `OVC`, or a vertical visibility. Here the ceiling is 800 feet.

When the sky is hidden by a surface-based layer such as fog or heavy snow, you'll see `VV` (vertical visibility): `VV004` = sky obscured, vertical visibility 400 feet — an obscured ceiling.

---

**Field 9: Temperature / Dewpoint**

`21/19` — Temperature 21°C, dewpoint 19°C. A 2-degree spread: the air is close to saturation. Negative values take an `M`: `M05/M08`.

---

**Field 10: Altimeter Setting**

`A2992` — 29.92 inches of mercury. Set it before takeoff and keep it current as you fly.

---

**Field 11: Wind Shear**

`WS RWY33` — Low-level wind shear (within 1,500 feet AGL) reported in the takeoff or approach path of Runway 33.

---

**Field 12: Remarks (RMK)**

`RMK SF5NS3 VIS NW 3/8 SLP134`

Canadian remarks are rich, and one part is unique: **cloud type and opacity**.
- `SF5NS3` — the lowest layer is stratus fractus, 5 oktas; the next layer is nimbostratus, 3 oktas. The layers are listed from the bottom up, in the same order as the sky condition group. (TC AIM lists the cloud abbreviations: CI, CS, CC, AS, AC, ACC, NS, ST, SF, SC, CU, CF, TCU, CB.)
- `VIS NW 3/8` — visibility to the northwest is 3/8 SM.
- `SLP134` — sea-level pressure 1013.4 hPa. If the code starts with 0–3, put "10" in front; if it starts with 7–9, put "9" in front.
- A density altitude remark is added when the density altitude is 200 feet or more above the aerodrome elevation.

---

**SPECI**

A SPECI is a special report taken between the hourly METARs when the weather crosses set thresholds. Examples from TC AIM MET 8.3.1:
- Ceiling falls below (or rises to) 1,500, 1,000 or 500 feet, or the lowest published minimum
- Visibility falls below (or rises to) 3, 1½ or 1 SM, or ½ SM, or the lowest published minimum
- A thunderstorm begins, becomes heavy, or ends
- Freezing rain, freezing drizzle, or other precipitation begins or ends
- A sudden increase in wind speed, or a wind shift

When conditions are marginal, check for recent SPECIs — they tell you the weather is changing.

---

## Key Points

- METAR = routine observation on the hour; SPECI = special observation when conditions change significantly
- Time is always **UTC**
- Wind direction is in degrees **true**; speed in knots
- Visibility in statute miles, no maximum value; `P6SM` belongs to TAFs and the GFA
- `FG` = visibility < 5/8 SM; `BR` = 5/8 SM or more
- Ceiling = lowest **BKN** or **OVC** layer, or vertical visibility (`VV`)
- Canadian remarks give cloud type and opacity layer by layer (e.g. `SC6AC2`) and sea-level pressure (`SLP`)

---

*End of Lesson MET-005.*
