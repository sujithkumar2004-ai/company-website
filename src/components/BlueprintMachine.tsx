import { motion } from 'framer-motion';

function Gear({
  cx,
  cy,
  r,
  teeth = 12,
  duration = 12,
  reverse = false,
  stroke = '#e2e8f0',
}: {
  cx: number;
  cy: number;
  r: number;
  teeth?: number;
  duration?: number;
  reverse?: boolean;
  stroke?: string;
}) {
  const toothAngles = Array.from({ length: teeth }, (_, i) => (i * 360) / teeth);

  return (
    <motion.g
      style={{ originX: `${cx}px`, originY: `${cy}px` }}
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{ duration, repeat: Infinity, ease: 'linear' }}
    >
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={stroke} strokeWidth="1.6" />
      <circle cx={cx} cy={cy} r={r * 0.68} fill="none" stroke={stroke} strokeWidth="1.1" opacity="0.7" />
      <circle cx={cx} cy={cy} r={r * 0.24} fill="none" stroke={stroke} strokeWidth="1.4" />
      {/* Spokes */}
      {[0, 60, 120, 180, 240, 300].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <line
            key={deg}
            x1={cx + Math.cos(rad) * (r * 0.24)}
            y1={cy + Math.sin(rad) * (r * 0.24)}
            x2={cx + Math.cos(rad) * (r * 0.68)}
            y2={cy + Math.sin(rad) * (r * 0.68)}
            stroke={stroke}
            strokeWidth="1.2"
          />
        );
      })}
      {/* Gear teeth */}
      {toothAngles.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const x1 = cx + Math.cos(rad) * r;
        const y1 = cy + Math.sin(rad) * r;
        const x2 = cx + Math.cos(rad) * (r + 7);
        const y2 = cy + Math.sin(rad) * (r + 7);
        return (
          <line
            key={deg}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={stroke}
            strokeWidth="3.2"
            strokeLinecap="square"
          />
        );
      })}
    </motion.g>
  );
}

