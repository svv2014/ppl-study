---
id: NAV-010
topic: navigation
order: 10
slug: vor-navigation
title: "VOR Navigation"
duration_min: 20
status: complete
audio: https://media.suprun.workers.dev/ppl/lessons/navigation/010-vor-navigation.m4a?v=2
visual: /visuals/nav010-vor-navigation.html
sources:
  - TP 12880E
  - TC AIM COM 4.5
questions:
  - id: q1
    prompt: "What does the TO/FROM flag on a VOR indicator show when it reads 'TO'?"
    choices:
      A: "The selected radial is behind the aircraft"
      B: "Flying the selected OBS course will take the aircraft toward the VOR station"
      C: "The aircraft is currently over the VOR station"
      D: "The VOR station is transmitting a valid signal"
    answer: B
    explanation: "A 'TO' flag means the selected OBS course, if flown, would take the aircraft toward the VOR station. A 'FROM' flag means flying the selected course would take the aircraft away from the VOR. Neither indicates whether the CDI is deflected left or right — the pilot must use both the CDI and the TO/FROM flag together to determine corrective action. Source: TP 1102 (Flight Training Manual)."
  - id: q2
    prompt: "An aircraft is tracking inbound on the 270° radial of a VOR (i.e., flying toward the VOR from the west). The CDI deflects to the right. What correction should the pilot make?"
    choices:
      A: "Turn left to intercept the radial"
      B: "Turn right to intercept the radial"
      C: "Fly a lower altitude to intercept"
      D: "No correction — the CDI always deflects right on inbound tracks"
    answer: B
    explanation: "When tracking inbound on a radial with a TO flag, CDI deflection indicates the course is to that side of the aircraft. CDI deflects to the right = the course is to the right = turn right. This is the standard 'fly toward the needle' rule. On inbound tracks with a TO flag, the needle indicates the direction to turn. Source: TP 1102 (Flight Training Manual)."
  - id: q3
    prompt: "Why does VOR reception range increase with altitude?"
    choices:
      A: "VOR transmitters increase power at higher altitudes"
      B: "VOR signals travel in straight lines and are limited by line-of-sight to the horizon"
      C: "VOR signals are reflected off the ionosphere at high altitudes"
      D: "Magnetic variation has less effect at higher altitudes"
    answer: B
    explanation: "Canadian VORs operate in the VHF band, 112.0–117.95 MHz. VHF radio waves travel in straight lines and do not follow the Earth's curvature, so reception is limited by line of sight — the higher the aircraft, the greater the range. The TC AIM gives about 50 NM at 1,500 feet AGL, and 150 NM or more above 30,000 feet. Source: TC AIM COM 4.5."
  - id: q4
    prompt: "How do you identify a VOR station to confirm you are receiving the correct signal?"
    choices:
      A: "By reading the station name printed on the cockpit receiver display"
      B: "By tuning to the VOR frequency and listening to or decoding the Morse code identifier"
      C: "By verifying the VOR symbol on the GPS moving map"
      D: "By confirming the CDI centres on the expected radial"
    answer: B
    explanation: "A VOR is identified by a three-letter location indicator keyed in Morse code at regular intervals on the VOR frequency. The pilot listens to the identifier and confirms it matches the one printed on the chart. If you can't hear the correct identifier, don't use the VOR for navigation. Source: TC AIM COM 4.5."
  - id: q5
    prompt: "To obtain a precise position fix using two VOR stations, a pilot should:"
    choices:
      A: "Fly toward the first VOR until station passage, then track the second VOR outbound"
      B: "Tune each VOR, centre the CDI with a FROM flag displayed, read the OBS for each, and plot both radials on the chart — the intersection is the aircraft's position"
      C: "Average the two OBS readings and apply the result to the nearest chart feature"
      D: "Use the TO/FROM flags from both VORs to determine which quadrant the aircraft is in"
    answer: B
    explanation: "A position fix by cross-bearing requires tuning each VOR in turn, rotating the OBS until the CDI centres with a FROM flag, and reading the OBS — that value is the radial from that station. Plotting both radials on the VNC gives a precise fix at their intersection. This technique provides a reliable position confirmation independent of visual ground contact. Source: TP 1102 (Flight Training Manual)."
