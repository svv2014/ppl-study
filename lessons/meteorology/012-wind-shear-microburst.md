---
id: MET-012
topic: meteorology
order: 12
slug: wind-shear-microburst
title: "Wind Shear and Microburst"
duration_min: 20
status: complete
audio: https://media.suprun.workers.dev/ppl/lessons/meteorology/012-wind-shear-microburst.m4a?v=2
visual: /visuals/met012-wind-shear-microburst.html
sources:
  - TP 12880E Chapter 8
  - TC AIM AIR 2.8
  - TC AIM MET 2.3, 6.2, 7.3, 8.2
questions:
  - id: q1
    prompt: "Low-level wind shear (LLWS) is most hazardous during which phase of flight?"
    choices:
      A: "Cruise at 8,000 feet ASL in calm conditions"
      B: "Takeoff and landing when the aircraft is slow and close to the ground with little margin for recovery"
      C: "Descent from cruise altitude through 10,000 feet"
      D: "Ground roll before rotation speed"
    answer: B
    explanation: "Low-level wind shear (LLWS) is most dangerous during takeoff and landing because the aircraft is slow (near stall speed), close to terrain, and has little time or altitude to recover from a sudden airspeed change. The TC AIM notes wind shear may be a severe hazard within 1,000 ft AGL, particularly on approach and takeoff. Source: TC AIM AIR 2.8."
  - id: q2
    prompt: "A microburst is best described as:"
    choices:
      A: "A squall line of thunderstorms producing widespread wind damage"
      B: "An intense, localized downdraft that strikes the ground and spreads outward in all directions"
      C: "A rotating vortex associated with a tornado"
      D: "A gust front that moves ahead of a cold front at 30–50 knots"
    answer: B
    explanation: "A microburst is a small-scale, intense downdraft that spreads outward on reaching the surface. The TC AIM gives about 1 NM diameter at 2,000 ft AGL and 2 to 2½ NM at the surface, downdrafts up to 6,000 ft/min, surface winds up to 45 kt (a 90-kt shear), and a life cycle seldom longer than 15 minutes. Source: TC AIM AIR 2.8."
  - id: q3
    prompt: "An aircraft on approach encounters a microburst. The correct sequence of wind effects is:"
    choices:
      A: "Tailwind → calm → headwind, causing the aircraft to initially undershoot then overshoot"
      B: "Headwind increase → strong downdraft → tailwind increase, causing the aircraft to initially gain then lose lift and airspeed"
      C: "Turbulence → airspeed increase → stable flight path"
      D: "Wind shift to crosswind, then calm, then headwind"
    answer: B
    explanation: "Flying through a microburst on approach: the outflow initially presents an increasing headwind (airspeed and lift increase — aircraft may go high on the glidepath), then the aircraft passes through the downdraft core (strong downward push), then exits into the tailwind outflow (airspeed and lift suddenly decrease — aircraft sinks rapidly below the glidepath). The tailwind phase is where the accident risk is highest. Source: TC AIM AIR 2.8."
  - id: q4
    prompt: "Which weather condition is most likely to produce a microburst?"
    choices:
      A: "Widespread stratiform cloud with steady drizzle"
      B: "A virga-producing thunderstorm or convective shower (precipitation evaporating before reaching the ground)"
      C: "Advection fog along a warm coastline"
      D: "A stationary front with light rain"
    answer: B
    explanation: "Microbursts are most commonly associated with convective activity (thunderstorms, strong cumulus showers). Virga — precipitation that evaporates before reaching the ground — is a particularly hazardous indicator: the evaporating precipitation cools the air dramatically, accelerating the downdraft and creating an intense microburst at the surface even though rain is not reaching the ground. Source: TC AIM AIR 2.8."
  - id: q5
    prompt: "In a Canadian TAF, the wind shear group (e.g. WS011/27050KT) is included when significant non-convective wind shear is expected within:"
    choices:
      A: "500 feet AGL"
      B: "1,000 feet AGL"
      C: "1,500 feet AGL"
      D: "5,000 feet AGL"
    answer: C
    explanation: "The TAF WS group is used when the forecaster expects significant non-convective wind shear within 1,500 ft AGL; WS011/27050KT means shear from the surface to 1,100 ft AGL, with the wind at that height 270° true at 50 kt. A METAR 'WS RWY33' group also refers to shear within 1,500 ft AGL. Low-level wind shear is a SIGMET (not AIRMET) criterion. Source: TC AIM MET 7.3, 8.2, 6.2."
