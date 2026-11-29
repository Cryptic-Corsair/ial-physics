import type { SpecSection } from "../notes-types";

/* ═══════════════════════════════════════════════════════════════
   WPH11 · Topic 3 Work, energy and power (statements 17–22)
   The worked-example register — see the Part A header: every
   scenario is a worked example card with the question, the paper,
   the marking points as steps and the answer; the ropes (def
   cards, eq bands, method panels, figures, tables) stay outside.
   Mark scheme wordings and examiner report lines quoted verbatim
   from the papers in research/wph11; no session labels outside
   the cards. This part closes the topic with "The marking rules
   that never change", which sits at the end of the LAST section
   (the doc outro is walked for anchors but never rendered).
   ═══════════════════════════════════════════════════════════════ */

export const SECTIONS_PH01_D: SpecSection[] = [
  {
    spec: "17",
    statement:
      "be able to use the equation for work ΔW = FΔs, including calculations when the force is not along the line of motion",
    title: "Work done",
    blocks: [

      {
        k: "def",
        term: "Work done",
        text: "Work is the energy transferred when a force moves an object. A force can be large and still do no work if its point of application does not move. What matters is the part of the force acting along the displacement."
      },
      {
        k: "eq",
        eq: "ΔW = FΔs cos θ        ΔW = FΔs  (when θ = 0°)",
        note: "The data sheet gives ΔW = FΔs. The cosine form comes from resolving the force first. θ is the angle between the force and the displacement, not simply the angle of a rope or slope to the horizontal."
      },
      {
        k: "p",
        text: "Imagine pulling a crate forwards with a rope that also lifts slightly upwards. The crate moves forwards, not upwards. The forward part of your pull transfers energy through that motion; the upward part does not. Resolving the force makes that distinction visible."
      },
      {
        k: "figure",
        kind: "ph3-work-angle",
        caption: "The displacement is horizontal, so only the horizontal component F cos θ contributes to the work done by the tension."
      },
      {
        k: "h",
        text: "Use the distance that belongs to the force"
      },
      {
        k: "p",
        text: "The displacement in ΔW = FΔs is measured along the object's actual motion. If the force is already along a ramp, use the distance travelled along the ramp. Do not add a cosine just because the ramp is tilted. A different distance enters the gravitational calculation: the vertical height gained."
      },
      {
        k: "figure",
        kind: "ph3-slope-height",
        caption: "Along the slope is L; straight up is Δh. For a slope at angle θ, Δh = L sin θ."
      },
      {
        k: "h",
        text: "Work can be read from a graph"
      },
      {
        k: "p",
        text: "On a force–displacement graph, the area between the force line and the displacement axis gives the work done. A constant force makes a rectangle. If the force changes, the area follows the changing line instead."
      },
      {
        k: "figure",
        kind: "ph3-work-graph",
        caption: "For constant force, the area is a rectangle FΔs. For a changing force, add the area under the curve."
      },
      {
        k: "bullets",
        items: [
          "Force in the direction of motion: work is positive — energy is transferred to the object.",
          "Force against the motion: work done by that force is negative — energy is taken from the object's motion.",
          "Force at 90° to the motion: work done is zero because there is no component along the displacement.",
          "Work is measured in joules: 1 J = 1 N m. A newton is a force; a joule is an energy transfer."
        ]
      },
      {
        k: "worked",
        title: "A box pulled by a rope",
        question:
          "A box is pulled 5 m along the ground by a rope inclined at 40° to the horizontal. The tension in the rope is 30 N. What is the work done on the box?  A 150 J · B 115 J · C 96 J · D 23 J — *WPH11 October 2023, Q10*",
        steps: [
          "Only the component of the tension along the motion does work: ΔW = F cos θ × d.",
          "ΔW = 30 × cos 40° × 5 = **115 J** — option B.",
          "The rejected options are built from the slips — the bare F × d (150 J), the sin version (96 J), and the bare ==force component== 23 N offered as a work.",
        ],
        answer: "B — 115 J",
      },
      {
        k: "worked",
        title: "A cyclist climbing a hill",
        question:
          "A cyclist moves up a slope at a constant speed of 4.0° to the horizontal, exerting a constant force of 150 N oriented along the slope. The cyclist moves a distance of 215 m along the slope, and the mass of the cyclist and bicycle is 90 kg. (a) Show that the work done by the cyclist is about 3 × 10⁴ J. (2) (b) The cyclist does work against gravity and against air resistance. Calculate the work done against air resistance. (4) (c) State one assumption made when calculating the work done against air resistance. (1) — *WPH11 October 2022, Q19*",
        steps: [
          "The force is ==already along== the slope, so (a) ΔW = FΔs = 150 × 215 = **3.2 × 10⁴ J** — no cosine anywhere; the printed scheme's note is *do not allow if cos 4° used in MP1*.",
          "The height gained: Δh = 215 × sin 4.0° = 15.0 m, so the work against gravity = 90 × 9.81 × 15.0 = 1.32 × 10⁴ J — *use of correct trigonometry to calculate Δh* then *use of ΔEgrav = mgΔh*.",
          "Total work = work against gravity + work against air resistance, so the air resistance takes 3.2 × 10⁴ − 1.32 × 10⁴ = **1.9 × 10⁴ J**.",
          "(c) The only significant forces are ==gravity and air resistance== — friction in the bicycle's bearings is negligible. *Examiner's report:* *many students decided that there should be no friction between the cyclist and the road, not realising that that would mean the road was too slippery for the cyclist to make any progress whatsoever.*",
        ],
        answer: "(a) 3.2 × 10⁴ J · (b) 1.9 × 10⁴ J · (c) gravity and air resistance only",
      },
      {
        k: "worked",
        title: "A truck and an escape lane",
        question:
          "A horizontal sand escape lane stops vehicles that lose their brakes. A truck enters the escape lane with kinetic energy of 8.0 × 10⁶ J, and the sand exerts an average resistive force of 3.5 × 10⁵ N on the truck. Calculate the distance the truck moves along the escape lane before stopping. (2) — *WPH11 January 2025, Q13*",
        steps: [
          "The kinetic energy lost = the work done by the resistive force.",
          "Δs = ΔW ÷ F = 8.0 × 10⁶ ÷ 3.5 × 10⁵ ≈ **23 m**.",
          "The same equivalence runs everywhere — the increase in gravitational potential energy of a lifting machine is the work it does ==against== gravity (that is what mgΔh is), and the area under a force–displacement graph is the work done.",
          "*Examiner's report:* *the majority did not pick up on the idea that the change in kinetic energy is equivalent to the work done by the resistive force... Some candidates equated a change in kinetic energy with a change in gravitational potential energy, and did not appreciate that the escape lane is horizontal.*",
        ],
        answer: "≈ 23 m",
      },
    ],
  },
  {
    spec: "18",
    statement: "be able to use the equation Ek = ½mv² for the kinetic energy of a body",
    title: "Kinetic energy",
    blocks: [

      {
        k: "def",
        term: "Kinetic energy",
        text: "Kinetic energy is the energy an object has because it is moving. It depends on two things: how much mass is moving and how fast that mass is moving. The speed is squared, so changing speed has a much bigger effect than changing mass by the same factor."
      },
      {
        k: "eq",
        eq: "Eₖ = ½mv²        v = √(2Eₖ ÷ m)",
        note: "Use mass in kilograms and speed in metres per second; the answer is in joules. The square belongs to the speed, not the mass."
      },
      {
        k: "figure",
        kind: "ph3-kinetic-scaling",
        caption: "For the same mass, doubling the speed makes the kinetic energy four times as large; tripling the speed makes it nine times as large."
      },
      {
        k: "p",
        text: "The equation separates the two effects. Double the mass while keeping the speed fixed and the kinetic energy doubles. Double the speed while keeping the mass fixed and the kinetic energy becomes four times larger. Reverse the calculation by taking a square root: speed is proportional to √Eₖ, not to Eₖ itself."
      },
      {
        k: "note",
        label: "Keep the meaning straight",
        text: "Kinetic energy is a scalar. It has a size but no direction, so words such as forwards or backwards do not belong in the value of Eₖ. The direction of travel matters for velocity and momentum, not for kinetic energy."
      },
    ],
  },
  {
    spec: "19",
    statement:
      "be able to use the equation ΔEgrav = mgΔh for the difference in gravitational potential energy near the Earth's surface",
    title: "Gravitational potential energy",
    blocks: [

      {
        k: "def",
        term: "Gravitational potential energy",
        text: "When an object is raised, energy is transferred to its gravitational potential energy store. Near the Earth's surface, the change depends on the object's mass and the vertical height it gains. It does not depend on the route taken to get there."
      },
      {
        k: "eq",
        eq: "ΔEgrav = mgΔh        Δh = L sin θ  (for a straight slope)",
        note: "Δh is the vertical height change between the start and finish. It is not the length of the path, the length of a ramp, or the distance travelled."
      },
      {
        k: "p",
        text: "Choose a reference level, then compare the final and initial heights. Only the difference matters: lifting the same mass through the same vertical height gives the same change in gravitational potential energy, whether the route is steep, gentle, straight or winding."
      },
      {
        k: "figure",
        kind: "ph3-gravity-path",
        caption: "Different routes between the same two heights give the same ΔEgrav = mgΔh. The longer route does not create a larger gravitational energy change."
      },
      {
        k: "p",
        text: "The equation is valid near the Earth's surface, where g is approximately constant. Use g = 9.81 m s⁻² unless the question tells you otherwise, and keep Δh in metres. If a question gives a sloping distance, use the geometry to find the vertical component before substituting."
      },
      {
        k: "worked",
        title: "A hydroelectric station",
        question:
          "Water flows through straight pipes of length 350 m inclined at 55° to the horizontal from a lake to a generator at a hydroelectric power station. In one minute, each pipe transfers 1700 m³ of water of density 1100 kg m⁻³. (a) Show that the power transferred by the water in each pipe is about 88 MW. (5) (b) The water travels through 4 identical pipes. The total power wasted by the power station is 256 MW. Calculate the efficiency of the power station. (2) — *WPH11 January 2025, Q15*",
        steps: [
          "Mass per minute: m = ρV = 1100 × 1700 = 1.87 × 10⁶ kg — *use of ρ = m/V* is marking point 1.",
          "Vertical drop: Δh = 350 × sin 55° = **287 m** — the vertical height, not the pipe length.",
          "Energy per minute: ΔEgrav = mgΔh = 1.87 × 10⁶ × 9.81 × 287 ≈ 5.3 × 10⁹ J; P = E ÷ t = 5.3 × 10⁹ ÷ 60 ≈ **88 MW** per pipe (87.7 MW unrounded).",
          "(b) Useful output = 4 × 87.7 − 256 = 94.8 MW, so efficiency = 94.8 ÷ 350.8 = **0.27** — the waste comes ==off== the gross, and 88 MW or 4 × 88 MW ==is not== the useful output.",
          "*Examiner's report:* *It was very common for candidates to add the wasted power to the total input power, and it was very common for candidates to use 88 MW or 4 × 88 MW as the useful power output.*",
        ],
        answer: "(a) 87.7 MW ≈ 88 MW · (b) 0.27",
      },
      {
        k: "worked",
        title: "A train on an incline",
        question:
          "A train moves up an inclined track at constant velocity, through a vertical height of 25 m. The mass of the train is 1.7 × 10⁶ kg. (a) Show that the gravitational potential energy gained by the train is about 400 MJ. (2) (b) The train's engine has an output power of 20 MW, and the train takes a time of 35 s to move through the vertical height of 25 m. Calculate the work done by the engine against resistive forces. (3) — *WPH11 June 2024, Q11*",
        steps: [
          "ΔEgrav = mgΔh = 1.7 × 10⁶ × 9.81 × 25 = 4.17 × 10⁸ J — ==rounded to 420 × 10⁶==, not truncated to 410 × 10⁶.",
          "The energy supplied in 35 s: P × t = 20 × 10⁶ × 35 = 7.0 × 10⁸ J.",
          "Work done against resistive forces = 7.0 × 10⁸ − 4.2 × 10⁸ = **2.8 × 10⁸ J** — the constant-speed climb splits the engine's output between the height gain and the resistances.",
          "*Examiner's report:* *A small proportion of candidates truncated their calculated answer from 417 × 10⁶ to 410 × 10⁶ instead of correctly rounding it to 420 × 10⁶.* · to score the second mark, *the answer needed to be given correctly to at least one more significant figure than the 'show that' value given in the question.*",
        ],
        answer: "(a) 4.2 × 10⁸ J · (b) 2.8 × 10⁸ J",
      },
    ],
  },
  {
    spec: "20",
    statement:
      "know, and understand how to apply, the principle of conservation of energy including use of work done, gravitational potential energy and kinetic energy",
    title: "Conservation of energy",
    blocks: [

      {
        k: "def",
        term: "Conservation of energy",
        text: "Energy is never used up or destroyed. It is transferred between stores and sometimes spread into the surroundings. The useful energy may be harder to recover after it has been dissipated, but it is still part of the total."
      },
      {
        k: "eq",
        eq: "total energy before = total energy after",
        note: "For a drop with negligible resistance: loss of gravitational potential energy = gain in kinetic energy. With resistance, some energy is also transferred to thermal stores in the object and its surroundings."
      },
      {
        k: "p",
        text: "Treat conservation as an account. Name the system, identify the stores it starts with, then trace where the energy goes. Do not make energy disappear simply because it is no longer useful for the task."
      },
      {
        k: "figure",
        kind: "ph3-energy-stores",
        caption: "An illustrative 100 J transfer: 70 J ends up as kinetic energy and 30 J is dissipated as thermal energy. The account still totals 100 J."
      },
      {
        k: "h",
        text: "Ideal transfers and real transfers"
      },
      {
        k: "bullets",
        items: [
          "If resistance is negligible, energy can move between the stores named in the question without a dissipated term.",
          "If friction or air resistance acts, include the energy transferred to thermal stores of the object and surroundings.",
          "Compare energies with energies. For a vertical drop from rest, use the height change to find the energy available; do not subtract two speeds and call the result an energy.",
          "State the assumption that allows a term to be ignored. A sentence such as 'work done against resistance is negligible' explains why the ideal equation applies."
        ]
      },
      {
        k: "worked",
        title: "A curved slide",
        question:
          "A child's slide has a vertical height of 1.7 m, and a child of mass 24 kg starts from rest at the top. Resistive forces are ignored. (a)(i) Explain why the equations of motion should not be used to determine the maximum speed of the child. (3) (a)(ii) Determine the maximum speed v of the child. (3) (b) Two slides X and Y have the same height; slide X is longer than slide Y, and the child on Y has a greater mass. Explain how v(X) compares with v(Y). (3) — *WPH11 January 2024, Q14*",
        steps: [
          "(a)(i) The slide's gradient varies, so the acceleration varies — ==the equations of motion require a constant acceleration==, so they are not usable here.",
          "(a)(ii) The energy route instead — all the gravitational potential energy becomes kinetic, so ΔEgrav = 24 × 9.81 × 1.7 = 400 J, and 400 = ½ × 24 × v², so v = √(2 × 9.81 × 1.7) ≈ **5.8 m s⁻¹**. *Do not accept use of equations of motion* — the printed warning.",
          "(b) v = √(2gΔh) contains no mass and no path length — only Δh matters, so ==v(X) = v(Y)== — the same speed for both children.",
          "Do not import drag and friction into an answer when the question says resistive forces are ignored — *some students discussed drag and friction in their answers, despite the question stating that resistive forces should be ignored*.",
        ],
        answer: "(a)(ii) 5.8 m s⁻¹ · (b) equal speeds — only Δh matters",
      },
      {
        k: "worked",
        title: "A bungee jump",
        question:
          "A student bungee-jumps from a bridge on an elastic rope. The student has a mass of 65 kg; the rope has an original length of 17 m and a stiffness of 250 N m⁻¹. The river is reached if the rope stretches to a total length of 35 m. Deduce whether the student reaches the river. (4) — *WPH11 October 2024, Q17*",
        steps: [
          "Energy released by the jump: ΔEgrav = mgΔh = 65 × 9.81 × 35 ≈ 22 300 J — *use of ΔEgrav = mgΔh* is marking point 1.",
          "Energy the rope can store by then: F = kΔx = 250 × 18 = 4500 N, and ΔEel = ½FΔx = ½ × 4500 × 18 = **40 500 J**.",
          "40 500 J > 22 300 J, so ==the student stops short of the river== — the comparison is the final marking point.",
          "The common wrong route — using F = kΔx with the ==weight== to find the equilibrium position — *did score marking point 2* in the printed scheme, but not the comparison.",
        ],
        answer: "no — 40 500 J > 22 300 J, the student stops short",
      },
      {
        k: "worked",
        title: "A skydiver's energy chain",
        question:
          "After jumping from an aeroplane, the skydiver accelerated and then reached a terminal velocity before opening his parachute. Explain how energy conservation applies to the skydiver before the parachute is opened. (4) — *WPH11 June 2025, Q20*",
        steps: [
          "The gravitational potential energy ==decreases throughout== the fall — *Egrav decreases (throughout)* is the first printed point.",
          "While accelerating, the kinetic energy ==increases== — *and work is done against air resistance* at every stage.",
          "At terminal velocity the kinetic energy is constant, so ==all the lost gravitational potential energy is dissipated== — *(due to work done against air resistance)*.",
          "Name the force doing the work and the store the energy lands in — that naming is the marking point. *Examiner's report:* *many responses ended up describing or explaining how the forces on the skydiver varied, rather than explaining how conservation of energy applied. Some candidates just stated the law of conservation of energy, without applying this to the skydiver.*",
        ],
        answer: "Egrav falls throughout · Ek rises, then constant at terminal velocity · dissipated by work done against drag",
      },
      {
        k: "worked",
        title: "A lift and its counterweight",
        question:
          "The diagram shows a lift system for moving people up and down a tall building. There is a counterweight to balance the weight of the lift. An electric motor is used to raise and lower the lift. (a) Explain how the counterweight affects the amount of work required from the electric motor to raise the lift. (2) (b) The electric motor raises the lift through a height of 40.0 m in a time of 30.0 s. Show that the output power of the electric motor is about 12 kW. total mass of lift and people = 2 250 kg, mass of counterweight = 1 300 kg (4) — *WPH11 January 2022, Q12*",
        steps: [
          "(a) As the lift rises, the counterweight ==descends== and transfers its stored gravitational potential energy ==to the lift side== of the system. The printed points are *amount of work from the electric motor is reduced* and *because there is energy transfer between the counterweight and the lift* (or *because the counterweight reduces the force required from the motor*).",
          "(b) Two gravitational energy changes share the same 40.0 m — the lift gains ΔEgrav = 2250 × 9.81 × 40.0 = 8.829 × 10⁵ J while the counterweight loses ΔEgrav = 1300 × 9.81 × 40.0 = 5.101 × 10⁵ J — *use of ΔEgrav = mgΔh* on ==both== masses is the first marking point.",
          "The motor supplies only the ==difference== — ΔW = 8.829 × 10⁵ − 5.101 × 10⁵ = 3.728 × 10⁵ J. *Use of conservation of energy* is the next marking point.",
          "P = W ÷ t = 3.728 × 10⁵ ÷ 30.0 = 1.243 × 10⁴ W ≈ **12 kW** — *use of P = W/t* then the answer. The lift alone would have needed 8.829 × 10⁵ ÷ 30.0 ≈ 29 kW; the counterweight's contribution brings the motor down to ≈ 12 kW.",
          "The alternative printed route works through forces — the motor's force = (m~lift~ − m~cw~)g = (2250 − 1300) × 9.81 = 9319.5 N, then ΔW = FΔx = 9319.5 × 40.0 = 3.728 × 10⁵ J and the same power. The scheme allows *Calculates resultant force*, *use of ΔW = FΔx* and *use of P = W/t*.",
        ],
        answer: "(a) the descending counterweight transfers energy to the lift, so the motor's work is reduced · (b) 12.4 kW ≈ 12 kW",
      },
    ],
  },
  {
    spec: "21",
    statement: "be able to use the equations relating power, time and energy transferred or work done P = E/t and P = W/t",
    title: "Power",
    blocks: [

      {
        k: "def",
        term: "Power",
        text: "Power measures how quickly work is done or energy is transferred. Two machines can transfer exactly the same amount of energy, but the one that does it in less time has the greater power. Power is a rate, not an energy store."
      },
      {
        k: "eq",
        eq: "P = E ÷ t        P = W ÷ t        P = Fv",
        note: "The first two forms give average power over a time interval. P = Fv gives the instantaneous power when the force is along the direction of motion; it follows from W = FΔs and v = Δs ÷ t."
      },
      {
        k: "figure",
        kind: "ph3-power-rate",
        caption: "Both devices transfer 600 J. The device that transfers it in 3 s works at twice the power of the device that takes 6 s."
      },
      {
        k: "p",
        text: "The units make the idea clear: 1 watt = 1 joule per second. A high-power motor is not necessarily transferring more energy overall; it is transferring energy more quickly. To compare two devices fairly, check the energy transferred and the time taken."
      },
      {
        k: "figure",
        kind: "ph3-force-speed",
        caption: "When the driving force stays the same and acts along the motion, doubling the speed doubles the power: P = Fv."
      },
      {
        k: "worked",
        title: "A boat at constant speed",
        question:
          "A motorboat's engine provides a constant horizontal force of 5.5 kN. As the boat's velocity increases the resultant horizontal force decreases until the boat travels at terminal velocity. (a) State what is meant by a resultant force. (1) (b) At a certain time the drag force on the boat is 3.1 kN and the mass of the boat is 7.5 × 10³ kg. Calculate the acceleration of the boat at this time. (2) (c) The terminal velocity of the boat is 4.8 m s⁻¹. Calculate the output power of the engine. (2) — *WPH11 October 2022, Q11*",
        steps: [
          "(a) *The (vector) sum of all forces (acting on an object) or the single force that would have the same effect as all the other forces acting together* — the printed definition.",
          "(b) Two unequal horizontal forces act — ΣF = 5.5 − 3.1 = 2.4 kN, so a = 2400 ÷ 7500 = **0.32 m s⁻²**. Forgetting the second force was the common slip — *it was common for candidates to use an incorrect value for resultant force due to forgetting that two unequal horizontal forces were acting on the boat*.",
          "(c) At terminal velocity the engine's work goes into ==pushing the water aside==, at the rate P = Fv: P = 5500 × 4.8 = **2.6 × 10⁴ W** — the printed scheme allows P = Fv.",
          "Calculating the boat's kinetic energy is the wrong route — the question is about the ==rate of working==, not the stored energy. *Examiner's report:* *many candidates attempted to calculate the kinetic energy of the boat, which is irrelevant.*",
        ],
        answer: "(a) the vector sum of all forces · (b) 0.32 m s⁻² · (c) 2.6 × 10⁴ W",
      },
      {
        k: "worked",
        title: "An exercise machine's display",
        question:
          "The cable of an exercise machine lifts a 150 N weight by 0.25 m on each pull, and the weight returns when the handle is released. A person pulls and releases the handle 90 times in 120 s, and the machine displays an average power of 35 W. Deduce whether the displayed power is consistent with the person's pulls. (3) — *WPH11 October 2023, Q14*",
        steps: [
          "Work per pull: ΔW = FΔs = 150 × 0.25 = 37.5 J — with the ==force given in this question part==, not a force carried over from the earlier part (121 N) with different conditions.",
          "Total work: 90 × 37.5 = 3375 J in 120 s, so P = 3375 ÷ 120 = **28 W** — *use of P = W/t* is the middle mark.",
          "28 W ≠ 35 W, so ==the display is not consistent== — the comparison is the final marking point.",
          "Working ==backwards== from 35 W — to the time, the count, the force or the distance — reaches the same verdict; the printed scheme allows those approaches.",
        ],
        answer: "no — 28 W ≠ 35 W",
      },
      {
        k: "worked",
        title: "A motor lifting a load",
        question:
          "A motor lifts a mass of 50 000 kg through a height of 25 m. The output power of the motor is 700 kW. Which expression gives the time taken for the lift?  A (50 000 × 25) ÷ 700 000 · B (50 000 × 9.81 × 25) ÷ 700 000 · C (50 000 × 25) ÷ 700 · D (50 000 × 9.81 × 25) ÷ 700 — *WPH11 January 2023, Q8*",
        steps: [
          "A time from a power — t = energy ÷ power = mgΔh ÷ P.",
          "The rejected options omit ==g== (A and C) or mishandle the ==kilo-== prefix in the power (D).",
          "t = (50 000 × 9.81 × 25) ÷ 700 000 ≈ **18 s** — option B.",
        ],
        answer: "B — ≈ 18 s",
      },
      {
        k: "worked",
        title: "An escalator's input power",
        question:
          "A person stands on a moving staircase. The staircase increases the gravitational potential energy of the person by 5000 J in a time of 42 s, and the efficiency of the staircase is 0.63. Which expression gives the power input to the staircase in watts?  A 42 ÷ (5000 × 0.63) · B (42 × 0.63) ÷ 5000 · C 5000 ÷ (42 × 0.63) · D (5000 × 0.63) ÷ 42 — *WPH11 October 2024, Q6*",
        steps: [
          "Useful output power = 5000 ÷ 42 ≈ 119 W; efficiency = output ÷ input, so the ==input== power = 5000 ÷ (42 × 0.63) ≈ **190 W** — option C.",
          "The rejected options invert the ratio, or ==multiply== by the efficiency instead of dividing — the scheme's own notes say *the useful output power should not be inverted* (A and B), and for D, *the useful output power should be divided by 0.63*.",
        ],
        answer: "C — ≈ 190 W",
      },
      {
        k: "worked",
        title: "A BMX track",
        question:
          "A person rides a bicycle to the top of a hill with enough speed to leave the ground. Stage A: constant acceleration on a horizontal surface until time T_A. Stage B: constant velocity up a curved ramp until time T_B. Stage C: the bicycle leaves the ground. Explain how the useful power output of the person varies through stages A, B and C. You should consider the energy changes; air resistance is negligible. (6) — *WPH11 October 2025, Q18*",
        steps: [
          "Stage A: with a constant driving force and an increasing v, P = Fv — the useful power output ==increases== as the chemical store transfers energy to kinetic energy faster and faster.",
          "Stage B: constant velocity up the ramp — energy is transferred to gravitational potential energy at a constant rate, P = mgv: ==constant==.",
          "Stage C: airborne, no contact force — the useful power output is ==zero==; nothing is being pushed.",
          "The linkage is what the 6 marks pay for — useful power output = the rate of useful energy transfer, tracked through all three stages.",
        ],
        answer: "A increases · B constant · C zero",
      },
    ],
  },
  {
    spec: "22",
    statement:
      "be able to use the equations efficiency = useful energy output / total energy input and efficiency = useful power output / total power input",
    title: "Efficiency",
    blocks: [

      {
        k: "def",
        term: "Efficiency",
        text: "Efficiency tells us what fraction of the input energy or power becomes the useful output we wanted. A device can transfer a great deal of energy and still be inefficient if much of that input is dissipated into unwanted stores."
      },
      {
        k: "eq",
        eq: "η = useful energy output ÷ total energy input        η = useful power output ÷ total power input",
        note: "Use energy in both places or power in both places. The units cancel, so efficiency is a ratio: a decimal between 0 and 1, or the same value expressed as a percentage."
      },
      {
        k: "p",
        text: "Decide what counts as useful from the purpose of the device. For a lamp, light is useful and heating is mostly wasted. For a motor, the useful output might be mechanical work. The same transfer can be useful in one device and unwanted in another."
      },
      {
        k: "figure",
        kind: "ph3-efficiency-flow",
        caption: "Illustrative energy accounting: 1000 J enters, 700 J is useful and 300 J is dissipated. Efficiency = 700 ÷ 1000 = 0.70 = 70%."
      },
      {
        k: "h",
        text: "Read the ratio before you calculate"
      },
      {
        k: "bullets",
        items: [
          "Efficiency = useful output ÷ total input. The useful quantity goes on top; the full input goes underneath.",
          "Rearrange carefully: total input = useful output ÷ efficiency.",
          "Dissipated energy or power = total input − useful output. It is not the numerator in the efficiency equation.",
          "Efficiency cannot exceed 1 (100%) for a real device. A larger answer signals that the input and output have been mixed up, or that part of the accounting is missing."
        ]
      },
      {
        k: "worked",
        title: "A car's regenerative braking",
        question:
          "The brakes in a car reduce the kinetic energy of the car. In an electric car, some of this energy is transferred to the battery in the car. An electric car of mass 1800 kg moves at a speed of 14 m s⁻¹ up a hill. The driver applies the brakes to bring the car to a stop. During braking, the vertical displacement of the car is 0.76 m and the energy stored in the battery increases by 45 kJ. Calculate the efficiency of using the brakes to charge the battery. (4) — *WPH11 June 2025, Q14*",
        steps: [
          "Kinetic energy lost: ΔEk = ½mv² = ½ × 1800 × 14² = 176 000 J — *use of Ek = ½mv²* is marking point 1.",
          "Height gained while braking: ΔEgrav = 1800 × 9.81 × 0.76 ≈ 13 400 J — the gravitational gain comes ==off the input first==: *use of ΔEgrav = mgΔh* is marking point 2.",
          "The energy available to charge the battery = ΔEk − ΔEgrav = 176 000 − 13 400 = 162 600 J, so the efficiency = 45 000 ÷ 162 600 = **0.28** (the printed scheme allows 28 %).",
          "*Examiner's report:* *it was far less common for students to determine that the total energy input to the battery was the change in kinetic energy minus the change in gravitational potential energy, so only about a quarter of all students managed to gain full credit.*",
        ],
        answer: "0.28 (28 %)",
      },
      {
        k: "table",
        caption: "The calculations and the slip in each",
        head: ["Calculation", "The slip"],
        rows: [
          ["Dissipated power = (1 − efficiency) × total input", "using the output instead of the input"],
          ["Input from output: input = output ÷ efficiency", "multiplying by the efficiency"],
          ["Total input = useful output + waste", "putting the waste in the numerator"],
          ["Four identical pipes: useful output = 4 × one pipe's output − wasted", "treating the gross figure as the useful output"],
          ["Net input = ΔEk − ΔEgrav", "forgetting the height gain"],
          ["Efficiency < 1 always", "an answer over 100% is an accounting error"],
        ],
      },
      { k: "h", text: "The marking rules that never change" },
      {
        k: "p",
        text: "These are the standing rules printed in every WPH11 mark scheme across the series. They apply to every calculation in this unit, so they decide marks in every topic, not just this one.",
      },
      {
        k: "table",
        caption: "The standing calculation rules",
        head: ["Rule", "The mark scheme's wording"],
        rows: [
          ["*Use of* marks", "The correct equation with physically correct values substituted earns the method mark — even with a power-of-ten slip afterwards. Show the substitution, always."],
          ["ecf — error carried forward", "A wrong earlier answer does not sink later parts; the marks are re-marked with your value. Never abandon a part because the last one went wrong."],
          ["Significant figures", "Quote *show that* answers to at least 1 more s.f. than the given value. Carry all digits through; round only on the final line. Rounding, never truncating (417 becomes 420, not 410)."],
          ["Units", "A missing or wrong unit on a final answer normally loses that answer's mark (once per question; never in show-that). Strain has no unit."],
          ["g", "Use 9.81 (9.8 accepted); g = 10 costs one mark, once per paper."],
          ["Deduce questions", "Calculate, compare with the question's value (<, >, =, ≈), and state the conclusion in words. The bare number never earns the final mark."],
          ["Starred (*) questions", "The final marks pay for structure: *coherent and logical structure with linkages and fully sustained lines of reasoning demonstrated throughout* scores the top band; *partially structured with some linkages* scores the middle. Chain the points with so / because / therefore — the lift-scales card in statement 9 (Forces) works one in full."],
          ["Reverse working", "Full credit on 2-mark show-thats; capped at 2 of 3 on 3-mark ones."],
          ["Bald correct answers", "Full marks — except in show-that and extended calculations, where working is the marks."],
        ],
      },
      { k: "h", text: "The examiners' own revision advice" },
      {
        k: "bullets",
        items: [
          "Practise in ==varied contexts== — the reports describe the paper as covering *new or more unfamiliar contexts* (WPH11 June 2022).",
          "Read the command word — *state*, *calculate*, *explain* and *deduce* each need a different kind of answer.",
          "*A 3-mark explanation is likely to need candidates to give 3 different points in their answer* (WPH11 June 2025, Q16).",
          "Leave nothing blank — every correct statement can still earn its mark.",
        ],
      },
    ],
  },
];
