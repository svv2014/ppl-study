---
id: AL-015
topic: air-law
order: 15
slug: transponder-codes
title: "Transponder — Codes, Squawk 7700/7600/7500, Mode C Requirements"
duration_min: 20
status: complete
audio: https://media.suprun.workers.dev/ppl/lessons/air-law/015-transponder-codes.m4a?v=2
visual: /visuals/al015-transponder-codes.html
sources:
  - CAR 601.03
  - CAR 605.35
  - TC AIM COM 7.4, 8.0
  - TP 12880E
questions:
  - id: q1
    prompt: "Mode C on a transponder provides ATC with:"
    choices:
      A: "The aircraft's GPS-derived position"
      B: "The aircraft's pressure altitude, from automatic pressure-altitude reporting equipment"
      C: "The pilot's selected altitude in the autopilot"
      D: "The aircraft's magnetic heading"
    answer: B
    explanation: "Mode C is automatic pressure-altitude reporting. It lets controllers see the aircraft's altitude alongside its radar return and quickly spot potential conflicts. The readout is referenced to standard pressure and corrected by the ground system. CAR 605.35 calls it 'automatic pressure-altitude reporting equipment'. Source: TC AIM COM 8.1; CAR 605.35."
  - id: q2
    prompt: "Under CAR 601.03, which airspace is transponder airspace?"
    choices:
      A: "All Class G airspace below 10,000 ft ASL"
      D: "All Class A, B and C airspace, plus any Class D or E airspace specified as transponder airspace in the Designated Airspace Handbook"
      C: "Only Class B and Class C airspace"
      B: "All controlled airspace, regardless of class or altitude"
    answer: D
    explanation: "CAR 601.03: transponder airspace consists of (a) all Class A, B and C airspace as specified in the Designated Airspace Handbook, and (b) any Class D or E airspace specified as transponder airspace in the Designated Airspace Handbook. This includes all Class E airspace from 10,000 ft ASL up to and including 12,500 ft ASL within radar coverage. CAR 605.35 requires a transponder and automatic pressure-altitude reporting equipment in transponder airspace. Source: CAR 601.03, 605.35; TC AIM COM 8.2."
  - id: q3
    prompt: "You are VFR, climbing through 12,500 ft ASL to cruise at 13,500 ft ASL, and ATC has not assigned you a code. What should you squawk once above 12,500 ft ASL?"
    choices:
      A: "1200"
      B: "1400"
      C: "2000"
      D: "7000"
    answer: B
    explanation: "TC AIM COM 8.4: in VFR flight in low-level airspace, unless otherwise assigned, set Mode A Code 1200 for operation at or below 12,500 ft ASL, or Code 1400 for operation above 12,500 ft ASL. When climbing, keep 1200 until you leave 12,500 ft ASL, then select 1400; when descending, select 1200 on reaching 12,500 ft ASL. Code 2000 is for IFR in high-level airspace; 7000 is not a Canadian VFR code. Source: TC AIM COM 8.4."
  - id: q4
    prompt: "You are flying VFR at 4,500 ft ASL and have not been assigned a transponder code. What code should you squawk?"
    choices:
      A: "1200"
      B: "1000"
      C: "2000"
      D: "7600"
    answer: A
    explanation: "TC AIM COM 8.4: during VFR flight in low-level airspace, use Mode A Code 1200 for operation at or below 12,500 ft ASL, unless otherwise assigned by ATS. Code 1000 is for IFR in low-level airspace with no assigned code (COM 8.3), 2000 is for IFR in high-level airspace (COM 8.2), and 7600 means communication failure. Pilots should also use Mode C when operating in Canadian airspace unless otherwise assigned. Source: TC AIM COM 8.2–8.4."
  - id: q5
    prompt: "When should a pilot squawk 7500?"
    choices:
      A: "When experiencing a communication failure"
      B: "When declaring a general in-flight emergency"
      C: "When the aircraft is subject to an act of unlawful interference"
      D: "When operating in Class A airspace without a clearance"
    answer: C
    explanation: "TC AIM COM 8.8: Canada has adopted SSR code 7500 for use by pilots of aircraft subjected to an act of unlawful interference. ATC does not assign this code unless the pilot informs ATC of an act of unlawful interference in progress. 7700 indicates an emergency (COM 8.6) and 7600 a communication failure (COM 8.7). Source: TC AIM COM 8.6–8.8."
---

# Lesson AL-015: Transponder — Codes, Squawk 7700/7600/7500, Mode C Requirements

**Section:** Air Law  
**Lesson number:** 015  
**Estimated time:** 20 minutes  
**Source:** CAR 601.03, CAR 605.35, TC AIM COM 7.4 and 8.0, TP 12880E

---

## Narration Script

Welcome to Lesson AL-015. This lesson covers the transponder — what it does, where it's required, the codes you set when ATC hasn't given you one, and the three emergency codes every pilot must know without hesitating.

---

### What Is a Transponder?

A transponder is a radio receiver-transmitter that automatically replies when it's interrogated by secondary surveillance radar. The reply carries a four-digit code that lets ATC identify your aircraft on their display and, with Mode C, see your altitude.

The TC AIM puts it simply: transponders substantially increase ATS's ability to detect aircraft, and Mode C lets controllers quickly see where conflicts could occur.

**Mode A** — the identity code. A four-digit octal code: each digit runs from 0 to 7.

**Mode C** — automatic pressure-altitude reporting. Along with the code, the transponder sends your pressure altitude — altitude referenced to the standard setting of 29.92 inches of mercury — from an encoding altimeter or a separate encoder. The ground system corrects it to show your altitude. The TC AIM considers a readout valid if it's within 200 ft of the altitude you report, and invalid if it's off by 300 ft or more.

