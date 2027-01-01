type SkillArtProps = { skillId: string };

const labels: Record<string, string> = {
  "plan-engineering-work": "PLANNING CORE",
  "design-user-interfaces": "INTERFACE MATRIX",
  "build-frontend": "CLIENT FORGE",
  "build-backend": "SERVER CORE",
  "design-api-contracts": "CONTRACT BRIDGE",
  "model-data": "DATA LATTICE",
  "design-system-architecture": "SYSTEM ATLAS",
  "design-tests": "VERIFICATION RING",
  "analyze-performance": "TELEMETRY PULSE",
  "prepare-delivery": "LAUNCH VECTOR",
  "write-technical-docs": "KNOWLEDGE ARCHIVE",
};

function Art({ skillId }: SkillArtProps) {
  switch (skillId) {
    case "plan-engineering-work":
      return <>
        <path d="M62 146h44v-24h44v-24h44V74h64" stroke="#ffc477" strokeWidth="2.2"/>
        {[146,122,98,74].map((y, i) => <g key={y}><circle cx={84 + i * 44} cy={y} r="7" fill="#ffad55"/><path d={`M${96 + i * 44} ${y - 12}h20m-20 8h12`} stroke="#ffe0a0" opacity=".7"/></g>)}
        <circle cx="258" cy="74" r="9" fill="#fff0c2" stroke="#ffc477" strokeWidth="2"/>
        <path d="M62 162h196" stroke="#8ce5ff" strokeDasharray="4 5" opacity=".5"/>
      </>;
    case "design-user-interfaces":
      return <>
        <rect x="70" y="34" width="180" height="118" rx="10" fill="url(#model-face)" stroke="#ffd495" strokeWidth="1.4"/>
        <path d="M70 56h180" stroke="#ffd495"/>
        <circle cx="84" cy="45" r="3" fill="#fff0c2"/><circle cx="96" cy="45" r="3" fill="#ffad55"/><circle cx="108" cy="45" r="3" fill="#ffad55"/>
        <rect x="84" y="70" width="66" height="66" rx="6" fill="#67251f" stroke="#ffc477"/>
        <path d="M162 72h74m-74 14h56m-56 14h74m-74 14h44" stroke="#ffe0a0" opacity=".85"/>
        <path d="m212 116 10 24 5-10 10-4Z" fill="#fff0c2" stroke="#8ce5ff"/>
      </>;
    case "build-frontend":
      return <>
        <rect x="58" y="36" width="204" height="112" rx="9" fill="#5d2424" stroke="#ffd495" strokeWidth="1.4"/>
        <path d="M58 60h204" stroke="#ffd495"/>
        <path d="M84 48h24m14 0h16m14 0h28" stroke="#ffe0a0" strokeWidth="2.5" strokeLinecap="round"/>
        <g fill="url(#model-face)" stroke="#ffc477">
          <rect x="74" y="74" width="84" height="60" rx="6"/>
          <rect x="168" y="74" width="78" height="27" rx="5"/>
          <rect x="168" y="107" width="78" height="27" rx="5"/>
        </g>
        <path d="M84 104h64M180 88h54M180 121h40" stroke="#ffdb8a" opacity=".8"/>
        <path d="M116 134v16m0 0-8-7m8 7 8-7" stroke="#8ce5ff" strokeWidth="1.5"/>
      </>;
    case "build-backend":
      return <>
        {[52,86,120].map(y => <g key={y}>
          <rect x="72" y={y} width="176" height="26" rx="5" fill="url(#model-face)" stroke="#ffd495"/>
          <circle cx="88" cy={y + 13} r="3.5" fill="#ffad55"/>
          <circle cx="100" cy={y + 13} r="3.5" fill="#fff0c2"/>
          <path d={`M118 ${y + 13}h110`} stroke="#ffdb8a" opacity=".8"/>
        </g>)}
        <path d="M160 34v16m0 26v20m0 26v20m0 26v14" stroke="#8ce5ff" strokeWidth="1.5" strokeDasharray="3 4"/>
      </>;
    case "design-api-contracts":
      return <>
        <g fill="url(#model-face)" stroke="#ffd495" strokeWidth="1.4">
          <path d="M62 62h46v62H62Z"/><path d="M212 62h46v62h-46Z"/>
        </g>
        <path d="M108 86h104m0 14H108" stroke="#ffc477" strokeWidth="2"/>
        <path d="m202 79 12 7-12 7m-84 0-12 7 12 7" fill="none" stroke="#ffe0a0" strokeWidth="2"/>
        <rect x="134" y="48" width="52" height="88" rx="6" fill="#5d2424" stroke="#ffad55"/>
        <path d="M146 66c-6 0-6 8-6 12s0 12 6 12m28-24c6 0 6 8 6 12s0 12-6 12M150 112h20" stroke="#ffdb8a" strokeWidth="1.6"/>
        <circle cx="160" cy="93" r="4" fill="#8ce5ff"/>
      </>;
    case "model-data":
      return <>
        {[0,1,2].map(i => <g key={i} transform={`translate(0 ${i * 10})`}>
          <ellipse cx="160" cy={64 + i * 26} rx="74" ry="18" fill="url(#model-face)" stroke="#ffd495"/>
          <path d={`M86 ${64 + i * 26}v22c0 10 33 18 74 18s74-8 74-18v-22`} fill="#6d2727" stroke="#ffc477"/>
        </g>)}
        <path d="M102 52v70m116-70v70" stroke="#8ce5ff" strokeDasharray="3 4" opacity=".7"/>
        <circle cx="160" cy="52" r="4" fill="#fff0c2"/><circle cx="160" cy="140" r="4" fill="#fff0c2"/>
      </>;
    case "design-system-architecture":
      return <>
        <path d="M160 40 96 78 160 116 224 78Z" fill="url(#model-face)" stroke="#ffd495" strokeWidth="1.5"/>
        <path d="M96 78 68 132l92 26 92-26-28-54M160 116v42" fill="#67251f" stroke="#ffc477"/>
        {[[160,40],[96,78],[224,78],[160,116],[68,132],[252,132],[160,158]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="6" fill={i % 2 ? "#ffad55" : "#fff0c2"} stroke="#ffc477"/>)}
        <circle cx="160" cy="95" r="7" fill="#8ce5ff" opacity=".85"/>
      </>;
    case "design-tests":
      return <>
        <path d="M160 30 232 56v48c0 42-30 62-72 74-42-12-72-32-72-74V56Z" fill="url(#model-face)" stroke="#ffd495" strokeWidth="1.5"/>
        <path d="m126 104 24 24 48-52" fill="none" stroke="#fff0c2" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
        {[72, 248].map(x => <g key={x}><circle cx={x} cy="58" r="5" fill="#ffad55"/><circle cx={x} cy="132" r="5" fill="#8ce5ff"/></g>)}
      </>;
    case "analyze-performance":
      return <>
        <path d="M52 144a108 108 0 0 1 216 0" fill="#5d2424" stroke="#ffd495" strokeWidth="2"/>
        <path d="M68 144a92 92 0 0 1 184 0" fill="none" stroke="#ffc477" strokeDasharray="5 5"/>
        <path d="M160 144 210 82" stroke="#fff0c2" strokeWidth="3" strokeLinecap="round"/>
        <circle cx="160" cy="144" r="9" fill="#ffad55" stroke="#ffe0a0" strokeWidth="2"/>
        <path d="M78 158h164" stroke="#8ce5ff" strokeWidth="2"/>
        <path d="m96 158 18-12 14 18 20-26 16 20 24-32 18 32" fill="none" stroke="#8ce5ff" strokeWidth="1.6"/>
      </>;
    case "prepare-delivery":
      return <>
        <path d="M160 32c22 20 30 48 26 76l-26 18-26-18c-4-28 4-56 26-76Z" fill="url(#model-face)" stroke="#ffd495" strokeWidth="1.5"/>
        <circle cx="160" cy="82" r="11" fill="#5d2424" stroke="#ffe0a0" strokeWidth="2"/>
        <path d="m134 108-20 26 20-6m72-20 20 26-20-6" fill="#67251f" stroke="#ffc477"/>
        <path d="M160 126v34m-10-10 10 12 10-12" stroke="#8ce5ff" strokeWidth="2"/>
        <path d="M66 54h34m120 0h34M66 132h34m120 0h34" stroke="#ffc477" strokeDasharray="4 4" opacity=".7"/>
      </>;
    case "write-technical-docs":
      return <>
        <path d="M96 38h96l32 32v88H96Z" fill="url(#model-face)" stroke="#ffd495" strokeWidth="1.5"/>
        <path d="M192 38v32h32" stroke="#ffd495"/>
        <path d="M116 92h88m-88 16h88m-88 16h60" stroke="#ffe0a0" strokeWidth="2" opacity=".85"/>
        <path d="M124 56h28" stroke="#fff0c2" strokeWidth="3"/>
        <circle cx="206" cy="140" r="12" fill="#5d2424" stroke="#8ce5ff" strokeWidth="1.6"/>
        <path d="m201 140 4 4 7-8" fill="none" stroke="#8ce5ff" strokeWidth="1.6"/>
      </>;
    default:
      return <path d="m86 102 74-35 74 35-74 35Z" fill="url(#model-face)" stroke="#ffc477"/>;
  }
}

