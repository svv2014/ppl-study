---
id: NAV-003
topic: navigation
order: 3
slug: true-magnetic-compass
title: "True vs Magnetic vs Compass Heading"
duration_min: 20
status: complete
audio: https://media.suprun.workers.dev/ppl/lessons/navigation/003-true-magnetic-compass.m4a?v=2
visual: /visuals/nav003-true-magnetic-compass.html
sources:
  - TP 12880E
  - CARs 602.34
  - TC AIM RAC 2.2.1
  - VNC Chart Legend
questions:
  - id: q1
    prompt: "An aircraft is flying in Ontario where the magnetic variation is 10°W. The true track measured from the VNC is 270°. What is the magnetic heading (ignoring deviation)?"
    choices:
      A: "260°"
      B: "270°"
      C: "280°"
      D: "290°"
    answer: C
    explanation: "With westerly variation, you ADD the variation to true to get magnetic: 270° + 10° = 280°. The TVMDC mnemonic: True Variation Magnetic Deviation Compass. Westerly variation is added when converting True to Magnetic. Source: TP 1102 (Flight Training Manual)."
  - id: q2
    prompt: "On a VNC, dashed magenta/purple lines running roughly north-south across the chart are called:"
    choices:
      A: "Isohypse lines"
      B: "Isogonic lines"
      C: "Isobaric lines"
      D: "Agonic lines"
    answer: B
    explanation: "Isogonic lines connect points of equal magnetic variation on a chart. The agonic line is the specific isogonic line where variation is 0°. Isohypse lines show equal altitude (contours), and isobaric lines show equal pressure on weather charts. Source: VNC Chart Legend, TP 1102 (Flight Training Manual)."
  - id: q3
    prompt: "The aircraft's deviation for a magnetic heading of 360° is 3°E. To fly a magnetic heading of 360°, what compass heading should the pilot steer?"
    choices:
      A: "357°"
      B: "360°"
      C: "363°"
      D: "354°"
    answer: A
    explanation: "Deviation is applied last, with the same rule as variation: East is least, West is best. Easterly deviation is subtracted from the magnetic heading: 360° − 3° = 357° compass. Source: TP 1102 (Flight Training Manual)."
  - id: q4
    prompt: "In western Canada, the isogonic line nearest your route reads 20°E. Ignoring wind, a true track of 090° gives a magnetic track of:"
    choices:
      A: "070°"
      B: "090°"
      C: "110°"
      D: "080°"
    answer: A
    explanation: "With easterly variation, you SUBTRACT the variation from true to get magnetic: 090° − 20° = 070°. Easterly variation means magnetic north is east of true north, so magnetic directions are numerically less than true ones. Source: TP 1102 (Flight Training Manual), VNC Chart Legend."
  - id: q5
    prompt: "A pilot wants to fly a magnetic heading of 090°. The aircraft's deviation for this heading is 2°W. What compass heading should the pilot steer?"
    choices:
      A: "086°"
      B: "088°"
      C: "090°"
      D: "092°"
    answer: D
    explanation: "Westerly deviation is added, just like westerly variation: Compass = 090° + 2° = 092°. The rule for both corrections is the same — West is best (add), East is least (subtract). Source: TP 1102 (Flight Training Manual)."
---

# Lesson NAV-003: True vs Magnetic vs Compass Heading

**Section:** Navigation  
**Lesson number:** 003  
**Estimated time:** 20 minutes  
**Source:** TP 1102 (Flight Training Manual), CARs 602.34, TC AIM RAC 2.2.1, VNC Chart Legend

---

## Narration Script

Welcome to Lesson NAV-003. This lesson answers a question every student pilot eventually asks: why doesn't the compass point to the actual North Pole? The answer lies in magnetic variation — and once you understand it, along with its companion concept, compass deviation, you'll have everything you need to convert a heading from the chart to what you actually fly on the cockpit compass.

---

**True North vs. Magnetic North**

When you draw a line on a VFR Navigation Chart and measure its direction with a plotter, you get a **True heading** — an angle measured from **True North**, the geographic North Pole. The lines of longitude on a chart converge at True North. It is a fixed point on the Earth's axis of rotation.

Your compass, however, does not point at True North. It lines up with the Earth's magnetic field, which points toward the **Magnetic North Pole**. That pole is not fixed — it moves every year — which is why the variation printed on charts changes slowly over time.

The angular difference between True North and Magnetic North at any given location is called **magnetic variation** — sometimes also called magnetic declination. This difference is expressed in degrees East or West.

---

**The Three Heading Types**

Understanding the difference between True, Magnetic, and Compass headings is fundamental to all VFR navigation:

**True Heading** — measured from True North (geographic North Pole). This is what you measure on the chart with your plotter.

**Magnetic Heading** — measured from Magnetic North. This is what you get after applying variation to the true heading.

**Compass Heading** — what the cockpit compass actually indicates. This accounts for the aircraft's own magnetic interference (deviation).

The conversion chain is: **True → (variation) → Magnetic → (deviation) → Compass**

---

**Westerly vs. Easterly Variation**

If Magnetic North lies to the **west** of True North (as seen from your position), the variation is **westerly**. If Magnetic North lies to the **east** of True North, the variation is **easterly**.

