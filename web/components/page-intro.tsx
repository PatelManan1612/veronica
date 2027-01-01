import { Icon, type IconName } from "./icon";

type Model = "skills" | "connect" | "updates" | "article" | "manual";
const modelLabels: Record<Model, string> = {
  skills: "SKILL MATRIX",
  connect: "CONNECTION NODE",
  updates: "RELEASE ARCHIVE",
  article: "RELEASE RECORD",
  manual: "REFERENCE MANUAL",
};
const modelIcons: Record<Model, IconName> = {
  skills: "skills", connect: "connect", updates: "updates", article: "document", manual: "book",
};

function HoloModel({ model }: { model: Model }) {
  return (
    <div className="page-hologram" aria-hidden="true">
      <div className="model-label"><span>VERONICA</span><span>{modelLabels[model]}</span></div>
      <svg viewBox="0 0 320 185" className="model-art" fill="none">
        <defs>
          <linearGradient id="model-face" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#ffb46c" stopOpacity=".9"/><stop offset=".5" stopColor="#ae362b" stopOpacity=".65"/><stop offset="1" stopColor="#612332" stopOpacity=".8"/>
          </linearGradient>
          <radialGradient id="model-halo"><stop stopColor="#ff843a" stopOpacity=".35"/><stop offset="1" stopColor="#ff843a" stopOpacity="0"/></radialGradient>
          <linearGradient id="model-beam" x1="0" y1="1" x2="0" y2="0">
            <stop stopColor="#ffb46c" stopOpacity=".22"/>
            <stop offset="1" stopColor="#ff843a" stopOpacity="0"/>
          </linearGradient>
          <pattern id="model-lines" width="4" height="4" patternUnits="userSpaceOnUse">
            <path d="M0 0H4" stroke="#ffd18a" strokeOpacity=".14"/>
            <path d="M0 2H4" stroke="#8ce5ff" strokeOpacity=".04"/>
          </pattern>
          <filter id="model-bloom" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="bloom"/>
            <feMerge>
              <feMergeNode in="bloom"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <ellipse cx="160" cy="88" rx="126" ry="82" fill="url(#model-halo)"/>
        <path d="M132 166 188 166 250 26 70 26Z" fill="url(#model-beam)" pointerEvents="none"/>
        <g stroke="#eaa25f" strokeWidth=".8" filter="url(#model-bloom)">
          {[0,1,2,3].map(i => <ellipse key={i} cx="160" cy={151+i*3} rx={46+i*15} ry={8+i*3} opacity={.65-i*.12}/>)}
          <circle cx="160" cy="164" r="2.5" fill="#fff0c2" stroke="none"/>
          <path d="M34 90h28m196 0h28M160 10v12" strokeDasharray="3 4"/>
        </g>
        <g className="model-float" stroke="#ffc477" strokeWidth="1.3" strokeLinejoin="round" filter="url(#model-bloom)">
          {model === "skills" && <>
            {[0,1,2].map(i => <g key={i} transform={`translate(0 ${-i*24})`}>
              <path d="m86 102 74-35 74 35-74 35Z" fill="url(#model-face)"/>
              <path d="m86 102 74 35 74-35v7l-74 35-74-35Z" fill="#67251f" stroke="#f28d4a"/>
              <path d="m113 101 47-22 47 22-47 22Z" stroke="#ffdb8a" opacity=".7"/>
            </g>)}
          </>}
          {model === "connect" && <>
            <path d="m100 92 60-28 60 28-60 29Z" fill="#702b25"/>
            <path d="m100 92 60 29 60-29v9l-60 29-60-29Z" fill="#431d22"/>
            <path d="M112 72h96M112 72l48-25 48 25-48 25Z" stroke="#ffb15e"/>
            {[104,216].map(x => <g key={x}><path d={`m${x} 49 18 10v22l-18 10-18-10V59Z`} fill="url(#model-face)"/><path d={`m${x-18} 59 18 10 18-10m-18 10v22`}/></g>)}
            <path d="M122 67h76" stroke="#ffe4a0" strokeWidth="4" strokeDasharray="4 4"/>
            <circle cx="160" cy="67" r="8" fill="#ffb45a"/>
          </>}
          {model === "manual" && <>
            <path d="M160 30 232 62v82l-72 30-72-30V62Z" fill="#5d2624" opacity=".55"/>
            <path d="M160 24 224 54v76l-64 28-64-28V54Z" fill="url(#model-face)"/>
            <path d="M160 24v134M160 54l64-0v76l-64 28-64-28V54Z" stroke="#ffd495"/>
            <path d="M124 74h22m-22 12h30m-30 12h18m42-24h30m-30 12h22m-22 12h28" stroke="#ffe0a0" opacity=".85"/>
            <path d="M132 132c16-14 32 12 48-2s32 6 40-6" stroke="#8ce5ff" strokeWidth="1.5" strokeDasharray="4 3"/>
            <circle cx="132" cy="132" r="4" fill="#fff0c2" stroke="none"/>
            <circle cx="220" cy="124" r="4" fill="#fff0c2" stroke="none"/>
            <circle cx="160" cy="122" r="3" fill="#ffad55" stroke="none"/>
          </>}
          {(model === "updates" || model === "article") && <>
            <g transform="translate(12 8)" opacity=".65"><path d="m115 40 68-15 25 16v72l-68 16-25-17Z" fill="#6d2727"/></g>
            <path d="m105 38 69-15 24 16v72l-69 16-24-17Z" fill="url(#model-face)"/>
            <path d="m174 23 1 18 23-2M105 38l24 16v73" stroke="#ffd495"/>
            {model === "updates" ? <path d="m139 65 45-10m-45 22 45-10m-45 22 45-10m-45 22 30-7"/> : <><path d="m139 65 44-10m-44 20 35-8m-35 19 42-9"/><circle cx="173" cy="100" r="7" fill="#ffad55"/></>}
          </>}
        </g>
        <rect x="12" y="12" width="296" height="162" fill="url(#model-lines)" opacity=".45" pointerEvents="none"/>
      </svg>
    </div>
  );
}

export function PageIntro({ model, eyebrow, title, children, showHologram = true, hologram }: {
  model: Model; eyebrow: string; title: string; children: React.ReactNode; showHologram?: boolean; hologram?: React.ReactNode;
}) {
  return (
    <section className={"page-intro" + (showHologram ? "" : " no-hologram")}>
      <div>
        <div className="eyebrow"><Icon name={modelIcons[model]}/> {eyebrow}</div>
        <h1>{title}</h1>
        <p className="intro">{children}</p>
      </div>
      {showHologram && (hologram ?? <HoloModel model={model}/>)}
    </section>
  );
}
