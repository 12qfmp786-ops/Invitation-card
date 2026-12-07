export function FloralField() {
  const spots = [
    [8, 12],
    [18, 28],
    [6, 46],
    [22, 62],
    [12, 78],
    [86, 10],
    [92, 24],
    [78, 40],
    [90, 58],
    [82, 76],
    [48, 8],
    [40, 88],
    [60, 92],
    [30, 16],
    [70, 18],
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {spots.map(([left, top], index) => (
        <span
          key={`${left}-${top}`}
          className="petal"
          style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${index * 0.35}s`, opacity: 0.55 + (index % 3) * 0.1 }}
        />
      ))}
    </div>
  );
}

export function OrnamentDivider({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 28" className={`mx-auto h-7 w-48 text-gold md:w-64 ${className}`} aria-hidden>
      <path d="M8 14 H110" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M170 14 H272" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M140 4 L146 14 L140 24 L134 14 Z" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="140" cy="14" r="2" fill="currentColor" />
      <path d="M122 14 C128 8 132 8 140 14 C132 20 128 20 122 14 Z" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M158 14 C152 8 148 8 140 14 C148 20 152 20 158 14 Z" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function PalaceHero() {
  return (
    <svg viewBox="0 0 800 980" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8f4ec" />
          <stop offset="55%" stopColor="#f3eee4" />
          <stop offset="100%" stopColor="#e7eef2" />
        </linearGradient>
        <linearGradient id="dome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d7e6f0" />
          <stop offset="100%" stopColor="#8eafc6" />
        </linearGradient>
        <linearGradient id="curtain" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#c5d5cd" />
          <stop offset="50%" stopColor="#aebfb6" />
          <stop offset="100%" stopColor="#d5e2db" />
        </linearGradient>
        <pattern id="tiles" width="18" height="18" patternUnits="userSpaceOnUse">
          <path d="M9 1 L17 9 L9 17 L1 9 Z" fill="none" stroke="#6f97b4" strokeWidth="0.7" opacity="0.7" />
        </pattern>
        <pattern id="archTiles" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M0 8 H16 M8 0 V16" stroke="#d7e7c8" strokeWidth="0.4" opacity="0.55" />
          <circle cx="8" cy="8" r="1.2" fill="#f4f7ef" opacity="0.8" />
        </pattern>
        <radialGradient id="glow" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#fffaf1" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#fffaf1" stopOpacity="0" />
        </radialGradient>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.2" />
        </filter>
      </defs>

      <rect width="800" height="980" fill="url(#sky)" />
      <ellipse cx="400" cy="430" rx="220" ry="180" fill="url(#glow)" />

      <g opacity="0.45" fill="#d5e3ea">
        <Minaret x={92} h={250} />
        <Minaret x={168} h={190} />
        <Minaret x={620} h={210} />
        <Minaret x={700} h={280} />
        <Dome cx={250} cy={560} r={54} />
        <Dome cx={560} cy={540} r={62} />
        <Dome cx={330} cy={590} r={36} />
      </g>

      <g>
        <path d="M250 760 C280 620 330 560 400 530 C470 560 520 620 550 760 Z" fill="url(#dome)" />
        <path d="M250 760 C280 620 330 560 400 530 C470 560 520 620 550 760 Z" fill="url(#tiles)" opacity="0.85" />
        <path d="M400 470 C430 500 438 530 400 548 C362 530 370 500 400 470 Z" fill="#f7f4ee" />
        <path d="M400 455 L406 478 H392 Z" fill="#c6a15a" />
        <circle cx="400" cy="448" r="7" fill="none" stroke="#c6a15a" strokeWidth="2" />
        <path d="M392 760 H408 V700 H392 Z" fill="#f4efe6" />
        <rect x="300" y="700" width="200" height="90" fill="#f6f1e7" />
        <path d="M360 790 V720 Q400 690 440 720 V790 Z" fill="#dceaf2" />
        <path d="M360 790 V720 Q400 690 440 720 V790 Z" fill="url(#archTiles)" />
      </g>

      <g opacity="0.9">
        <Dome cx={210} cy={690} r={46} />
        <Dome cx={590} cy={680} r={50} />
        <Minaret x={150} h={340} y={430} />
        <Minaret x={640} h={360} y={410} />
      </g>

      <g fill="#edf3ea" opacity="0.85">
        <Palm x={70} y={860} />
        <Palm x={130} y={890} s={0.8} />
        <Palm x={690} y={870} />
        <Palm x={740} y={900} s={0.75} />
      </g>

      <path
        d="M0 0 H250 C230 180 150 280 70 430 C40 520 30 640 0 820 Z"
        fill="url(#curtain)"
      />
      <path d="M800 0 H550 C570 180 650 280 730 430 C760 520 770 640 800 820 Z" fill="url(#curtain)" />
      <path d="M62 40 C90 200 70 360 28 520" fill="none" stroke="#c6a15a" strokeWidth="3" />
      <path d="M738 40 C710 200 730 360 772 520" fill="none" stroke="#c6a15a" strokeWidth="3" />
      <path d="M48 70 C80 210 62 380 18 540" fill="none" stroke="#e7d7a4" strokeWidth="1.2" strokeDasharray="2 4" />
      <path d="M752 70 C720 210 738 380 782 540" fill="none" stroke="#e7d7a4" strokeWidth="1.2" strokeDasharray="2 4" />

      <path d="M170 20 H630 Q610 150 400 190 Q190 150 170 20 Z" fill="#6f93ae" />
      <path d="M190 36 H610 Q594 140 400 172 Q206 140 190 36 Z" fill="url(#archTiles)" />
      <path d="M210 48 H590 Q576 128 400 154 Q224 128 210 48 Z" fill="#f7f3ea" />
      <path d="M170 20 H630 Q610 150 400 190 Q190 150 170 20 Z" fill="none" stroke="#c6a15a" strokeWidth="3" />

      <Lantern x={168} y={150} />
      <Lantern x={632} y={150} />
      <Bouquet x={40} y={-10} />
      <Bouquet x={620} y={-10} flip />
    </svg>
  );
}

function Dome({ cx, cy, r, gradient = "url(#dome)", pattern = "url(#tiles)" }: { cx: number; cy: number; r: number; gradient?: string; pattern?: string }) {
  return (
    <g>
      <path d={`M${cx - r} ${cy + r * 0.4} Q${cx} ${cy - r} ${cx + r} ${cy + r * 0.4} Z`} fill={gradient} />
      <path d={`M${cx - r} ${cy + r * 0.4} Q${cx} ${cy - r} ${cx + r} ${cy + r * 0.4} Z`} fill={pattern} opacity="0.55" />
      <circle cx={cx} cy={cy - r * 0.85} r={r * 0.08} fill="#c6a15a" />
    </g>
  );
}

function Minaret({ x, h, y = 520 }: { x: number; h: number; y?: number }) {
  return (
    <g>
      <rect x={x} y={y} width="18" height={h} rx="3" fill="#e7f0f4" />
      <path d={`M${x - 4} ${y + 30} H${x + 22} V${y + 18} Q${x + 9} ${y} ${x - 4} ${y + 18} Z`} fill="#d5e4ee" />
      <circle cx={x + 9} cy={y - 8} r="5" fill="#c6a15a" />
      <rect x={x + 6} y={y + 70} width="6" height="16" fill="#9ec0d4" />
    </g>
  );
}

function Palm({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 C4 -30 2 -60 0 -90" stroke="#c5d5c4" strokeWidth="4" fill="none" />
      <path d="M0 -80 C-28 -70 -40 -40 -18 -30" stroke="#d7e6d4" strokeWidth="3" fill="none" />
      <path d="M0 -84 C28 -74 42 -42 16 -28" stroke="#d7e6d4" strokeWidth="3" fill="none" />
      <path d="M0 -90 C-10 -110 10 -120 22 -100" stroke="#e4f0e2" strokeWidth="3" fill="none" />
    </g>
  );
}

function Lantern({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M18 0 V18" stroke="#c6a15a" strokeWidth="2" />
      <path d="M4 22 H32 L28 58 H8 Z" fill="#e7c56a" opacity="0.95" />
      <path d="M8 28 H28 L26 52 H10 Z" fill="#fff6d2" opacity="0.85" />
      <path d="M18 58 V70" stroke="#c6a15a" strokeWidth="2" />
      <circle cx="18" cy="74" r="3" fill="#c6a15a" />
    </g>
  );
}

function Bouquet({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) ${flip ? "scale(-1,1) translate(-140,0)" : ""}`}>
      <path d="M20 80 C40 40 70 50 90 20" stroke="#6f8f72" strokeWidth="3" fill="none" />
      <path d="M30 90 C55 60 40 40 70 28" stroke="#6f8f72" strokeWidth="2" fill="none" />
      <ellipse cx="24" cy="78" rx="16" ry="7" fill="#6f8f72" transform="rotate(-30 24 78)" />
      <ellipse cx="48" cy="60" rx="16" ry="7" fill="#7ea184" transform="rotate(20 48 60)" />
      <ellipse cx="78" cy="36" rx="16" ry="7" fill="#6f8f72" transform="rotate(-10 78 36)" />
      <Flower cx={96} cy={18} />
      <Flower cx={70} cy={34} s={0.7} />
      <Flower cx={40} cy={58} s={0.65} />
    </g>
  );
}

function Flower({ cx, cy, s = 1 }: { cx: number; cy: number; s?: number }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <ellipse key={deg} cx="0" cy="-8" rx="5" ry="9" fill="#fffaf3" transform={`rotate(${deg})`} />
      ))}
      <circle r="4" fill="#e6c56a" />
    </g>
  );
}