export function SkillHologram({ skillId }: SkillArtProps) {
  return (
    <div className="page-hologram" aria-hidden="true">
      <div className="model-label"><span>VERONICA</span><span>{labels[skillId] ?? "SKILL"}</span></div>
      <svg viewBox="0 0 320 185" className="model-art" fill="none">
        <defs>
          <linearGradient id="model-face" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#ffb46c" stopOpacity=".9"/><stop offset=".5" stopColor="#ae362b" stopOpacity=".65"/><stop offset="1" stopColor="#612332" stopOpacity=".8"/>
          </linearGradient>
          <radialGradient id="model-halo"><stop stopColor="#ff843a" stopOpacity=".35"/><stop offset="1" stopColor="#ff843a" stopOpacity="0"/></radialGradient>
          <pattern id="model-lines" width="4" height="4" patternUnits="userSpaceOnUse">
            <path d="M0 0H4" stroke="#ffd18a" strokeOpacity=".14"/>
            <path d="M0 2H4" stroke="#8ce5ff" strokeOpacity=".04"/>
          </pattern>
          <filter id="model-bloom" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="bloom"/>
            <feMerge><feMergeNode in="bloom"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <ellipse cx="160" cy="88" rx="126" ry="82" fill="url(#model-halo)"/>
        <path d="M132 166 188 166 250 26 70 26Z" fill="#ff843a" opacity=".12" pointerEvents="none"/>
        <g stroke="#eaa25f" strokeWidth=".8" filter="url(#model-bloom)">
          {[0,1,2,3].map(i => <ellipse key={i} cx="160" cy={151+i*3} rx={46+i*15} ry={8+i*3} opacity={.65-i*.12}/>)}
          <circle cx="160" cy="164" r="2.5" fill="#fff0c2" stroke="none"/>
        </g>
        <g className="model-float" strokeLinejoin="round" filter="url(#model-bloom)">
          <Art skillId={skillId}/>
        </g>
        <rect x="12" y="12" width="296" height="162" fill="url(#model-lines)" opacity=".45" pointerEvents="none"/>
      </svg>
    </div>
  );
}
