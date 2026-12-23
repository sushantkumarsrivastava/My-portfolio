"use client";

import React from "react";

export function TrustGapVisual({ className = "" }: { className?: string }) {
  return (
    <div
      aria-label="The Trust Gap vehicle inspection and history telemetry artwork"
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0a0a0c] ${className}`}
    >
      {/* Ambient studio lighting matching #121212 + cyan/amber aesthetic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 26% 36%, rgba(56, 189, 248, 0.18), transparent 54%), radial-gradient(circle at 76% 64%, rgba(224, 122, 56, 0.24), transparent 54%), radial-gradient(circle at 50% 50%, #15161b 0%, #09090b 86%)",
        }}
      />

      <svg
        viewBox="0 0 640 400"
        className="relative z-10 h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="tgCarStroke" x1="115" y1="225" x2="525" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#f4f4f5" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#e07a38" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="tgCarFill" x1="140" y1="150" x2="500" y2="265" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0f172a" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#141418" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#26160d" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id="tgScanLine" x1="336" y1="68" x2="336" y2="322" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.75" />
            <stop offset="65%" stopColor="#e07a38" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#e07a38" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="tgRing" x1="230" y1="90" x2="410" y2="300" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#e07a38" stopOpacity="0.75" />
          </linearGradient>
        </defs>

        {/* Subtle precision grid */}
        <g stroke="#ffffff" strokeOpacity="0.04" strokeWidth="1">
          <line x1="0" y1="80" x2="640" y2="80" />
          <line x1="0" y1="160" x2="640" y2="160" />
          <line x1="0" y1="240" x2="640" y2="240" />
          <line x1="0" y1="320" x2="640" y2="320" />
          <line x1="160" y1="0" x2="160" y2="400" />
          <line x1="320" y1="0" x2="320" y2="400" />
          <line x1="480" y1="0" x2="480" y2="400" />
        </g>

        {/* Ground plane horizon & telemetry baseline */}
        <line x1="70" y1="274" x2="570" y2="274" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="1" />
        <ellipse cx="320" cy="276" rx="215" ry="12" fill="#000000" fillOpacity="0.55" />

        {/* Orbital diagnostic ring behind vehicle */}
        <circle
          cx="320"
          cy="205"
          r="128"
          stroke="url(#tgRing)"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="4 6"
        />

        {/* Sleek fastback car silhouette */}
        <path
          d="M 118 242 C 118 220, 128 205, 166 198 L 222 162 C 254 146, 336 144, 386 164 L 468 194 C 504 200, 522 214, 522 238 L 522 252 L 478 252 A 34 34 0 0 0 410 252 L 234 252 A 34 34 0 0 0 166 252 L 118 252 Z"
          fill="url(#tgCarFill)"
          stroke="url(#tgCarStroke)"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />

        {/* Cabin glass & roofline accent */}
        <path
          d="M 228 194 L 254 168 C 282 158, 344 158, 378 172 L 424 194 Z"
          fill="#ffffff"
          fillOpacity="0.04"
          stroke="#ffffff"
          strokeOpacity="0.18"
          strokeWidth="1.1"
        />

        {/* Wheels */}
        <g>
          <circle cx="200" cy="252" r="27" fill="#0c0c0f" stroke="#38bdf8" strokeOpacity="0.55" strokeWidth="1.5" />
          <circle cx="200" cy="252" r="12" fill="none" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="1.1" />
          <circle cx="444" cy="252" r="27" fill="#0c0c0f" stroke="#e07a38" strokeOpacity="0.65" strokeWidth="1.5" />
          <circle cx="444" cy="252" r="12" fill="none" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="1.1" />
        </g>

        {/* Vertical inspection scan plane */}
        <line x1="336" y1="68" x2="336" y2="322" stroke="url(#tgScanLine)" strokeWidth="2" />
        <rect x="331" y="140" width="10" height="128" fill="#38bdf8" fillOpacity="0.06" />

        {/* Three data-source badges feeding the profile */}
        <g fontFamily="monospace" fontSize="9.5">
          {/* RTO Node */}
          <path d="M 150 112 L 210 112 L 245 156" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1.1" strokeDasharray="3 3" />
          <rect x="70" y="96" width="80" height="28" rx="6" fill="#121318" fillOpacity="0.92" stroke="#38bdf8" strokeOpacity="0.35" />
          <circle cx="84" cy="110" r="3" fill="#38bdf8" />
          <text x="95" y="113" fill="#e4e4e7">RTO SYNC</text>

          {/* Insurance / ODO Node */}
          <path d="M 320 88 L 320 144" stroke="#f4f4f5" strokeOpacity="0.3" strokeWidth="1.1" strokeDasharray="3 3" />
          <rect x="256" y="60" width="128" height="28" rx="6" fill="#121318" fillOpacity="0.92" stroke="#ffffff" strokeOpacity="0.2" />
          <circle cx="270" cy="74" r="3" fill="#22c55e" />
          <text x="281" y="77" fill="#e4e4e7">ODO INTEGRITY</text>

          {/* Garage / Forecast Node */}
          <path d="M 490 112 L 430 112 L 395 162" stroke="#e07a38" strokeOpacity="0.5" strokeWidth="1.1" strokeDasharray="3 3" />
          <rect x="490" y="96" width="84" height="28" rx="6" fill="#121318" fillOpacity="0.92" stroke="#e07a38" strokeOpacity="0.45" />
          <circle cx="504" cy="110" r="3" fill="#e07a38" />
          <text x="515" y="113" fill="#e4e4e7">INSPECT</text>
        </g>

        {/* Bottom repair-cost telemetry waveform */}
        <path
          d="M 110 332 L 195 332 L 218 318 L 242 340 L 268 324 L 300 332 L 352 332 L 378 312 L 404 338 L 432 326 L 530 326"
          stroke="url(#tgCarStroke)"
          strokeOpacity="0.45"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function CppVisual({ className = "" }: { className?: string }) {
  return (
    <div
      aria-label="C++ Programming dark systems artwork"
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0a0a0c] ${className}`}
    >
      {/* Ambient studio lighting matching #121212 + cyan/amber aesthetic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 28% 35%, rgba(56, 189, 248, 0.16), transparent 52%), radial-gradient(circle at 74% 62%, rgba(224, 122, 56, 0.22), transparent 52%), radial-gradient(circle at 50% 50%, #16161a 0%, #09090b 85%)",
        }}
      />

      {/* Precision memory-address & pointer grid SVG */}
      <svg
        viewBox="0 0 640 400"
        className="relative z-10 h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="cppHexStroke" x1="190" y1="85" x2="450" y2="315" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#e07a38" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="cppHexFill" x1="200" y1="90" x2="440" y2="310" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1e293b" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#141418" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#261810" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="cppArcLeft" x1="80" y1="200" x2="230" y2="170" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.7" />
          </linearGradient>
          <linearGradient id="cppArcRight" x1="410" y1="230" x2="560" y2="195" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#e07a38" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#e07a38" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Subtle geometric matrix grid */}
        <g stroke="#ffffff" strokeOpacity="0.04" strokeWidth="1">
          <line x1="0" y1="80" x2="640" y2="80" />
          <line x1="0" y1="160" x2="640" y2="160" />
          <line x1="0" y1="240" x2="640" y2="240" />
          <line x1="0" y1="320" x2="640" y2="320" />
          <line x1="128" y1="0" x2="128" y2="400" />
          <line x1="256" y1="0" x2="256" y2="400" />
          <line x1="384" y1="0" x2="384" y2="400" />
          <line x1="512" y1="0" x2="512" y2="400" />
        </g>

        {/* Orbital pointer rings */}
        <ellipse
          cx="320"
          cy="200"
          rx="205"
          ry="74"
          transform="rotate(-14 320 200)"
          stroke="url(#cppHexStroke)"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <ellipse
          cx="320"
          cy="200"
          rx="180"
          ry="60"
          transform="rotate(16 320 200)"
          stroke="url(#cppHexStroke)"
          strokeOpacity="0.25"
          strokeDasharray="4 6"
          strokeWidth="1"
        />

        {/* Pointer node connectors */}
        <path d="M 78 214 C 138 214, 152 178, 214 178" stroke="url(#cppArcLeft)" strokeWidth="1.5" />
        <path d="M 426 222 C 488 222, 502 184, 562 184" stroke="url(#cppArcRight)" strokeWidth="1.5" />
        <circle cx="152" cy="196" r="3" fill="#38bdf8" fillOpacity="0.85" />
        <circle cx="488" cy="203" r="3" fill="#e07a38" fillOpacity="0.9" />

        {/* Subtle memory block indicators */}
        <g opacity="0.55" fontFamily="monospace" fontSize="9" fill="#a1a1aa">
          <rect x="74" y="106" width="68" height="22" rx="4" fill="#ffffff" fillOpacity="0.03" stroke="#ffffff" strokeOpacity="0.1" />
          <text x="84" y="120" fill="#71717a">0x004F</text>
          <rect x="498" y="274" width="72" height="22" rx="4" fill="#ffffff" fillOpacity="0.03" stroke="#ffffff" strokeOpacity="0.1" />
          <text x="508" y="288" fill="#71717a">*ptr -&gt;</text>
        </g>

        {/* Outer obsidian smoked-glass hexagon */}
        <polygon
          points="320,76 426,138 426,262 320,324 214,262 214,138"
          fill="url(#cppHexFill)"
          stroke="url(#cppHexStroke)"
          strokeWidth="1.75"
        />
        <polygon
          points="320,94 410,147 410,253 320,306 230,253 230,147"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.08"
          strokeWidth="1"
        />

        {/* Sculptural C++ glyph */}
        <text
          x="320"
          y="218"
          textAnchor="middle"
          fill="#f4f4f5"
          fontFamily="Inter, -apple-system, sans-serif"
          fontSize="68"
          fontWeight="600"
          letterSpacing="-3"
        >
          C<tspan fill="#e07a38">++</tspan>
        </text>
      </svg>
    </div>
  );
}
