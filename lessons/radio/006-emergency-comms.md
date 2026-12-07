---
id: ROC-006
topic: radio
order: 6
slug: emergency-comms
title: "Emergency Communications"
duration_min: 20
status: complete
audio: https://media.suprun.workers.dev/ppl/lessons/radio/006-emergency-comms.m4a?v=2
visual: '/visuals/roc006-emergency-comms.html'
sources:
  - ISED RIC-21 §6–7
  - TC AIM COM 1.4.2, 8.6–8.8
  - CARs 602.138, 605.38
  - NAV CANADA VFR Phraseology Guide
questions:
  - id: q1
    prompt: "The radiotelephony distress signal, indicating grave and imminent danger requiring immediate assistance, is:"
    choices:
      A: "PAN PAN, spoken three times"
      B: "SECURITE, spoken three times"
      C: "MAYDAY, spoken three times"
      D: "EMERGENCY, spoken three times"
    answer: C
    explanation: "The spoken word for distress is MAYDAY. The distress call is MAYDAY spoken three times, the words THIS IS, and the call sign of the aircraft in distress spoken three times. Distress has absolute priority over all other transmissions. Source: ISED RIC-21 §6.4–6.7."
  - id: q2
    prompt: "A pilot whose engine is running rough, but who does not yet need immediate assistance, should use:"
    choices:
      A: "MAYDAY"
      B: "PAN PAN"
      C: "SEELONCE FEENEE"
      D: "MAYDAY RELAY"
    answer: B
    explanation: "Urgency — a condition concerning the safety of an aircraft or someone on board that does not require immediate assistance — is signalled by PAN PAN spoken three times. It has priority over all other communications except distress. Upgrade to MAYDAY if things get worse. Source: ISED RIC-21 §6.1, §7.1–7.2."
  - id: q3
    prompt: "A VFR pilot in a control zone (Class D) suffers a two-way radio failure. Under CAR 602.138 the pilot must:"
    choices:
      A: "Continue the flight as planned and land at the destination"
      B: "Leave the airspace by landing at the aerodrome for which the control zone is established, squawk 7600 if equipped, and inform ATC as soon as possible"
      C: "Squawk 7500 and orbit until a light signal is seen"
      D: "Climb to 2,000 feet above the aerodrome and wait for instructions"
    answer: B
    explanation: "For a VFR radio failure in Class B, C or D airspace, CAR 602.138 requires the pilot to leave the airspace — in a control zone, by landing at that aerodrome; otherwise by the shortest route — set the transponder to 7600 if equipped, and inform ATC as soon as possible of the actions taken. Source: CARs 602.138."
  - id: q4
    prompt: "Under CAR 605.38, the ELT required on most Canadian aircraft must transmit:"
    choices:
      A: "On 121.5 MHz only"
      B: "On 406 MHz only"
      C: "Simultaneously on 406 MHz and 121.5 MHz"
      D: "On 126.7 MHz"
    answer: C
    explanation: "CAR 605.38(1) requires aircraft (subject to the exemptions in 605.38(3)) to carry ELTs that transmit simultaneously on 406 MHz and 121.5 MHz. A 406 MHz ELT must be registered with the Canadian Beacon Registry or the appropriate foreign authority. Source: CARs 605.38."
  - id: q5
    prompt: "Which transponder code is used by an aircraft subjected to an act of unlawful interference?"
    choices:
      A: "7700"
      B: "7600"
      C: "7500"
      D: "1200"
    answer: C
    explanation: "Code 7500 is for unlawful interference, and ATC does not assign it unless the pilot asks. Code 7700 alerts ATC to an emergency when you can't make contact immediately; code 7600 indicates a communication failure. Source: TC AIM COM 8.6–8.8."
---

# Lesson ROC-006: Emergency Communications

**Section:** Radio (ROC-A)  
**Lesson number:** 006  
**Estimated time:** 20 minutes  
**Source:** ISED RIC-21 §6–7, TC AIM COM 1.4.2, 8.6–8.8, CARs 602.138, 605.38, NAV CANADA VFR Phraseology Guide