---

# Lesson MET-012: Wind Shear and Microburst

**Section:** Meteorology  
**Lesson number:** 012  
**Estimated time:** 20 minutes  
**Source:** TP 12880E Chapter 8, TC AIM AIR 2.8, TC AIM MET 2.3, 6.2, 7.3, 8.2

---

## Narration Script

Wind shear and microbursts are among the most operationally dangerous weather phenomena for pilots at any experience level. Both can occur with little visual warning, act in seconds, and have caused fatal accidents worldwide — including to experienced airline crews. Understanding exactly how they work is essential to recognizing the conditions that produce them and responding correctly if you encounter one.

---

**Wind Shear — The Basics**

Wind shear is a change in wind speed and/or direction over a short distance. It can be:
- **Horizontal wind shear** — wind changing with horizontal distance
- **Vertical wind shear** — wind changing with altitude (the most critical for flight)

The hazard comes from the *suddenness* and *magnitude* of the change. If the wind changes gradually, the aircraft has time to re-establish a stable flight path. When the change is abrupt — over a few seconds — the aircraft experiences a sudden change in its aerodynamic environment that it may not be able to overcome, particularly at slow speed near the ground.

**How Wind Shear Affects Aircraft**

Consider an aircraft on final approach at 70 knots indicated, wings level, on the glidepath. If the aircraft suddenly enters a region where the wind changes from a 15-knot headwind to calm, the airspeed drops immediately to 55 knots. The wings are now generating less lift. The aircraft sinks. Near the ground, there is no room to recover if the pilot doesn't react instantly.

Conversely, flying into an increasing headwind causes a temporary airspeed increase — the aircraft momentarily gains energy, which can put it above the glidepath. The pilot naturally reduces power. Then, when the aircraft exits the headwind zone, airspeed drops — but now power is reduced and the aircraft is low-energy. This is the classic wind shear trap: the energy gained in the headwind zone lulls the pilot into a low-power state, which then becomes insufficient when the wind shifts.

---

**Low-Level Wind Shear (LLWS)**

Low-level wind shear is shear near the ground, where you're slow and have little height to recover. In Canadian TAFs and METARs, wind shear groups refer to shear within 1,500 feet AGL (TC AIM MET 7.3, 8.2), and the TC AIM warns that wind shear may be a severe hazard within 1,000 feet AGL on approach and takeoff (TC AIM AIR 2.8). There are no ground-based wind shear detectors at Canadian aerodromes, so PIREPs are often the only warning (TC AIM MET 2.3).

**Causes of LLWS:**

1. **Frontal boundaries** — The most common cause. As a front passes, wind speed and direction change abruptly. If a front passes while you're on approach, the wind conditions during the approach may be entirely different from those when you land.

2. **Temperature inversions** — A strong temperature inversion (where temperature increases with altitude rather than decreasing) can create a shear zone between two layers of air moving at very different speeds. Common at night when surface cooling creates a stable surface layer while winds aloft remain strong.

3. **Thunderstorm outflow** — The gust front ahead of a thunderstorm contains rapidly diverging outflow air. The boundary between calm air ahead and the outflow can produce extreme LLWS. This gust front can precede the visible storm by 10–20 km.

4. **Sea breeze / land breeze** — Coastal areas experience regular wind shear at the boundary between land and sea air masses, particularly in the afternoon.

5. **Terrain channelling** — Valleys and passes channel and accelerate wind, creating shear at the edges of the channel.

**Indicators of LLWS on Approach:**
- Unusual airspeed fluctuations during approach (more than ±10 knots)
- Unusual altitude deviations on a stabilized approach
- PIREPs from preceding aircraft reporting airspeed changes
- Rapidly changing METAR winds or SPECI wind reports
- Wind direction split between surface METAR and ATIS

---

**Microburst**

A microburst is an intense, small-scale downdraft produced by a convective storm (thunderstorm or strong shower). The downdraft descends rapidly, strikes the surface, and diverges outward in all directions in a radial burst — hence the name.