export function SideArch({ side }: { side: "left" | "right" }) {
  const flip = side === "right";
  return (
    <svg
      viewBox="0 0 220 640"
      className={`pointer-events-none absolute top-0 hidden h-[520px] w-[150px] md:block md:h-[640px] md:w-[190px] ${
        flip ? "right-0 -scale-x-100" : "left-0"
      }`}
      aria-hidden
    >
      <path d="M30 40 H150 Q170 180 150 280 Q120 360 90 430" fill="none" stroke="#e4d3b4" strokeWidth="10" />
      <path d="M48 70 H138 Q150 180 136 260" fill="none" stroke="#d5e4ee" strokeWidth="16" />
      <path d="M70 120 Q110 90 130 150 Q100 180 70 150 Z" fill="#d7e7f1" opacity="0.7" />
      <Lantern x={78} y={168} />
      <Bouquet x={-10} y={250} />
      <rect x="86" y="430" width="28" height="150" fill="#f3ecdf" />
      <path d="M80 430 H120 L112 450 H88 Z" fill="#e7dcc8" />
    </svg>
  );
}

export function CornerSpray({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 260" className={className} aria-hidden>
      <path d="M90 250 C70 180 40 160 30 90" stroke="#6d8b70" strokeWidth="3" fill="none" />
      <path d="M90 240 C110 170 140 150 150 80" stroke="#6d8b70" strokeWidth="2" fill="none" />
      <ellipse cx="46" cy="120" rx="22" ry="8" fill="#7d9a7c" transform="rotate(-40 46 120)" />
      <ellipse cx="130" cy="110" rx="22" ry="8" fill="#8aab86" transform="rotate(30 130 110)" />
      <ellipse cx="70" cy="70" rx="20" ry="7" fill="#6d8b70" transform="rotate(-15 70 70)" />
      <Flower cx={28} cy={78} />
      <Flower cx={150} cy={64} s={0.85} />
      <Flower cx={96} cy={36} s={1.1} />
      <Flower cx={64} cy={120} s={0.7} />
    </svg>
  );
}

