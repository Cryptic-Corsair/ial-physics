"use client";

/* Topic 3 diagrams: original SVG teaching figures for work, energy,
   power and efficiency. Kept in their own module so the new artwork
   is only pulled into the notes reader when a note uses it. */

const INK = "var(--color-ink)";
const SOFT = "var(--color-ink-soft)";
const FAINT = "color-mix(in oklab, var(--color-ink) 24%, transparent)";
const PAPER = "var(--color-paper)";

function Arrow({ id }: { id: string }) {
  return (
    <defs>
      <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 0 L10 5 L0 10 z" fill={INK} />
      </marker>
    </defs>
  );
}

export function FigPh3WorkAngle({ accent = "#339AF0" }: { accent?: string }) {
  return (
    <svg viewBox="0 0 720 310" className="w-full" role="img" aria-label="A box moves horizontally while a rope pulls at an angle. The horizontal force component F cos theta is parallel to the displacement; the vertical component is perpendicular to it.">
      <title>Only the force component along the displacement does work</title>
      <Arrow id="ph3-wa" />
      <line x1="54" y1="245" x2="660" y2="245" stroke={INK} strokeWidth="2.3" />
      <rect x="218" y="178" width="112" height="65" rx="9" fill={PAPER} stroke={INK} strokeWidth="2.5" />
      <circle cx="242" cy="247" r="5" fill={SOFT} /><circle cx="306" cy="247" r="5" fill={SOFT} />
      <line x1="274" y1="190" x2="470" y2="74" stroke={accent} strokeWidth="3.6" markerEnd="url(#ph3-wa)" />
      <line x1="274" y1="190" x2="470" y2="190" stroke={INK} strokeWidth="3" markerEnd="url(#ph3-wa)" />
      <line x1="470" y1="190" x2="470" y2="74" stroke={SOFT} strokeWidth="2.2" strokeDasharray="6 6" markerEnd="url(#ph3-wa)" />
      <path d="M 321 190 A 47 47 0 0 0 314 166" fill="none" stroke={accent} strokeWidth="2.2" />
      <text x="334" y="169" fill={accent} fontSize="15" fontWeight="700">θ</text>
      <text x="405" y="96" fill={accent} fontSize="16" fontWeight="700">F</text>
      <text x="380" y="218" fill={INK} fontSize="14" fontWeight="700">F cos θ</text>
      <text x="484" y="132" fill={SOFT} fontSize="13" fontWeight="700">F sin θ</text>
      <line x1="354" y1="275" x2="570" y2="275" stroke={accent} strokeWidth="2.8" markerEnd="url(#ph3-wa)" />
      <text x="459" y="298" fill={INK} fontSize="13" fontWeight="700" textAnchor="middle">displacement, Δs</text>
      <text x="274" y="216" fill={SOFT} fontSize="12" textAnchor="middle">box</text>
      <text x="76" y="55" fill={INK} fontSize="14" fontWeight="700">The rope pulls diagonally…</text>
      <text x="76" y="77" fill={SOFT} fontSize="12.5">…but the box only moves horizontally.</text>
      <text x="76" y="105" fill={accent} fontSize="13" fontWeight="700">Work uses the parallel component.</text>
    </svg>
  );
}

