import './scenes.css'

/** Hills that repeat every 400 units, so two copies side by side scroll without a seam. */
const FAR_HILLS = 'M0 150 L40 128 L88 142 L140 112 L196 140 L248 118 L300 144 L352 124 L400 150 V190 H0Z'
const NEAR_HILLS = 'M0 160 L60 140 L120 156 L180 132 L240 154 L310 136 L360 152 L400 160 V190 H0Z'

const SPOKES = [0, 30, 60, 90, 120, 150]

/** Black laced wheel; the spokes are the part that turns. */
function Wheel({ cx, cy, r, side }: { cx: number; cy: number; r: number; side: 'rear' | 'front' }) {
  const rim = r * 0.74
  return (
    <g className={`ride__wheel ride__wheel--${side}`} transform={`translate(${cx} ${cy})`}>
      <circle r={r} fill="#0a0910" stroke="#2b2838" strokeWidth="1.2" />
      <circle r={r - 3} fill="none" stroke="#1f1c2c" strokeWidth="1" />
      <circle r={rim} fill="none" stroke="#8b93a8" strokeWidth="1.6" />
      <g className="ride__spokes" stroke="#8b93a8" strokeWidth="0.8" opacity="0.85">
        {SPOKES.map((deg) => (
          <line key={deg} x1={-rim} y1="0" x2={rim} y2="0" transform={`rotate(${deg})`} />
        ))}
      </g>
      <circle r="4" fill="#2b2838" stroke="#aeb7cb" strokeWidth="0.9" />
      <circle r="1.5" fill={side === 'rear' ? '#fb7185' : '#22d3ee'} />
    </g>
  )
}

/**
 * A rider on a sunset road, on a black air-cooled V-twin cruiser. Hills and road markings scroll at different speeds,
 * the spokes turn, the bike rocks on its suspension. Hovering the card opens the throttle.
 */