---

## Narration Script

No lesson in this course is more important than this one. Emergency radio procedures exist because people have died from late or unclear calls during an emergency. Everything here — MAYDAY and PAN PAN, radio silence, the emergency transponder codes, the ELT — maps to a moment where the right words can save lives. It is also a large part of the ROC-A material.

---

**Two Levels of Emergency**

RIC-21 classifies emergencies by the degree of danger (§6.1):
- **Distress** — threatened by grave and/or imminent danger, and requiring immediate assistance. Signal: **MAYDAY**.
- **Urgency** — a condition concerning the safety of an aircraft or other vehicle, or of someone on board or within sight, that does not require immediate assistance. Signal: **PAN PAN**.

Priority of messages in the aeronautical service starts with these two: distress first, then urgency, then everything else (RIC-21 §4.1).

---

**Which Frequency?**

Make the first distress or urgency call on the **frequency you are already using**. If you can't establish contact there, repeat it on **121.5 MHz**, or on any other frequency available (RIC-21 §6.3, §7.3). In Canada, 121.5 MHz is available only at control towers and FSSs, during their hours of operation (TC AIM COM 1.4.2).

---

**MAYDAY — Distress**

The **distress call** (RIC-21 §6.7):
1. MAYDAY, MAYDAY, MAYDAY
2. THIS IS
3. Your call sign, three times

The **distress message** follows as soon as possible, with as many of these as you can, in this order (§6.8):
1. MAYDAY
2. Your call sign
3. The nature of the distress and the help you need
4. Your intentions
5. Your position, altitude, airspeed and heading
6. Persons on board, and injuries
7. Any other useful information
8. Your call sign

If you can send the message straight after the call, items 1 and 2 may be left out.

Example, based on RIC-21:

> "MAYDAY, MAYDAY, MAYDAY. This is Piper Foxtrot X-ray Quebec Quebec, Piper Foxtrot X-ray Quebec Quebec, Piper Foxtrot X-ray Quebec Quebec. Struck by lightning, ditching aircraft. Position twenty miles east of Winnipeg, altitude one thousand five hundred feet, airspeed one two five knots, heading two seven zero. One person on board. Piper Foxtrot X-ray Quebec Quebec."

In everyday Canadian practice you'll also hear the shorter form from NAV CANADA's guide: "Mayday mayday mayday, Cessna One-Seven-Two Foxtrot Oscar India Juliet, engine fire, landing in field two miles southwest of Gander, three persons on board, endurance two hours."

Repeat the message until someone answers. Then, as RIC-21 lists: listen for the acknowledgement, keep working the distress traffic, and activate the ELT if you have one and it's appropriate (§6.9–6.10).

**Everyone else:** distress has **absolute priority**. Any station that hears it must stop transmitting anything that could interfere and keep listening (§6.5). After the first call, every distress transmission is preceded by "MAYDAY" spoken once (§6.13).

**Acknowledging:** "MAYDAY, [distressed station's call sign ×3], THIS IS [your call sign ×3], RECEIVED MAYDAY" (§6.14).

**Relaying:** if the station in distress can't send the message, or you've heard a distress message nobody has answered, relay it: "MAYDAY RELAY, MAYDAY RELAY, MAYDAY RELAY, THIS IS [your call sign ×3], MAYDAY [details of the aircraft in distress]" (§6.11, §6.16).

---

**Radio Silence — SEELONCE**

The station in distress, or the station controlling distress traffic, can impose silence on everyone or on one interfering station with **"SEELONCE MAYDAY"**. Another station near the distress may impose silence with **"SEELONCE DISTRESS"**. All transmissions stop, except from those involved in the distress traffic (RIC-21 §6.17).

---

**Cancelling a Distress**

When the distress is over, the station that controlled the distress traffic tells everyone normal working may resume (RIC-21 §6.18):