export function FigPh3WorkGraph({ accent = "#339AF0" }: { accent?: string }) {
  return (
    <svg viewBox="0 0 780 330" className="w-full" role="img" aria-label="Two force displacement graphs. Constant force gives a rectangular area F times displacement; increasing force gives the area under the force displacement curve.">
      <title>Work is the area under a force–displacement graph</title>
      <Arrow id="ph3-wg" />
      <g>
        <line x1="62" y1="250" x2="350" y2="250" stroke={INK} strokeWidth="2.4" markerEnd="url(#ph3-wg)" />
        <line x1="62" y1="250" x2="62" y2="48" stroke={INK} strokeWidth="2.4" markerEnd="url(#ph3-wg)" />
        <rect x="63" y="116" width="238" height="133" fill={accent} opacity=".16" />
        <line x1="63" y1="116" x2="302" y2="116" stroke={accent} strokeWidth="3.2" />
        <line x1="302" y1="116" x2="302" y2="250" stroke={FAINT} strokeDasharray="5 6" strokeWidth="1.7" />
        <text x="45" y="48" fill={INK} fontSize="14" fontWeight="700">F</text>
        <text x="332" y="272" fill={INK} fontSize="13" fontWeight="700" textAnchor="end">Δs</text>
        <text x="182" y="185" fill={accent} fontSize="17" fontWeight="800" textAnchor="middle">area = FΔs</text>
        <text x="180" y="302" fill={SOFT} fontSize="13" fontWeight="700" textAnchor="middle">Constant force</text>
      </g>
      <g>
        <line x1="428" y1="250" x2="720" y2="250" stroke={INK} strokeWidth="2.4" markerEnd="url(#ph3-wg)" />
        <line x1="428" y1="250" x2="428" y2="48" stroke={INK} strokeWidth="2.4" markerEnd="url(#ph3-wg)" />
        <path d="M 429 250 C 490 238 535 206 575 164 S 657 94 690 66 L 690 250 Z" fill={accent} opacity=".16" />
        <path d="M 429 250 C 490 238 535 206 575 164 S 657 94 690 66" fill="none" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
        <text x="412" y="48" fill={INK} fontSize="14" fontWeight="700">F</text>
        <text x="704" y="272" fill={INK} fontSize="13" fontWeight="700" textAnchor="end">Δs</text>
        <text x="567" y="208" fill={accent} fontSize="16" fontWeight="800" textAnchor="middle">work = area</text>
        <text x="574" y="302" fill={SOFT} fontSize="13" fontWeight="700" textAnchor="middle">Changing force</text>
      </g>
    </svg>
  );
}

export function FigPh3SlopeHeight({ accent = "#339AF0" }: { accent?: string }) {
  return (
    <svg viewBox="0 0 720 330" className="w-full" role="img" aria-label="A ramp forms a right triangle. The distance travelled along the slope is L, the vertical rise is delta h, and the slope angle is theta.">
      <title>Distance along a slope and vertical height are different quantities</title>
      <Arrow id="ph3-sh" />
      <path d="M 88 260 L 574 260 L 574 91 Z" fill="color-mix(in oklab, var(--color-ink) 5%, transparent)" stroke={FAINT} strokeWidth="1.8" />
      <line x1="88" y1="260" x2="574" y2="91" stroke={accent} strokeWidth="4" strokeLinecap="round" />
      <rect x="298" y="172" width="62" height="36" rx="6" transform="rotate(-19 329 190)" fill={PAPER} stroke={INK} strokeWidth="2" />
      <line x1="108" y1="247" x2="548" y2="94" stroke={accent} strokeWidth="2.2" markerEnd="url(#ph3-sh)" />
      <text x="324" y="147" fill={accent} fontSize="16" fontWeight="800" textAnchor="middle">L (slope distance)</text>
      <line x1="604" y1="260" x2="604" y2="91" stroke={INK} strokeWidth="2.2" markerStart="url(#ph3-sh)" markerEnd="url(#ph3-sh)" />
      <line x1="574" y1="91" x2="620" y2="91" stroke={FAINT} strokeDasharray="4 5" strokeWidth="1.5" />
      <line x1="574" y1="260" x2="620" y2="260" stroke={FAINT} strokeDasharray="4 5" strokeWidth="1.5" />
      <text x="626" y="180" fill={INK} fontSize="15" fontWeight="800">Δh</text>
      <path d="M 145 260 A 56 56 0 0 0 141 241" fill="none" stroke={accent} strokeWidth="2.3" />
      <text x="159" y="247" fill={accent} fontSize="15" fontWeight="800">θ</text>
      <text x="310" y="292" fill={SOFT} fontSize="13" fontWeight="700" textAnchor="middle">horizontal ground</text>
      <text x="88" y="40" fill={INK} fontSize="14" fontWeight="700">Two distances, two different jobs</text>
      <text x="88" y="63" fill={SOFT} fontSize="12.5">Work by a force along the ramp uses L; gravitational energy uses Δh.</text>
      <text x="88" y="315" fill={accent} fontSize="13" fontWeight="800">Δh = L sin θ</text>
    </svg>
  );
}