---

# Lesson NAV-010: VOR Navigation

**Section:** Navigation  
**Lesson number:** 010  
**Estimated time:** 20 minutes  
**Source:** TC AIM COM 4.5–4.7, TP 1102 (Flight Training Manual)

---

## Narration Script

Welcome to Lesson NAV-010. Until GPS became widespread, VHF Omnidirectional Range — VOR — was the backbone of en route navigation in Canada and across the world. Many Canadian VOR stations remain in service, they appear on VNC charts, and they are still tested on the PPL written exam. More importantly, VOR is reliable, accurate, and independent of satellites — making it a valuable backup even in the GPS era.

---

**What is a VOR?**

A VOR — VHF Omnidirectional Range — is a ground-based radio navigation station. In Canada, VORs operate on channels between **112.0 and 117.95 MHz**, spaced 0.05 MHz apart (TC AIM COM 4.5). The station simultaneously broadcasts two signals: one reference signal that is constant in all directions, and a rotating directional signal. The phase difference between the two signals at any point in space corresponds to the magnetic bearing from the VOR station to that point. This bearing is called a **radial**.

A VOR provides 360 usable radials, numbered 001° through 360°, measured in degrees magnetic from the station outward. The TC AIM gives the accuracy of published radials as ±3° (COM 4.5). The 090° radial points due east from the station; the 270° radial points due west. Radials are always described as being FROM the station.

---

**VOR on the VNC Chart**

On a VFR Navigation Chart, a VOR station is shown as a compass-rose circle — a six-pointed or eight-pointed shape with a dot in the centre. The frequency, identifier (three letters), and Morse code for the identifier are printed alongside the symbol.

Some VORs are combined with Distance Measuring Equipment (DME) — shown on charts as VOR/DME. Some are combined with TACAN (Tactical Air Navigation) for military use — shown as VORTAC. For VFR flight planning, treat all of these the same way; the VOR component works identically.

---

**The VOR Receiver in the Cockpit**

The cockpit VOR receiver has four main elements:

**1. Frequency selector** — sets the VOR frequency (e.g., 114.5 MHz). You tune the frequency to the desired VOR. Always verify the Morse code identifier after tuning to confirm you have the right station.

**2. OBS — Omni Bearing Selector** — a rotatable knob that lets you select a course. Turn it to the number you want to track or intercept. The OBS selects which radial (or its reciprocal) you want displayed on the CDI.

**3. CDI — Course Deviation Indicator** — a needle that moves left or right. When centred, the aircraft is on the selected course. When deflected, the course is to the side the needle points. Each dot on a typical VOR indicator is about 2°, so full-scale deflection means you are about 10° or more off the selected course.

**4. TO/FROM flag** — shows whether the selected OBS course will take you toward (TO) or away from (FROM) the station.

---

**Radials, Courses, and Bearings**

These terms are used precisely in VOR navigation:

- A **radial** is defined as a direction FROM the VOR: "the aircraft is on the 090° radial" means the aircraft is due east of the station.
- A **course** is the direction you intend to fly. If you want to fly toward the VOR from the east, your course is 270° inbound. The OBS would be set to 270°, and the flag would read TO.
- When tracking outbound (flying away from the VOR), you set the OBS to the outbound course, and the flag reads FROM.

---

**Intercepting and Tracking a Radial**

To track inbound to a VOR on a specific radial:

1. Tune and identify the VOR
2. Set the OBS to the inbound course (the reciprocal of the radial you want to track; e.g., to track the 090° radial inbound, set OBS to 270°)
3. Confirm TO flag
4. Fly toward the needle — if CDI deflects right, turn right; if left, turn left
5. When centred, maintain the heading that keeps the CDI centred