> "MAYDAY. Hello all stations, hello all stations, hello all stations. This is Winnipeg Tower. Time one six three zero Zulu. Piper Foxtrot X-ray Quebec Quebec. SEELONCE FEENEE. Out."

**SEELONCE FEENEE** means the distress situation has ended. RIC-21 adds that, to make sure search and rescue knows you are no longer in distress, a normal call to the nearest aeronautical station explaining why the distress is cancelled **must** be made.

---

**PAN PAN — Urgency**

The urgency signal is **PAN PAN** spoken three times. It has priority over everything except distress (RIC-21 §7.1–7.2). Use it for situations such as:
- An engine running rough but still producing power
- A passenger who has become seriously ill
- Being lost, or unsure of your position, in deteriorating weather

The **urgency message** (§7.4): PAN PAN ×3; the station addressed, or "ALL STATIONS" ×3; THIS IS; your identification; the nature of the problem; your intentions; your position, level and heading; anything else useful.

RIC-21's example is a lost aircraft:

> "PAN PAN, PAN PAN, PAN PAN. All stations, all stations, all stations. This is Cessna Foxtrot November Juliett India. Lost, request radar check. Position unknown. Airspeed one one two knots. Altitude one thousand fifty feet. Cessna Foxtrot November Juliett India. Over."

Stations that hear PAN PAN must keep listening for at least three minutes (§7.2). When the urgency is over, cancel it with a message to all stations (§7.5).

Don't hesitate to upgrade from PAN PAN to MAYDAY if things get worse.

---

**Emergency Transponder Codes**

| Code | Meaning |
|------|---------|
| **7700** | Emergency |
| **7600** | Communication failure |
| **7500** | Unlawful interference |

- **7700** — if you have an emergency and can't establish contact with ATC immediately, squawk 7700 to alert them; then establish contact as soon as possible and follow ATC's transponder instructions (TC AIM COM 8.6).
- **7600** — radio failure (TC AIM COM 8.7).
- **7500** — unlawful interference; ATC never assigns it unless you ask (TC AIM COM 8.8).

---

**VFR Radio Failure in Class B, C or D Airspace (CAR 602.138)**

If two-way communication with ATC fails while you're VFR in Class B, C or D airspace:
1. **Leave the airspace** — in a control zone, by landing at the aerodrome the control zone serves; anywhere else, by the shortest route
2. **Squawk 7600**, if you have a transponder
3. **Inform ATC as soon as possible** of what you did

Watch the tower for light signals (lesson ROC-007), and remember you can phone the ATS unit once it is safe to do so — the numbers are in the CFS (TC AIM COM 1.7).

---

**Emergency Locator Transmitters (ELTs)**

Under CAR 605.38, most aircraft must carry an ELT that transmits **simultaneously on 406 MHz and 121.5 MHz** (gliders, balloons, ultra-lights, some training flights within 25 NM of the departure aerodrome and a few other cases are exempt). A 406 MHz ELT must be registered with the Canadian Beacon Registry, or the matching foreign authority.

If your ELT goes off by accident, tell the nearest ATS unit straight away so a search isn't launched.

---

## Key Points

- **MAYDAY** = distress (grave and imminent danger, immediate assistance); **PAN PAN** = urgency (no immediate assistance needed)
- Distress call: MAYDAY ×3, THIS IS, call sign ×3 — then the message
- First call on the frequency in use; then 121.5 MHz
- Distress has absolute priority; urgency comes next
- **SEELONCE MAYDAY** imposes silence; **SEELONCE FEENEE** ends it; also call the nearest station to cancel
- Codes: **7700** emergency, **7600** communication failure, **7500** unlawful interference
- VFR radio failure in Class B/C/D: leave the airspace (in a control zone, land), squawk 7600, tell ATC (CAR 602.138)
- ELTs: 406 MHz and 121.5 MHz together (CAR 605.38)

---

*End of Lesson ROC-006.*
