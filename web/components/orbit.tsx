"use client";

import { useState } from "react";
import { Icon } from "./icon";

export function Orbit() {
  const [open, setOpen] = useState(true);

  return (
    <section className="hologram" aria-label="Interactive holographic model">
      <div className="orbit-top"><span>FIG. 01</span><span>VERONICA HOLOGRAPHIC MODEL</span></div>
      <div id="hologram-scene" className={open ? "hologram-scene is-open" : "hologram-scene is-closed"}>
        <svg viewBox="0 0 440 350" className="orbit-art" aria-hidden="true" fill="none">
          <defs>
            <radialGradient id="holo-glow">
              <stop stopColor="#ffb94f" stopOpacity=".4"/>
              <stop offset="1" stopColor="#e94725" stopOpacity="0"/>
            </radialGradient>
            <linearGradient id="plate-red" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#ff6745"/><stop offset=".35" stopColor="#a91816"/>
              <stop offset=".72" stopColor="#5b1019"/><stop offset="1" stopColor="#d93920"/>
            </linearGradient>
            <linearGradient id="plate-gold" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#fff0a4"/><stop offset=".4" stopColor="#d78b36"/>
              <stop offset=".75" stopColor="#80501f"/><stop offset="1" stopColor="#ffc766"/>
            </linearGradient>
            <radialGradient id="core-light">
              <stop stopColor="#fffdf0"/><stop offset=".35" stopColor="#ffe5a0"/>
              <stop offset=".7" stopColor="#ff9d37"/><stop offset="1" stopColor="#8c351c"/>
            </radialGradient>
            <linearGradient id="holo-beam" x1="0" y1="1" x2="0" y2="0">
              <stop stopColor="#ffb94f" stopOpacity=".24"/>
              <stop offset=".55" stopColor="#ff843a" stopOpacity=".08"/>
              <stop offset="1" stopColor="#e94725" stopOpacity="0"/>
            </linearGradient>
            <pattern id="holo-lines" width="4" height="4" patternUnits="userSpaceOnUse">
              <path d="M0 0H4" stroke="#ffd18a" strokeOpacity=".17"/>
              <path d="M0 2H4" stroke="#8ce5ff" strokeOpacity=".05"/>
            </pattern>
            <filter id="holo-bloom" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="2.4" result="bloom"/>
              <feMerge>
                <feMergeNode in="bloom"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          <ellipse cx="220" cy="170" rx="190" ry="154" fill="url(#holo-glow)"/>
          <path d="M176 304 264 304 356 48 84 48Z" fill="url(#holo-beam)" pointerEvents="none"/>
          <g stroke="#80d9ef" strokeWidth=".8" opacity=".38" strokeDasharray="3 4">
            <path d="M220 32 296 52 334 100 344 155 329 229 286 275 220 292 154 275 111 229 96 155 106 100 144 52Z"/>
            <path d="M106 100 144 119 154 225 154 275M334 100 296 119 286 225 286 275M144 52l29 26M296 52l-29 26"/>
          </g>
          <g className="holo-orbits" stroke="#f29b48" strokeWidth=".8" filter="url(#holo-bloom)">
            {[0, 1, 2, 3, 4].map(i => <ellipse key={i} cx="220" cy={292 + i * 3} rx={78 + i * 16} ry={13 + i * 3} opacity={.65 - i * .09}/>)}
            <ellipse cx="220" cy="304" rx="34" ry="6" stroke="#ffd38a" opacity=".8"/>
            <circle cx="220" cy="304" r="3" fill="#fff3d0" stroke="none"/>
            <path d="M53 176H93M347 176H387M220 21V40M220 307V331" strokeDasharray="3 4"/>
          </g>
          <g className="holo-core" filter="url(#holo-bloom)">
            <path d="M220 52 273 82 273 221 220 252 167 221 167 82Z" fill="#4a2419" stroke="#e99844"/>
            <path d="M167 82 220 112 273 82 220 52Z" fill="#b16c30" stroke="#ffcb70"/>
            <path d="M167 82 220 112 220 252 167 221Z" fill="#583020" stroke="#eaa355"/>
            <path d="M220 112 273 82 273 221 220 252Z" fill="#352016" stroke="#d18035"/>
            <path d="M180 103 211 121V221L180 203ZM230 121 261 103V203L230 221Z" fill="#1f1717" stroke="#a8652e"/>
            <g className="core-light">
              <circle cx="220" cy="163" r="36" fill="#642d19" stroke="#ffad48" strokeWidth="2"/>
              <circle cx="220" cy="163" r="29" fill="url(#core-light)" stroke="#ffe1a0" strokeWidth="2"/>
              <path d="m220 140 20 34h-40Z" stroke="#fff5cd" strokeWidth="3"/>
              <circle cx="220" cy="163" r="8" fill="#fff6d5"/>
            </g>
            <path d="M184 214 211 230M230 230l27-16" stroke="#ffb550" strokeWidth="2"/>
          </g>
          <g className="shell-panel shell-left" strokeLinejoin="round" filter="url(#holo-bloom)">
            <path d="M139 91 112 83 86 105 76 149 91 179 135 220 126 146Z" fill="#50131a" stroke="#e36b40" strokeWidth="1.5"/>
            <path d="m112 83 27 8-13 55-40-41Z" fill="url(#plate-red)" stroke="#ff9655"/>
            <path d="m86 105 40 41-35 33-15-30Z" fill="url(#plate-gold)" stroke="#f5af59"/>
            <path d="m91 179 35-33 9 74-24-21Z" fill="url(#plate-red)" stroke="#e87b41"/>
            <path d="m94 115 21 23-23 22-8-15Z" fill="#68251e" stroke="#ffbd67"/>
            <path d="M220 48 171 59 139 91 126 146 135 220 165 259 220 275 220 248 184 233 166 205 160 151 174 104 220 78Z" fill="#561019" stroke="#ef673b" strokeWidth="1.5"/>
            <path d="M220 48 171 59 139 91 174 104 220 78Z" fill="url(#plate-red)" stroke="#ff9861"/>
            <path d="M139 91 174 104 160 151 126 146Z" fill="url(#plate-gold)" stroke="#ffd17b"/>
            <path d="M126 146 160 151 166 205 135 220Z" fill="url(#plate-red)" stroke="#f36b43"/>
            <path d="M135 220 166 205 184 233 220 248 220 275 165 259Z" fill="url(#plate-red)" stroke="#ef7949"/>
            <path d="m145 102 21 7-8 26-22-3ZM142 159l12 2 5 34-13 5Z" fill="#6c231e" stroke="#f9a24e"/>
            <path d="m173 70 34-10v12l-32 18-23-5Z" fill="url(#plate-gold)" stroke="#ffc874"/>
            <path d="M220 78 174 104 160 151 166 205 184 233 220 248Z" fill="url(#plate-red)" stroke="#ff9761"/>
            <path d="m211 101-29 18-10 34 7 43 23 29 9 5Z" fill="#771b1b" stroke="#e26b42"/>
            <path d="m208 124-18 11-7 26 5 26 20 25Z" fill="url(#plate-gold)" stroke="#ffb85e"/>
            <path d="M216 96v139M179 173l31 15" stroke="#ffab61" strokeOpacity=".7"/>
            <path d="M175 244 207 258M142 211l16-7" stroke="#ffae58" strokeWidth="2"/>
            <path d="M220 48 171 59 139 91 126 146 135 220 165 259 220 275" stroke="#ff8b54" strokeOpacity=".6" strokeWidth="2"/>
          </g>
          <g className="shell-panel shell-right" strokeLinejoin="round" filter="url(#holo-bloom)">
            <path d="M301 91 328 83 354 105 364 149 349 179 305 220 314 146Z" fill="#50131a" stroke="#e36b40" strokeWidth="1.5"/>
            <path d="m328 83-27 8 13 55 40-41Z" fill="url(#plate-red)" stroke="#ff9655"/>
            <path d="m354 105-40 41 35 33 15-30Z" fill="url(#plate-gold)" stroke="#f5af59"/>
            <path d="m349 179-35-33-9 74 24-21Z" fill="url(#plate-red)" stroke="#e87b41"/>
            <path d="m346 115-21 23 23 22 8-15Z" fill="#68251e" stroke="#ffbd67"/>
            <path d="M220 48 269 59 301 91 314 146 305 220 275 259 220 275 220 248 256 233 274 205 280 151 266 104 220 78Z" fill="#561019" stroke="#ef673b" strokeWidth="1.5"/>
            <path d="M220 48 269 59 301 91 266 104 220 78Z" fill="url(#plate-red)" stroke="#ff9861"/>
            <path d="M301 91 266 104 280 151 314 146Z" fill="url(#plate-gold)" stroke="#ffd17b"/>
            <path d="M314 146 280 151 274 205 305 220Z" fill="url(#plate-red)" stroke="#f36b43"/>
            <path d="M305 220 274 205 256 233 220 248 220 275 275 259Z" fill="url(#plate-red)" stroke="#ef7949"/>
            <path d="m295 102-21 7 8 26 22-3ZM298 159l-12 2-5 34 13 5Z" fill="#6c231e" stroke="#f9a24e"/>
            <path d="m267 70-34-10v12l32 18 23-5Z" fill="url(#plate-gold)" stroke="#ffc874"/>
            <path d="M220 78 266 104 280 151 274 205 256 233 220 248Z" fill="url(#plate-red)" stroke="#ff9761"/>
            <path d="m229 101 29 18 10 34-7 43-23 29-9 5Z" fill="#771b1b" stroke="#e26b42"/>
            <path d="m232 124 18 11 7 26-5 26-20 25Z" fill="url(#plate-gold)" stroke="#ffb85e"/>
            <path d="M224 96v139M261 173l-31 15" stroke="#ffab61" strokeOpacity=".7"/>
            <path d="M265 244 233 258M298 211l-16-7" stroke="#ffae58" strokeWidth="2"/>
            <path d="M220 48 269 59 301 91 314 146 305 220 275 259 220 275" stroke="#ff8b54" strokeOpacity=".6" strokeWidth="2"/>
          </g>
          <path d="M73 94h25l22 23M367 213h-22l-19 17" stroke="#f4a454" strokeOpacity=".65"/>
          <circle cx="73" cy="94" r="3" fill="#ffd38a"/><circle cx="367" cy="213" r="3" fill="#ffd38a"/>
          <rect x="35" y="20" width="370" height="300" fill="url(#holo-lines)" opacity=".38" pointerEvents="none"/>
          <path className="holo-scan" d="M65 38H375" stroke="#8ce5ff" strokeWidth="1.5" opacity=".5" filter="url(#holo-bloom)"/>
        </svg>
      </div>
      <div className="orbit-bottom">
        <span><i/> {open ? "PANELS OPEN" : "PANELS CLOSED"}</span>
        <button className="holo-toggle" type="button" aria-expanded={open} aria-controls="hologram-scene" onClick={() => setOpen(!open)}>
          <Icon name={open ? "close" : "open"}/> {open ? "Close panels" : "Open panels"}
        </button>
      </div>
    </section>
  );
}