export function CoverPalace() {
  return (
    <svg viewBox="0 0 360 560" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <defs>
        <linearGradient id="cover-dome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d7e6f0" />
          <stop offset="100%" stopColor="#8eafc6" />
        </linearGradient>
        <pattern id="cover-tiles" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M8 1 L15 8 L8 15 L1 8 Z" fill="none" stroke="#6f97b4" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="360" height="560" fill="#f7f2e8" />
      <g opacity="0.55">
        <Dome cx={180} cy={300} r={70} gradient="url(#cover-dome)" pattern="url(#cover-tiles)" />
        <Dome cx={100} cy={340} r={40} gradient="url(#cover-dome)" pattern="url(#cover-tiles)" />
        <Dome cx={260} cy={345} r={44} gradient="url(#cover-dome)" pattern="url(#cover-tiles)" />
        <Minaret x={48} h={180} y={250} />
        <Minaret x={300} h={200} y={240} />
        <Palm x={30} y={470} />
        <Palm x={310} y={480} s={0.9} />
      </g>
      <path d="M18 40 V430" stroke="#e6d7bf" strokeWidth="14" />
      <path d="M342 40 V430" stroke="#e6d7bf" strokeWidth="14" />
      <path d="M18 40 H70 Q40 120 28 200" fill="none" stroke="#d7e6ef" strokeWidth="10" />
      <path d="M342 40 H290 Q320 120 332 200" fill="none" stroke="#d7e6ef" strokeWidth="10" />
      <path d="M24 70 Q40 40 70 48" fill="none" stroke="#c6a15a" strokeWidth="2" />
      <path d="M336 70 Q320 40 290 48" fill="none" stroke="#c6a15a" strokeWidth="2" />
    </svg>
  );
}