export function FigPh3KineticScaling({ accent = "#339AF0" }: { accent?: string }) {
  const bars = [
    { x: 120, h: 20, speed: "v", energy: "1 unit" },
    { x: 310, h: 80, speed: "2v", energy: "4 units" },
    { x: 500, h: 180, speed: "3v", energy: "9 units" },
  ];
  return (
    <svg viewBox="0 0 720 330" className="w-full" role="img" aria-label="For the same mass, speeds v, 2v and 3v correspond to kinetic energies of 1, 4 and 9 units because kinetic energy is proportional to speed squared.">
      <title>Kinetic energy grows with the square of speed</title>
      {bars.map((b) => (
        <g key={b.speed}>
          <rect x={b.x} y={260 - b.h} width="86" height={b.h} rx="7" fill={accent} opacity=".8" />
          <text x={b.x + 43} y="284" fill={INK} fontSize="16" fontWeight="800" textAnchor="middle">{b.speed}</text>
          <text x={b.x + 43} y={250 - b.h} fill={INK} fontSize="13" fontWeight="800" textAnchor="middle">{b.energy}</text>
        </g>
      ))}
      <line x1="74" y1="260" x2="660" y2="260" stroke={INK} strokeWidth="2" />
      <text x="360" y="35" fill={INK} fontSize="14" fontWeight="700" textAnchor="middle">Same mass in all three cases</text>
      <text x="360" y="312" fill={SOFT} fontSize="13" fontWeight="700" textAnchor="middle">Speed multiplied by 2 → kinetic energy multiplied by 4</text>
    </svg>
  );
}

export function FigPh3GravityPath({ accent = "#339AF0" }: { accent?: string }) {
  return (
    <svg viewBox="0 0 760 330" className="w-full" role="img" aria-label="Two different routes carry the same mass from the same low level to the same final height: a direct steep ramp and a longer winding path. Both have the same vertical height gain and gravitational potential energy change.">
      <title>Gravitational potential energy depends on vertical height change, not route</title>
      <line x1="58" y1="270" x2="690" y2="270" stroke={FAINT} strokeWidth="2" />
      <line x1="58" y1="88" x2="690" y2="88" stroke={FAINT} strokeWidth="1.8" strokeDasharray="6 7" />
      <path d="M 92 268 L 540 88" fill="none" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M 92 268 C 210 270 222 178 310 178 S 408 88 540 88" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="92" cy="268" r="8" fill={INK} />
      <circle cx="540" cy="88" r="8" fill={accent} />
      <line x1="583" y1="268" x2="583" y2="88" stroke={accent} strokeWidth="2.3" />
      <path d="M 575 97 L 583 88 L 591 97 M 575 259 L 583 268 L 591 259" fill="none" stroke={accent} strokeWidth="2.3" />
      <text x="601" y="180" fill={accent} fontSize="15" fontWeight="800">same Δh</text>
      <text x="102" y="299" fill={SOFT} fontSize="12.5" fontWeight="700">same start</text>
      <text x="542" y="62" fill={SOFT} fontSize="12.5" fontWeight="700" textAnchor="middle">same finish</text>
      <text x="265" y="124" fill={accent} fontSize="13" fontWeight="800">Route A</text>
      <text x="304" y="222" fill={INK} fontSize="13" fontWeight="800">Route B</text>
      <text x="375" y="317" fill={INK} fontSize="14" fontWeight="800" textAnchor="middle">ΔEgrav = mgΔh for either route</text>
    </svg>
  );
}