**Size and duration** (TC AIM AIR 2.8):
- About 1 NM across at 2,000 feet AGL, spreading 2 to 2½ NM at the surface
- Downdrafts as strong as 6,000 feet per minute
- Surface winds up to 45 knots — a 90-knot shear from one side to the other
- Seldom lasts more than 15 minutes, with the strongest winds for about 2–4 minutes
- Where microbursts start, expect more in the same area — activity can continue for up to an hour

**The Microburst Hazard on Approach**

The reason microbursts are so dangerous is that an aircraft flying through one on approach encounters three distinct phases in rapid succession:

1. **Increasing headwind** — As the aircraft enters the outflow, it encounters an increasing headwind from the diverging outflow air. Airspeed increases; the aircraft rises above the glidepath. Pilots instinctively reduce power.

2. **Downdraft core** — The aircraft passes through the descending core air. The downward air movement pushes the aircraft toward the ground.

3. **Increasing tailwind** — The aircraft exits the far side of the outflow into a tailwind. Airspeed decreases rapidly. The aircraft loses lift just as it is close to the ground — with reduced power (from phase 1) and a sudden airspeed deficit.

The result: a sudden, uncontrolled descent into the ground. This three-phase sequence has been the cause of multiple fatal approach accidents.

**Virga — The Invisible Microburst Indicator**

Virga is precipitation (rain or snow) falling from a cloud base that evaporates before reaching the ground. You see streaks hanging from the cloud base but no rain at the surface. This is particularly hazardous because:
- The evaporating precipitation cools the air dramatically (evaporative cooling)
- This cooling accelerates the downdraft
- The resulting microburst hits the surface with no rain visible to alert pilots

A virga-producing shower below a storm cell is a high-risk microburst indicator. Treat any approach below a virga shower as potentially subject to an invisible microburst.

---

**Recognizing and Avoiding Microbursts**

**Avoidance on the ground:**
- Check weather products for convective activity (TS, CB, heavy showers) near the airport
- Check PIREPS for reports of airspeed fluctuations on approach
- Request a delay if a convective cell is within 10 nm of the airport and moving toward the runway
- Observe the ATIS/automated surface winds for rapid changes — an anemometer showing sudden gusts or direction changes is a LLWS indicator

**Avoidance in the air:**
- On approach, if airspeed increases suddenly by 15+ knots without a commanded change — consider this a LLWS warning; add power and be prepared to go-around
- On approach, if the vertical speed suddenly increases well beyond the stabilized approach rate — add full power and go-around immediately
- Do not attempt to press through a microburst on short final — the energy deficit at the far edge is catastrophic

**Standard go-around cue:** If airspeed deviates more than ±10 knots from target airspeed, or if sink rate becomes uncontrollable on approach, execute a go-around.

---

**Weather Products for LLWS and Microbursts**

- **SIGMET** — Low-level wind shear is a SIGMET criterion (TC AIM MET 6.2)
- **TAF** — The `WS` group, e.g. `WS011/27050KT`, forecasts non-convective shear within 1,500 feet AGL (TC AIM MET 7.3)
- **METAR** — `WS RWY33` reports wind shear within 1,500 feet AGL in the takeoff or approach path; a sudden wind shift or gust increase also hints at a gust front
- **PIREP** — Most current indicator; file one if you encounter airspeed fluctuations on approach
- **Radar** — Convective cells near the airport visible on weather radar are a LLWS/microburst risk

---

## Key Points

- **Wind shear** = abrupt change in wind speed/direction; most hazardous on approach and takeoff; Canadian TAF/METAR `WS` groups cover shear within 1,500 feet AGL
- **Microburst** = intense localized downdraft that spreads out at the surface; about 2–2½ NM across at the surface; seldom lasts more than 15 minutes (TC AIM AIR 2.8)
- Approach through a microburst: **headwind gain → downdraft → sudden tailwind** = catastrophic airspeed and lift loss
- **Virga** (precipitation evaporating before reaching the ground) is a high-risk microburst indicator
- **LLWS indicators**: unexpected airspeed swings >10 knots, unusual glidepath deviations, PIREPs, rapidly changing surface winds
- If airspeed fluctuates ±10 knots unexpectedly on approach → **go-around**; do not press through
- Convective cells and gust fronts near the airport = **delay or divert**; do not attempt approach

---

*End of Lesson MET-012.*