export function CalendarFrame() {
  return (
    <svg viewBox="0 0 360 300" className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
      <rect x="8" y="8" width="344" height="284" rx="8" fill="none" stroke="#c6a15a" strokeWidth="1.2" />
      <path d="M8 8 Q28 28 8 52" fill="none" stroke="#9eb6c8" strokeWidth="6" />
      <path d="M352 8 Q332 28 352 52" fill="none" stroke="#9eb6c8" strokeWidth="6" />
      <path d="M8 292 Q28 272 8 248" fill="none" stroke="#9eb6c8" strokeWidth="6" />
      <path d="M352 292 Q332 272 352 248" fill="none" stroke="#9eb6c8" strokeWidth="6" />
      <circle cx="180" cy="10" r="4" fill="#c6a15a" />
    </svg>
  );
}

export function ScheduleIcon({ name }: { name: string }) {
  const common = "h-9 w-9 text-gold";
  if (name === "nikah") {
    return (
      <svg viewBox="0 0 48 48" className={common} aria-hidden>
        <path d="M16 30c0-6 4-10 8-10s8 4 8 10" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M18 20c2 4 10 4 12 0" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="18" cy="16" r="3" fill="none" stroke="currentColor" />
        <circle cx="30" cy="16" r="3" fill="none" stroke="currentColor" />
        <path d="M14 34h20l-2 6H16z" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    );
  }
  if (name === "entrance") {
    return (
      <svg viewBox="0 0 48 48" className={common} aria-hidden>
        <circle cx="18" cy="14" r="3" fill="none" stroke="currentColor" />
        <circle cx="30" cy="15" r="3" fill="none" stroke="currentColor" />
        <path d="M12 34c2-8 6-10 8-10 2 4 6 4 8 0 2 0 6 2 8 10" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    );
  }
  if (name === "dinner") {
    return (
      <svg viewBox="0 0 48 48" className={common} aria-hidden>
        <ellipse cx="24" cy="28" rx="10" ry="4" fill="none" stroke="currentColor" />
        <path d="M16 28c1-8 14-8 16 0" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M24 16v6M20 18c2 2 6 2 8 0" fill="none" stroke="currentColor" />
      </svg>
    );
  }
  if (name === "dance") {
    return (
      <svg viewBox="0 0 48 48" className={common} aria-hidden>
        <circle cx="24" cy="16" r="7" fill="none" stroke="currentColor" />
        <circle cx="24" cy="16" r="2" fill="currentColor" />
        <path d="M14 36c4-2 16-2 20 0" fill="none" stroke="currentColor" />
      </svg>
    );
  }
  if (name === "farewell") {
    return (
      <svg viewBox="0 0 48 48" className={common} aria-hidden>
        <path d="M10 30c6-8 22-8 28 0" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M16 30c2 6 14 6 16 0" fill="none" stroke="currentColor" />
        <circle cx="24" cy="18" r="2" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" className={common} aria-hidden>
      <circle cx="16" cy="18" r="3" fill="none" stroke="currentColor" />
      <circle cx="28" cy="16" r="3" fill="none" stroke="currentColor" />
      <circle cx="34" cy="22" r="3" fill="none" stroke="currentColor" />
      <path d="M10 34c3-6 8-8 10-8M22 34c2-7 8-8 12-6" fill="none" stroke="currentColor" />
    </svg>
  );
}