export function FigPh3EnergyStores({ accent = "#339AF0" }: { accent?: string }) {
  return (
    <svg viewBox="0 0 760 330" className="w-full" role="img" aria-label="An energy transfer of 100 joules: 100 joules of gravitational potential energy becomes 70 joules of kinetic energy and 30 joules of thermal energy in the surroundings. The total remains 100 joules.">
      <title>Energy is conserved even when some is dissipated</title>
      <Arrow id="ph3-es" />
      <rect x="28" y="94" width="178" height="118" rx="12" fill={accent} opacity=".16" stroke={accent} strokeWidth="2" />
      <text x="117" y="127" fill={INK} fontSize="14" fontWeight="800" textAnchor="middle">Starting store</text>
      <text x="117" y="160" fill={accent} fontSize="23" fontWeight="800" textAnchor="middle">100 J</text>
      <text x="117" y="187" fill={SOFT} fontSize="13" fontWeight="700" textAnchor="middle">gravitational</text>
      <path d="M 206 153 H 308" stroke={INK} strokeWidth="3" markerEnd="url(#ph3-es)" />
      <text x="257" y="132" fill={SOFT} fontSize="12" fontWeight="700" textAnchor="middle">transfer</text>
      <rect x="322" y="62" width="202" height="82" rx="10" fill={accent} opacity=".17" stroke={accent} strokeWidth="2" />
      <text x="423" y="93" fill={INK} fontSize="14" fontWeight="800" textAnchor="middle">Useful store</text>
      <text x="423" y="123" fill={accent} fontSize="21" fontWeight="800" textAnchor="middle">70 J kinetic</text>
      <rect x="322" y="180" width="202" height="82" rx="10" fill={SOFT} opacity=".12" stroke={SOFT} strokeWidth="1.8" />
      <text x="423" y="211" fill={INK} fontSize="14" fontWeight="800" textAnchor="middle">Surroundings</text>
      <text x="423" y="240" fill={SOFT} fontSize="20" fontWeight="800" textAnchor="middle">30 J thermal</text>
      <path d="M 308 153 L 308 102 H 322" fill="none" stroke={INK} strokeWidth="2.6" markerEnd="url(#ph3-es)" />
      <path d="M 308 153 L 308 221 H 322" fill="none" stroke={INK} strokeWidth="2.6" markerEnd="url(#ph3-es)" />
      <text x="628" y="132" fill={INK} fontSize="18" fontWeight="800" textAnchor="middle">70 + 30</text>
      <text x="628" y="157" fill={accent} fontSize="23" fontWeight="900" textAnchor="middle">= 100 J</text>
      <text x="628" y="188" fill={SOFT} fontSize="12.5" fontWeight="700" textAnchor="middle">nothing has vanished</text>
      <text x="380" y="305" fill={INK} fontSize="13" fontWeight="800" textAnchor="middle">Energy changes store; the total is still accounted for.</text>
    </svg>
  );
}

export function FigPh3PowerRate({ accent = "#339AF0" }: { accent?: string }) {
  return (
    <svg viewBox="0 0 740 320" className="w-full" role="img" aria-label="Two devices each transfer 600 joules. Device A takes 3 seconds and has power 200 watts; Device B takes 6 seconds and has power 100 watts.">
      <title>Power compares the same energy transfer over different times</title>
      <g>
        <rect x="54" y="70" width="270" height="190" rx="15" fill={accent} opacity=".1" stroke={accent} strokeWidth="2" />
        <text x="189" y="104" fill={INK} fontSize="16" fontWeight="800" textAnchor="middle">Device A</text>
        <text x="189" y="139" fill={accent} fontSize="24" fontWeight="900" textAnchor="middle">600 J</text>
        <text x="189" y="163" fill={SOFT} fontSize="12.5" fontWeight="700" textAnchor="middle">transferred in 3 s</text>
        <rect x="104" y="184" width="170" height="12" rx="6" fill={FAINT} />
        <rect x="104" y="184" width="170" height="12" rx="6" fill={accent} />
        <text x="189" y="231" fill={INK} fontSize="22" fontWeight="900" textAnchor="middle">200 W</text>
      </g>
      <g>
        <rect x="416" y="70" width="270" height="190" rx="15" fill={SOFT} opacity=".08" stroke={SOFT} strokeWidth="1.8" />
        <text x="551" y="104" fill={INK} fontSize="16" fontWeight="800" textAnchor="middle">Device B</text>
        <text x="551" y="139" fill={accent} fontSize="24" fontWeight="900" textAnchor="middle">600 J</text>
        <text x="551" y="163" fill={SOFT} fontSize="12.5" fontWeight="700" textAnchor="middle">transferred in 6 s</text>
        <rect x="466" y="184" width="170" height="12" rx="6" fill={FAINT} />
        <rect x="466" y="184" width="85" height="12" rx="6" fill={SOFT} />
        <text x="551" y="231" fill={INK} fontSize="22" fontWeight="900" textAnchor="middle">100 W</text>
      </g>
      <text x="370" y="299" fill={SOFT} fontSize="13" fontWeight="700" textAnchor="middle">Same energy. Half the time means double the power.</text>
    </svg>
  );
}