export function BlueprintMachine() {
  return (
    <div className="relative mt-14 overflow-hidden rounded-2xl border border-white/10 bg-[#03050c]/85 p-4 backdrop-blur-md sm:p-8">
      {/* Subtle blueprint corner registration marks */}
      <div className="mb-4 flex items-center justify-between font-mono-hud text-[10px] uppercase tracking-[0.18em] text-slate-400">
        <span>SCHEMATIC // NEXOVA AUTOMATION ENGINE</span>
        <span className="text-[#7e8bff]">● LIVE 120 RPM</span>
      </div>

      <svg
        viewBox="0 0 1000 440"
        className="h-auto w-full select-none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Base ground rail */}
        <line x1="25" y1="412" x2="975" y2="412" stroke="#e2e8f0" strokeWidth="1.5" opacity="0.7" />

        {/* === LEFT STAGE: LEAD INTAKE & CONVEYOR === */}
        {/* Hopper / Intake chute */}
        <path
          d="M42 150 L118 150 L118 268 L42 242 Z"
          stroke="#e2e8f0"
          strokeWidth="1.5"
        />
        <line x1="42" y1="242" x2="42" y2="412" stroke="#e2e8f0" strokeWidth="1.4" />
        <line x1="118" y1="268" x2="118" y2="412" stroke="#e2e8f0" strokeWidth="1.4" />

        {/* Intake Gears */}
        <Gear cx={76} cy={272} r={26} teeth={10} duration={8} stroke="#93c5fd" />
        <Gear cx={126} cy={292} r={18} teeth={8} duration={5.5} reverse stroke="#e2e8f0" />

        {/* Induction / Processing Coil */}
        <path
          d="M158 290 C158 210, 268 210, 268 290"
          stroke="#e2e8f0"
          strokeWidth="1.6"
        />
        <path
          d="M174 285 C174 228, 252 228, 252 285"
          stroke="#7e8bff"
          strokeWidth="1.3"
          strokeDasharray="4 4"
        />
        <Gear cx={213} cy={278} r={34} teeth={14} duration={10} stroke="#e2e8f0" />

        {/* Angled Conveyor Track feeding the center press */}
        <line x1="92" y1="278" x2="660" y2="386" stroke="#e2e8f0" strokeWidth="2" />
        <line x1="90" y1="290" x2="658" y2="398" stroke="#94a3b8" strokeWidth="1.2" />

        {/* Animated Data / Product Packets rolling along the conveyor */}
        {[0, 1, 2, 3, 4].map((idx) => (
          <motion.circle
            key={`packet-${idx}`}
            r="5.5"
            fill="#38bdf8"
            stroke="#ffffff"
            strokeWidth="1.2"
            initial={{ cx: 105, cy: 280, opacity: 0 }}
            animate={{
              cx: [105, 380, 648],
              cy: [280, 332, 383],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: 5.5,
              delay: idx * 1.1,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}

        {/* === CENTER STAGE: GIANT FLYWHEEL & HYDRAULIC CORE PRESS === */}
        {/* Large Rear Spoked Flywheel */}
        <Gear cx={596} cy={176} r={96} teeth={24} duration={16} stroke="#93c5fd" />
        <Gear cx={555} cy={258} r={32} teeth={12} duration={6.5} reverse stroke="#e2e8f0" />

        {/* Heavy Architectural Press Frame */}
        <path
          d="M362 412 L386 108 C386 68, 412 52, 434 52 L532 52 C554 52, 580 68, 580 108 L604 412"
          stroke="#ffffff"
          strokeWidth="2.2"
        />
        <path
          d="M388 412 L408 122 C408 92, 424 78, 444 78 L522 78 C542 78, 558 92, 558 122 L578 412"
          stroke="#94a3b8"
          strokeWidth="1.3"
        />
        {/* Top Press Crown */}
        <rect x="424" y="88" width="118" height="28" stroke="#e2e8f0" strokeWidth="1.5" />

        {/* Reciprocating Vertical Screw & Press Piston (Animates up & down!) */}
        <motion.g
          animate={{ y: [0, 34, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Threaded screw shaft */}
          <rect x="473" y="116" width="20" height="86" stroke="#7e8bff" strokeWidth="1.5" />
          {[126, 138, 150, 162, 174, 186].map((y) => (
            <line key={y} x1="473" y1={y} x2="493" y2={y + 4} stroke="#7e8bff" strokeWidth="1.2" />
          ))}
          {/* Heavy press head */}
          <rect x="438" y="202" width="90" height="44" fill="#060a18" stroke="#ffffff" strokeWidth="1.8" />
          <line x1="448" y1="216" x2="518" y2="216" stroke="#38bdf8" strokeWidth="1.3" />
          <line x1="448" y1="230" x2="518" y2="230" stroke="#38bdf8" strokeWidth="1.3" />
        </motion.g>

        {/* Lower Anvil Platform */}
        <rect x="424" y="330" width="118" height="24" stroke="#e2e8f0" strokeWidth="1.6" />

        {/* === RIGHT STAGE: AUTOMATION & DEPLOYMENT MODULE === */}
        <rect x="738" y="162" width="154" height="250" rx="6" stroke="#ffffff" strokeWidth="1.8" />
        <rect x="754" y="182" width="122" height="106" stroke="#93c5fd" strokeWidth="1.2" />

        {/* Side Flywheels */}
        <rect x="720" y="186" width="16" height="122" stroke="#e2e8f0" strokeWidth="1.5" />
        <rect x="894" y="186" width="16" height="122" stroke="#e2e8f0" strokeWidth="1.5" />

        {/* Oscillating Articulated Linkage Arms */}
        <motion.g
          style={{ originX: '815px', originY: '235px' }}
          animate={{ rotate: [-14, 14, -14] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <line x1="768" y1="235" x2="862" y2="235" stroke="#38bdf8" strokeWidth="2.2" />
          <circle cx="768" cy="235" r="5" fill="#03050c" stroke="#ffffff" strokeWidth="1.5" />
          <circle cx="815" cy="235" r="7" fill="#03050c" stroke="#7e8bff" strokeWidth="1.8" />
          <circle cx="862" cy="235" r="5" fill="#03050c" stroke="#ffffff" strokeWidth="1.5" />
        </motion.g>

        {/* Lower Output Gear */}
        <Gear cx={815} cy={356} r={24} teeth={10} duration={7} stroke="#e2e8f0" />

        {/* === TECHNICAL SCHEMATIC CALLOUTS & LEADER LINES === */}
        {/* Top-Left Callout */}
        <line x1="72" y1="150" x2="72" y2="112" stroke="#64748b" strokeWidth="1" />
        <text x="34" y="84" fill="#ffffff" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          LEAD INTAKE
        </text>
        <text x="34" y="100" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          WHATSAPP ENQUIRY FLOW
        </text>

        {/* Mid-Left Callout */}
        <line x1="213" y1="215" x2="213" y2="148" stroke="#64748b" strokeWidth="1" />
        <text x="176" y="120" fill="#ffffff" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          3D WEB ENGINE
        </text>
        <text x="176" y="136" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          REACT + THREE.JS CORE
        </text>

        {/* Top-Right Core Callout */}
        <line x1="560" y1="74" x2="628" y2="48" stroke="#64748b" strokeWidth="1" />
        <text x="634" y="42" fill="#ffffff" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          VIS MAXIMA CORE
        </text>
        <text x="634" y="58" fill="#7e8bff" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          120 RPM • CHENNAI EDGE
        </text>

        {/* Right Stage Callout */}
        <line x1="815" y1="162" x2="815" y2="118" stroke="#64748b" strokeWidth="1" />
        <text x="760" y="96" fill="#ffffff" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          N8N AUTOMATION
        </text>
        <text x="760" y="112" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          24/7 AUTO FOLLOW-UPS
        </text>
      </svg>
    </div>
  );
}