To track outbound from a VOR on a specific radial:

1. Set OBS to the desired outbound course (same as the radial number: e.g., 090° to track outbound on the 090° radial)
2. Confirm FROM flag
3. Fly toward the needle — same principle

---

**Determining Position Using VOR**

You can determine your position with a single VOR by identifying which radial you're on:
1. Tune and identify the VOR
2. Centre the CDI with the OBS while FROM shows on the flag
3. The OBS reading is your radial — your position is somewhere along that line, at that bearing from the station

For a more precise position fix, use two VOR stations and plot both radials on the chart — your position is where the two radials intersect. This is called a **position fix by cross-bearing**.

---

**VOR Coverage and Range**

VOR signals are line-of-sight — they travel in straight lines and cannot follow the Earth's curve. Coverage increases with altitude. The TC AIM (COM 4.5) gives these figures:

- At 1,500 feet AGL, reception is about 50 NM (less where terrain blocks the signal)
- Above 30,000 feet, aircraft normally receive VORs at 150 NM or more

Below a certain altitude, you may be in the cone of silence directly above the station and briefly lose the signal. This is normal when passing over a VOR.

At low level, especially in hilly terrain, you may lose a VOR well inside these distances.

---

**Identifying the VOR**

This step is critical and must not be skipped. Every VOR transmits a three-letter Morse code identifier on its frequency at regular intervals (TC AIM COM 4.5). Before using any VOR indication for navigation, confirm:

1. The Morse identifier you hear matches the three-letter code on the chart
2. The identifier is actually present — if you can't hear it, don't use the station

Most modern aircraft have audio panels that can route the VOR audio to a headset. Simply listen and compare the dits and dahs to the code on the chart.

---

**VOR Limitations**

- **Line of sight** — low-level flying limits range significantly
- **Cone of silence** — brief signal loss directly over the station
- **Bends and scalloping** — mountainous terrain can cause the signal to bend, producing false indications; this is more common in western Canada
- **CDI sensitivity** — a small OBS error produces large apparent displacement when close to the station; track with more heading corrections when close in
- **No altitude information** — VOR tells you direction, not height; terrain clearance is still your responsibility

---

**Checking the VOR Receiver**

The TC AIM (COM 4.5.1 and 4.5.2) describes two simple checks:

- **Dual receivers:** tune both to the same VOR. A difference of more than 4° means one receiver may be out of tolerance.
- **Airborne check:** fly over a landmark on a published radial. Equipment that is off by more than ±6° should not be used for IFR navigation.

---

**NDB and DME**

Two other ground-based aids appear on your chart. An **NDB** (non-directional beacon) transmits in the LF/MF band in all directions; an ADF in the aircraft points to it (TC AIM COM 4.6). **DME** (distance measuring equipment), collocated with most Canadian VORs, gives your distance from the station — measured in a straight line from the aircraft, so it is slant range, not ground distance (TC AIM COM 4.7).

---

## Quick Reference: VOR Navigation

| Component | Function |
|-----------|----------|
| OBS | Selects the course to display on CDI |
| CDI | Shows left/right deviation from selected course |
| TO flag | Flying OBS course will take you toward the station |
| FROM flag | Flying OBS course will take you away from the station |
| Radial | Direction FROM station; 001°–360° magnetic |

**Track toward VOR:** Set OBS to inbound course; confirm TO; fly toward needle  
**Track from VOR:** Set OBS to outbound course; confirm FROM; fly toward needle  
**Position fix:** Centre CDI with FROM flag; read OBS = your radial from the station

**VOR identification:** Always confirm Morse code identifier before use

**Range (approximate):**

| Altitude | Approx. VOR Range (TC AIM COM 4.5) |
|-------------|-------------------|
| 1,500 ft AGL | about 50 NM |
| Above 30,000 ft | 150 NM or more |

---

*End of Lesson NAV-010.*