**Mode S** — a newer mode where each aircraft has its own unique address, so it can be interrogated individually. A Mode S transponder also does everything Modes A and C do.

Source: TC AIM COM 8.1, 8.5.

---

### Where Is a Transponder Required?

Two regulations work together.

**CAR 601.03** defines transponder airspace:

> *Transponder airspace consists of (a) all Class A, B and C airspace as specified in the Designated Airspace Handbook; and (b) any Class D or E airspace specified as transponder airspace in the Designated Airspace Handbook.*

The TC AIM points out that this includes all Class E airspace from 10,000 ft ASL up to and including 12,500 ft ASL within radar coverage.

**CAR 605.35** then says no person shall operate an aircraft, other than a balloon or glider, in transponder airspace unless it is equipped with a transponder and automatic pressure-altitude reporting equipment.

So the answer to "where is Mode C required?" is: **all Class A, B and C airspace, Class E from 10,000 to 12,500 ft ASL within radar coverage, and any other Class D or E airspace the Designated Airspace Handbook names as transponder airspace.**

**If it fails.** If your transponder or Mode C fails in flight where it's required, you may continue to the next aerodrome of intended landing. After that, you may finish your planned flights or go to a maintenance base, in accordance with an ATC clearance (CAR 605.35(2)).

**Flying without one.** ATC can authorize an aircraft without a working transponder or Mode C to enter transponder airspace, if you ask before you enter and safety isn't affected (CAR 605.35(3)). The AIM says to make the request in advance — including if you plan to take off from an airport inside that airspace.

Source: CAR 601.03, 605.35; TC AIM COM 8.2.

---

### Codes to Set When ATC Hasn't Assigned One

**VFR flight — TC AIM COM 8.4:**

- **1200** — at or below 12,500 ft ASL
- **1400** — above 12,500 ft ASL

When climbing, keep 1200 until you leave 12,500 ft ASL, then select 1400. When descending, select 1200 when you reach 12,500 ft ASL. If you have Mode C, have it on when operating in Canadian airspace unless ATS tells you otherwise.

Gliders with a transponder use **1202**.

**IFR flight**, for comparison: **1000** in low-level airspace when no code is assigned, and **2000** in high-level airspace.

When you leave an area where you were given a special code, it's your job to go back to the right VFR code, unless ATS gives you a new one.

**Assigned codes.** When ATC says "squawk 4521", set 4521 and keep Mode C on. Operate the transponder as directed until you get further instructions or land — except in an emergency, a communication failure, or unlawful interference. If ATC tells you radar service is terminated, keep your assigned code; termination isn't an instruction to change codes.

Source: TC AIM COM 8.1–8.4.

---

### The Three Emergency Codes

You must know 7700, 7600, and 7500 instantly.

**7700 — Emergency**

If you're in an emergency and can't immediately establish communication with an ATC unit, set 7700 to alert ATC. After that, establish communication as soon as possible and operate the transponder as ATC directs.

**7600 — Communication failure**

If you lose communication, set 7600 to alert ATC. That doesn't relieve you of following the communication failure procedures for your flight.

**7500 — Unlawful interference**

7500 is for an aircraft subjected to an act of unlawful interference. ATC doesn't assign it. If a controller sees 7500 and isn't sure it's real, they'll ask "confirm squawk seven five zero zero". If you don't answer, they'll take that as confirmation.

**Avoid accidental alarms.** Selecting these codes sets off alarms at ATS. When changing codes, avoid passing through 7500, 7600 or 7700. For example, to go from 1700 to 7100, change to 1100 first, then to 7100. And don't select standby while changing codes — your target disappears from the display.

Source: TC AIM COM 8.1, 8.6, 8.7, 8.8.

---

### Using the Transponder on the Ground and in the Air

**On the ground.** The TC AIM says transponders should be turned on when entering the active runway for departure, and turned off as soon as you exit the runway after landing. At some airports with surface surveillance using multilateration (MLAT), noted in the Canada Air Pilot or the PRO section of the Canada Flight Supplement, you should leave the transponder transmitting at all times on the manoeuvring area. If you haven't been given a code, select 1000 there.

**Ident.** "SQUAWK IDENT" means press the IDENT button. Use IDENT only when an ATS unit asks for it.

**Phraseology to know:**
- **SQUAWK (code)** — set the code in Mode A
- **SQUAWK MODE CHARLIE** — turn on altitude reporting
- **STOP SQUAWK MODE CHARLIE** — turn off altitude reporting
- **SQUAWK STANDBY** — set the transponder to standby
- **RESET TRANSPONDER** — reset and transmit the assigned code

Source: TC AIM COM 7.4, 8.5.

---

## Key Points

- **Mode A** = identity code; **Mode C** = automatic pressure-altitude reporting
- **Transponder airspace (CAR 601.03):** all Class A, B and C, plus Class D or E named in the Designated Airspace Handbook — including Class E from 10,000 to 12,500 ft ASL within radar coverage
- **CAR 605.35:** transponder and Mode C required in transponder airspace (not balloons or gliders)
- **VFR codes:** 1200 at or below 12,500 ft ASL; 1400 above 12,500 ft ASL; gliders 1202
- **IFR codes with no assignment:** 1000 low-level; 2000 high-level
- **7700** = emergency; **7600** = communication failure; **7500** = unlawful interference
- IDENT only when ATS asks
- Transponder on when entering the departure runway; off after exiting the runway — unless the airport's MLAT procedures say otherwise

---

*End of Lesson AL-015.*