export function FigPh3ForceSpeed({ accent = "#339AF0" }: { accent?: string }) {
  return (
    <svg viewBox="0 0 740 300" className="w-full" role="img" aria-label="At the same driving force of 200 newtons, motion at 2 metres per second corresponds to 400 watts while motion at 4 metres per second corresponds to 800 watts.">
      <title>For a force along the motion, power equals force times speed</title>
      <Arrow id="ph3-fv" />
      {[{ y: 76, speed: "2 m s⁻¹", power: "400 W", len: 112 }, { y: 186, speed: "4 m s⁻¹", power: "800 W", len: 224 }].map((r) => (
        <g key={r.speed}>
          <rect x="50" y={r.y} width="88" height="48" rx="8" fill={PAPER} stroke={INK} strokeWidth="2" />
          <text x="94" y={r.y + 29} fill={INK} fontSize="13" fontWeight="800" textAnchor="middle">vehicle</text>
          <line x1="140" y1={r.y + 24} x2={140 + r.len} y2={r.y + 24} stroke={accent} strokeWidth="3.5" markerEnd="url(#ph3-fv)" />
          <text x={150 + r.len} y={r.y + 7} fill={SOFT} fontSize="12" fontWeight="700" textAnchor="end">same force: 200 N</text>
          <text x={150 + r.len} y={r.y + 48} fill={INK} fontSize="14" fontWeight="800" textAnchor="end">v = {r.speed}</text>
          <text x="660" y={r.y + 30} fill={accent} fontSize="17" fontWeight="900" textAnchor="end">{r.power}</text>
        </g>
      ))}
      <text x="370" y="282" fill={INK} fontSize="14" fontWeight="800" textAnchor="middle">P = Fv: double the speed, double the power (when F is unchanged).</text>
    </svg>
  );
}

export function FigPh3EfficiencyFlow({ accent = "#339AF0" }: { accent?: string }) {
  return (
    <svg viewBox="0 0 760 330" className="w-full" role="img" aria-label="An illustrative energy flow: 1000 joules enter a device; 700 joules leave as useful output and 300 joules are dissipated. Efficiency is 700 divided by 1000, or 70 percent.">
      <title>Efficiency is the useful share of the total input</title>
      <Arrow id="ph3-ef" />
      <rect x="28" y="112" width="150" height="92" rx="11" fill={accent} opacity=".15" stroke={accent} strokeWidth="2" />
      <text x="103" y="145" fill={INK} fontSize="14" fontWeight="800" textAnchor="middle">Total input</text>
      <text x="103" y="179" fill={accent} fontSize="22" fontWeight="900" textAnchor="middle">1000 J</text>
      <path d="M 178 158 H 265" stroke={INK} strokeWidth="4" markerEnd="url(#ph3-ef)" />
      <rect x="284" y="48" width="205" height="90" rx="11" fill={accent} opacity=".16" stroke={accent} strokeWidth="2" />
      <text x="386" y="80" fill={INK} fontSize="14" fontWeight="800" textAnchor="middle">Useful output</text>
      <text x="386" y="114" fill={accent} fontSize="22" fontWeight="900" textAnchor="middle">700 J</text>
      <rect x="284" y="186" width="205" height="90" rx="11" fill={SOFT} opacity=".1" stroke={SOFT} strokeWidth="1.8" />
      <text x="386" y="218" fill={INK} fontSize="14" fontWeight="800" textAnchor="middle">Dissipated</text>
      <text x="386" y="252" fill={SOFT} fontSize="22" fontWeight="900" textAnchor="middle">300 J</text>
      <path d="M 265 158 V 93 H 284" fill="none" stroke={INK} strokeWidth="2.5" markerEnd="url(#ph3-ef)" />
      <path d="M 265 158 V 231 H 284" fill="none" stroke={INK} strokeWidth="2.5" markerEnd="url(#ph3-ef)" />
      <text x="620" y="116" fill={INK} fontSize="14" fontWeight="800" textAnchor="middle">Efficiency</text>
      <text x="620" y="155" fill={accent} fontSize="25" fontWeight="900" textAnchor="middle">700 / 1000</text>
      <text x="620" y="192" fill={accent} fontSize="27" fontWeight="900" textAnchor="middle">= 70%</text>
      <text x="620" y="231" fill={SOFT} fontSize="12" fontWeight="700" textAnchor="middle">useful ÷ total</text>
      <text x="380" y="313" fill={SOFT} fontSize="12.5" fontWeight="700" textAnchor="middle">Illustrative values: useful output + dissipated energy = total input.</text>
    </svg>
  );
}