export function RideScene() {
  return (
    <svg className="ride" viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="ride-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2d1f5e" />
          <stop offset="0.5" stopColor="#c0508a" />
          <stop offset="0.82" stopColor="#fb7185" />
          <stop offset="1" stopColor="#fbbf24" />
        </linearGradient>
        <linearGradient id="ride-road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a2340" />
          <stop offset="1" stopColor="#120e1d" />
        </linearGradient>
        <linearGradient id="ride-tank" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#332c52" />
          <stop offset="1" stopColor="#0d0b16" />
        </linearGradient>
        <radialGradient id="ride-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fffbe0" />
          <stop offset="0.55" stopColor="#ffe08a" />
          <stop offset="1" stopColor="#ffe08a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ride-beam" cx="0" cy="0.5" r="1">
          <stop offset="0" stopColor="#fff7c2" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff7c2" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="400" height="220" fill="url(#ride-sky)" />
      <g className="ride__stars" fill="#fff">
        <circle cx="46" cy="26" r="1.2" />
        <circle cx="110" cy="46" r="1" />
        <circle cx="180" cy="18" r="1.3" />
        <circle cx="338" cy="30" r="1.1" />
      </g>
      <circle className="ride__sun-glow" cx="310" cy="136" r="74" fill="url(#ride-sun)" />
      <circle className="ride__sun" cx="310" cy="136" r="30" fill="#fff3c4" />

      <g className="ride__layer ride__layer--far">
        <path d={FAR_HILLS} fill="#4a2a63" opacity="0.85" />
        <path d={FAR_HILLS} transform="translate(400 0)" fill="#4a2a63" opacity="0.85" />
        <path d={FAR_HILLS} transform="translate(800 0)" fill="#4a2a63" opacity="0.85" />
      </g>
      <g className="ride__layer ride__layer--near">
        <path d={NEAR_HILLS} fill="#2a1a45" />
        <path d={NEAR_HILLS} transform="translate(400 0)" fill="#2a1a45" />
        <path d={NEAR_HILLS} transform="translate(800 0)" fill="#2a1a45" />
      </g>

      <rect y="186" width="400" height="34" fill="url(#ride-road)" />
      <line x1="0" y1="186.5" x2="400" y2="186.5" stroke="#fde68a" strokeWidth="1.5" opacity="0.65" />
      <line className="ride__dashes" x1="-20" y1="204" x2="420" y2="204" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.85" />

      <g className="ride__speed" stroke="#fff" strokeLinecap="round" strokeWidth="1.6">
        <line x1="88" y1="142" x2="58" y2="142" />
        <line x1="80" y1="156" x2="36" y2="156" />
        <line x1="90" y1="176" x2="64" y2="176" />
      </g>

      <ellipse className="ride__shadow" cx="205" cy="190" rx="106" ry="4" fill="#000" opacity="0.35" />

      <g className="ride__bike">
        <g className="ride__body">
          <path d="M280 114 L376 98 L376 138 L280 126Z" fill="url(#ride-beam)" className="ride__beam" />

          {/* frame: backbone, downtube, seat stay and swingarm */}
          <g stroke="#4a4660" strokeWidth="4.5" strokeLinecap="round" fill="none">
            <path d="M258 110 L172 136" />
            <path d="M258 110 L222 160" />
            <path d="M172 136 L122 168" />
            <path d="M204 166 L122 168" />
          </g>

          {/* air-cooled V-twin: black cases, finned cylinders, round air cleaner */}
          <rect x="176" y="148" width="46" height="24" rx="8" fill="#17151f" stroke="#6b7089" strokeWidth="0.9" />
          <circle cx="187" cy="160" r="8" fill="#221f2e" stroke="#6b7089" strokeWidth="0.9" />
          <g transform="rotate(-23 181 150)">
            <rect x="174" y="122" width="14" height="30" rx="3" fill="#14121c" stroke="#6b7089" strokeWidth="0.9" />
            <g stroke="#5a5f73" strokeWidth="0.9">
              <line x1="174" y1="128" x2="188" y2="128" />
              <line x1="174" y1="133" x2="188" y2="133" />
              <line x1="174" y1="138" x2="188" y2="138" />
              <line x1="174" y1="143" x2="188" y2="143" />
            </g>
          </g>
          <g transform="rotate(23 213 150)">
            <rect x="206" y="122" width="14" height="30" rx="3" fill="#14121c" stroke="#6b7089" strokeWidth="0.9" />
            <g stroke="#5a5f73" strokeWidth="0.9">
              <line x1="206" y1="128" x2="220" y2="128" />
              <line x1="206" y1="133" x2="220" y2="133" />
              <line x1="206" y1="138" x2="220" y2="138" />
              <line x1="206" y1="143" x2="220" y2="143" />
            </g>
          </g>
          <circle cx="198" cy="141" r="8" fill="#17151f" stroke="#7c829c" strokeWidth="1.2" />
          <circle cx="198" cy="141" r="3.2" fill="#2b2838" />

          {/* two short staggered exhausts */}
          <path d="M202 164 C182 172 162 176 138 174" stroke="#14121c" strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M202 162 C182 169 162 173 138 171" stroke="#6b7089" strokeWidth="1.2" strokeLinecap="round" fill="none" />
          <path d="M208 156 C190 162 172 165 150 164" stroke="#14121c" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M208 154 C190 160 172 163 150 162" stroke="#6b7089" strokeWidth="1.1" strokeLinecap="round" fill="none" />

          {/* bobbed rear fender with tail light, solo seat */}
          <path d="M95 168 A27 27 0 0 1 139 147 L135 152 A22 22 0 0 0 100 168Z" fill="#14121c" stroke="#6b7089" strokeWidth="1" />
          <circle cx="97" cy="163" r="2.4" fill="#ff3b5c" />
          <path d="M136 142 C150 137 176 136 192 140 L190 148 C172 146 150 148 138 152Z" fill="#16141f" stroke="#3b3850" strokeWidth="1" />
          <path d="M142 141 C156 138 176 138 188 141" stroke="#fff" strokeOpacity="0.25" strokeWidth="1.2" strokeLinecap="round" fill="none" />

          {/* peanut tank */}
          <path d="M190 124 C192 110 214 104 236 108 C250 111 257 119 253 126 C247 133 214 135 197 135 C190 133 189 128 190 124Z" fill="url(#ride-tank)" stroke="#4a4660" strokeWidth="0.8" />
          <path d="M197 117 C212 110 232 111 247 117" stroke="#fb7185" strokeOpacity="0.6" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <circle cx="226" cy="109" r="2.6" fill="#0b0a14" stroke="#7c829c" strokeWidth="0.8" />

          {/* raked fork, short front fender, round headlamp, low bars */}
          <path d="M257 106 L289 164" stroke="#6b7089" strokeWidth="4.6" strokeLinecap="round" />
          <path d="M260 106 L292 164" stroke="#1f1c2c" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M266 161 A29 29 0 0 1 316 156 L311 161 A24 24 0 0 0 271 165Z" fill="#14121c" stroke="#6b7089" strokeWidth="1" />
          <circle cx="272" cy="120" r="9.5" fill="#14121c" stroke="#7c829c" strokeWidth="1.4" />
          <circle cx="274" cy="120" r="5.8" fill="#fff7c2" />
          <path d="M257 105 C264 95 256 87 242 89" stroke="#3b3850" strokeWidth="3.6" strokeLinecap="round" fill="none" />
          <path d="M245 89 L238 90" stroke="#0b0a14" strokeWidth="5" strokeLinecap="round" />

          {/* rider: relaxed, mid-mounted foot controls */}
          <rect x="220" y="168" width="26" height="4" rx="2" fill="#6b7089" />
          <g transform="translate(6 1)">
            <path d="M152 136 L204 142 L228 164" stroke="#16203a" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <ellipse cx="231" cy="165" rx="8" ry="3.8" fill="#0b0a14" />
            <path d="M152 138 C150 122 158 104 170 96 L184 100 C180 114 176 126 172 138Z" fill="#1f2a44" />
            <path d="M156 118 C160 106 164 100 170 96" stroke="#fb7185" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M174 102 C196 106 220 98 236 88" stroke="#1f2a44" strokeWidth="8" strokeLinecap="round" fill="none" />
            <circle cx="178" cy="82" r="11.5" fill="#f1d2b3" />
            <path d="M165 82 C165 70 176 66 187 72 C190 74 190 79 189 82 L165 84Z" fill="#14151f" />
            <path d="M178 83 L192 83" stroke="#0b0a14" strokeWidth="4" strokeLinecap="round" />
            <path className="ride__scarf" d="M168 92 C156 90 146 96 134 90" stroke="#fb7185" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          </g>
        </g>
        <Wheel cx={122} cy={168} r={21} side="rear" />
        <Wheel cx={290} cy={165} r={24} side="front" />
      </g>
    </svg>
  )
}