In Canada, the variation changes a lot across the country. In eastern Canada it is westerly; in western Canada it is easterly. Somewhere in between, it passes through zero — the line of zero variation is called the **agonic line**. East of the agonic line, variation is westerly. West of it, variation is easterly.

Never use a remembered value: always read the variation for your route from the isogonic lines on a current chart.

---

**Isogonic Lines on VNC Charts**

On your VFR Navigation Chart, magnetic variation is shown by **isogonic lines** — dashed magenta or purple lines that run roughly north-south across the chart. Each isogonic line is labelled with its variation value, such as "15°W" or "10°E."

When planning a cross-country flight, note which isogonic line is closest to your route — or interpolate between two lines if your route falls between them. This gives you the variation to apply.

---

**Applying Variation: The TVMDC Mnemonic**

The conversion from True heading to what you fly on the compass uses a sequence of corrections. A classic mnemonic to remember the order and direction is:

**TVMDC — True, Variation, Magnetic, Deviation, Compass**

Or some pilots say: **"True Virgins Make Dull Companions"** or **"Timid Virgins Make Dull Companions."**

The key rule for variation:

- **Westerly variation: ADD to True → get Magnetic**
- **Easterly variation: SUBTRACT from True → get Magnetic**

A memory trick: **"West is Best"** — add westerly variation. **"East is Least"** — subtract easterly variation.

---

**Worked Example 1 — Eastern Canada, 15°W Variation**

You measure a true track of 090° on the VNC. The isogonic line shows 15°W variation.

- True heading: 090°
- Variation: 15°W → ADD
- Magnetic heading: 090° + 15° = **105°**

So even though your chart course is due east (090°), your compass must be pointed to 105° to actually fly true east, because the compass needle is pulled 15° to the west.

---

**Worked Example 2 — Western Canada, 20°E Variation**

You measure a true track of 180° (due south). Variation is 20°E.

- True heading: 180°
- Variation: 20°E → SUBTRACT
- Magnetic heading: 180° − 20° = **160°**

Compass deviation is applied after this step, which we cover next.

---

**Compass Deviation**

Even after applying variation, your compass may still be slightly off — this time because of magnetic fields generated by the aircraft itself. The aircraft's engine, electrical system, wiring, and metal structure all create small magnetic fields that interfere with the compass.

This error is called **compass deviation**. Unlike variation, which is a property of the Earth, deviation varies with the heading you're flying and is unique to each individual aircraft.

Deviation is recorded on a **deviation card** — a small laminated card usually mounted on the instrument panel near the compass. It typically looks like a table showing magnetic headings in increments (e.g., 000°, 030°, 060°, 090°, etc.) with a correction in degrees East or West to apply.

---

**Applying Deviation**

Exactly the same directional rule applies as for variation:

- **Westerly deviation: ADD** to Magnetic → get Compass
- **Easterly deviation: SUBTRACT** from Magnetic → get Compass

So the full TVMDC chain is:

1. Start with **True** heading (from chart)
2. Apply **Variation** (+ for West, − for East) → **Magnetic** heading
3. Apply **Deviation** (+ for West, − for East) → **Compass** heading

One rule covers both steps: West is best, East is least.

That final Compass heading is what you steer on the cockpit compass.

---

**Worked Example 3 — Full Chain**

True track from VNC: 045°  
Variation: 15°W  
Deviation for this heading: 2°E (from deviation card)

- True: 045°
- + 15° (West variation): Magnetic = 060°
- − 2° (East deviation): Compass = **058°**

---

**Northern Domestic Airspace — True Tracks**

Close to the magnetic pole the compass becomes unreliable, because the horizontal part of the Earth's magnetic field gets weak. For that reason, in Canada's Northern Domestic Airspace, tracks and cruising altitudes are based on **true** track instead of magnetic track (CARs 602.34(1)(b), TC AIM RAC 2.2.1). In the Southern Domestic Airspace, where most training happens, magnetic track is used.

---

**Why This Matters**

If you simply flew the true heading from the chart without correction, you could be off by 15° or more. Over a 100 NM leg, that translates to roughly 26 NM of lateral error — more than enough to miss an airport, enter wrong airspace, or become completely lost.

For the Transport Canada PPL written exam, you will likely be asked to apply variation and deviation in a straightforward problem. Know the mnemonic, know which way to add or subtract, and practice a few examples until it becomes automatic.

---

## Quick Reference: True, Magnetic, and Compass Headings

| Concept | Definition | Direction Rule |
|---------|-----------|----------------|
| Magnetic Variation | Angle between True North and Magnetic North | West: add (+); East: subtract (−) when converting T→M |
| Isogonic line | Line of equal variation on a chart | Labelled in degrees E or W on VNC |
| Agonic line | Line of zero variation | West variation east of it; East variation west of it |
| Compass Deviation | Error from aircraft's own magnetic field | West: add (+); East: subtract (−) when converting M→C |
| Deviation card | Mounted in cockpit; lists corrections by heading | Specific to each aircraft |

**Variation in Canada:**

| Region | Variation |
|--------|-----------|
| Eastern Canada | Westerly — add to true |
| Western Canada | Easterly — subtract from true |
| Northern Domestic Airspace | True tracks are used (CARs 602.34) |
| Any route | Read the value from the isogonic lines on a current chart |

---

*End of Lesson NAV-003.*
