import React from "react";
import type { Facility } from "@/lib/data";

export function BinusLogoBadge({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-xl bg-white shadow-sm select-none ${
        compact ? "px-2 py-1" : "px-2.5 py-1.5"
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/binus-logo.png"
        alt="BINUS University"
        className={`${compact ? "h-6" : "h-8"} w-auto object-contain`}
      />
    </div>
  );
}

export function SportIllustration({
  sport,
  className = "w-full h-full",
}: {
  sport: Facility["sportKey"];
  className?: string;
}) {
  switch (sport) {
    case "basketball":
      return (
        <svg
          viewBox="0 0 360 210"
          className={className}
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="360" height="210" fill="#0A55A6" />
          <polygon points="240,0 360,0 310,160 190,160" fill="#0E63BD" />
          {/* Backboard */}
          <rect
            x="255"
            y="18"
            width="64"
            height="42"
            rx="4"
            fill="#F7F9FC"
            stroke="#062B52"
            strokeWidth="3"
          />
          <rect
            x="272"
            y="32"
            width="30"
            height="22"
            fill="none"
            stroke="#D9232E"
            strokeWidth="2.5"
          />
          <path
            d="M275 56 L280 76 L294 76 L299 56"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          {/* Hardwood floor */}
          <rect x="0" y="152" width="360" height="58" fill="#E9B872" />
          <line x1="0" y1="152" x2="360" y2="152" stroke="#FFF4E0" strokeWidth="3" />
          <ellipse
            cx="180"
            cy="205"
            rx="120"
            ry="32"
            fill="none"
            stroke="#FFF4E0"
            strokeWidth="3"
          />
          {/* Shadow */}
          <ellipse cx="180" cy="176" rx="54" ry="10" fill="#000000" opacity="0.22" />
          {/* Motion arcs & sparkles */}
          <path
            d="M84 102 Q74 120 84 138"
            fill="none"
            stroke="#FFD066"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M95 109 Q89 120 95 131"
            fill="none"
            stroke="#FFD066"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <polygon
            points="92,46 95,55 104,58 95,61 92,70 89,61 80,58 89,55"
            fill="#FFD066"
          />
          {/* Basketball */}
          <circle
            cx="180"
            cy="104"
            r="68"
            fill="#F37A14"
            stroke="#3B1A06"
            strokeWidth="4"
          />
          <path
            d="M126 62 C154 88, 160 132, 134 152"
            fill="none"
            stroke="#3B1A06"
            strokeWidth="4"
          />
          <path
            d="M234 62 C206 88, 200 132, 226 152"
            fill="none"
            stroke="#3B1A06"
            strokeWidth="4"
          />
          <path
            d="M114 96 C158 106, 202 106, 246 96"
            fill="none"
            stroke="#3B1A06"
            strokeWidth="4"
          />
          <path
            d="M188 37 C174 80, 174 128, 188 171"
            fill="none"
            stroke="#3B1A06"
            strokeWidth="4"
          />
          {/* Highlight */}
          <circle cx="152" cy="74" r="10" fill="#FFB257" opacity="0.7" />
        </svg>
      );

    case "badminton":
      return (
        <svg
          viewBox="0 0 360 210"
          className={className}
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="360" height="210" fill="#0080C9" />
          {/* Diagonal stripes */}
          <polygon points="78,0 112,0 56,154 22,154" fill="#FFFFFF" />
          <polygon points="112,0 138,0 82,154 56,154" fill="#D9232E" />
          {/* Blue BWF court */}
          <rect x="0" y="152" width="360" height="58" fill="#0A4B91" />
          <line x1="0" y1="152" x2="360" y2="152" stroke="#FFFFFF" strokeWidth="3" />
          <line x1="56" y1="152" x2="24" y2="210" stroke="#FFFFFF" strokeWidth="2.5" />
          <line x1="304" y1="152" x2="336" y2="210" stroke="#FFFFFF" strokeWidth="2.5" />
          <line x1="40" y1="184" x2="320" y2="184" stroke="#FFFFFF" strokeWidth="2" />
          {/* Flight trail */}
          <path
            d="M196 48 Q238 30 264 68"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeDasharray="6 6"
          />
          {/* Racket */}
          <g transform="translate(150 94) rotate(-24)">
            <ellipse
              cx="0"
              cy="-14"
              rx="38"
              ry="48"
              fill="#0095D9"
              fillOpacity="0.45"
              stroke="#D9232E"
              strokeWidth="7"
            />
            {/* Strings */}
            {[-24, -12, 0, 12, 24].map((x) => (
              <line
                key={`v${x}`}
                x1={x}
                y1="-58"
                x2={x}
                y2="30"
                stroke="#E8F6FF"
                strokeWidth="1.5"
              />
            ))}
            {[-44, -30, -16, -2, 12].map((y) => (
              <line
                key={`h${y}`}
                x1="-34"
                y1={y}
                x2="34"
                y2={y}
                stroke="#E8F6FF"
                strokeWidth="1.5"
              />
            ))}
            <line x1="0" y1="36" x2="0" y2="74" stroke="#1E293B" strokeWidth="6" />
            <rect
              x="-7"
              y="72"
              width="14"
              height="38"
              rx="4"
              fill="#1E293B"
              stroke="#0F172A"
              strokeWidth="2"
            />
          </g>
          {/* Shuttlecock */}
          <g transform="translate(268 106) rotate(22)">
            <polygon
              points="0,-32 22,-22 14,16 -14,16 -22,-22"
              fill="#FFFFFF"
              stroke="#1E293B"
              strokeWidth="2.5"
            />
            <line x1="-10" y1="-26" x2="-6" y2="14" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="0" y1="-30" x2="0" y2="14" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="10" y1="-26" x2="6" y2="14" stroke="#CBD5E1" strokeWidth="2" />
            <rect x="-12" y="14" width="24" height="7" fill="#D9232E" />
            <path
              d="M-12 21 A12 12 0 0 0 12 21 Z"
              fill="#F8FAFC"
              stroke="#1E293B"
              strokeWidth="2.5"
            />
          </g>
          <polygon
            points="72,42 75,51 84,54 75,57 72,66 69,57 60,54 69,51"
            fill="#FFD066"
          />
        </svg>
      );

    case "soccer":
      return (
        <svg
          viewBox="0 0 360 210"
          className={className}
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="360" height="210" fill="#0B5ED7" />
          {/* Goal frame */}
          <rect
            x="110"
            y="50"
            width="140"
            height="72"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4"
          />
          {[130, 150, 170, 190, 210, 230].map((x) => (
            <line
              key={x}
              x1={x}
              y1="50"
              x2={x}
              y2="122"
              stroke="#FFFFFF"
              strokeOpacity="0.35"
              strokeWidth="1.5"
            />
          ))}
          {[70, 90, 110].map((y) => (
            <line
              key={y}
              x1="110"
              y1={y}
              x2="250"
              y2={y}
              stroke="#FFFFFF"
              strokeOpacity="0.35"
              strokeWidth="1.5"
            />
          ))}
          {/* Green pitch */}
          <rect x="0" y="118" width="360" height="92" fill="#1C9A4F" />
          <rect x="0" y="150" width="360" height="30" fill="#178744" />
          <line x1="0" y1="118" x2="360" y2="118" stroke="#FFFFFF" strokeWidth="3" />
          <ellipse
            cx="180"
            cy="206"
            rx="116"
            ry="36"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
          />
          <ellipse cx="180" cy="176" rx="48" ry="9" fill="#000000" opacity="0.22" />
          {/* Soccer ball */}
          <circle
            cx="180"
            cy="112"
            r="64"
            fill="#F8FAFC"
            stroke="#1E293B"
            strokeWidth="4"
          />
          <polygon points="180,86 202,102 194,128 166,128 158,102" fill="#1E293B" />
          <polygon points="180,48 198,62 180,74 162,62" fill="#1E293B" />
          <polygon points="232,90 244,114 224,124 214,104" fill="#1E293B" />
          <polygon points="128,90 146,104 136,124 116,114" fill="#1E293B" />
          <polygon points="154,154 180,166 206,154 194,174 166,174" fill="#1E293B" />
          <polygon
            points="78,44 81,53 90,56 81,59 78,68 75,59 66,56 75,53"
            fill="#FFD066"
          />
        </svg>
      );

    case "volleyball":
      return (
        <svg
          viewBox="0 0 360 210"
          className={className}
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="360" height="210" fill="#1E73D8" />
          {/* Net */}
          <rect x="0" y="34" width="360" height="60" fill="#FFFFFF" fillOpacity="0.16" />
          <line x1="0" y1="34" x2="360" y2="34" stroke="#FFFFFF" strokeWidth="5" />
          {[36, 72, 108, 144, 180, 216, 252, 288, 324].map((x) => (
            <line
              key={x}
              x1={x}
              y1="34"
              x2={x}
              y2="94"
              stroke="#FFFFFF"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
          ))}
          {/* Antenna poles */}
          <line x1="36" y1="16" x2="36" y2="112" stroke="#D9232E" strokeWidth="4" />
          <line x1="324" y1="16" x2="324" y2="112" stroke="#D9232E" strokeWidth="4" />
          {/* Terracotta & blue court */}
          <rect x="0" y="132" width="360" height="78" fill="#C95944" />
          <polygon
            points="72,132 288,132 324,210 36,210"
            fill="#0F77D4"
            stroke="#FFFFFF"
            strokeWidth="3"
          />
          <ellipse cx="180" cy="172" rx="46" ry="9" fill="#000000" opacity="0.22" />
          {/* Volleyball */}
          <circle
            cx="180"
            cy="102"
            r="64"
            fill="#F9D030"
            stroke="#103667"
            strokeWidth="4"
          />
          <path
            d="M120 82 C152 62, 208 62, 240 82 A64 64 0 0 1 120 124 Z"
            fill="#1D84E8"
          />
          <path
            d="M126 134 C162 120, 204 128, 232 140"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="5"
          />
          <path
            d="M140 52 C170 86, 204 94, 242 90"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="5"
          />
          <circle
            cx="180"
            cy="102"
            r="64"
            fill="none"
            stroke="#103667"
            strokeWidth="4"
          />
          <polygon
            points="84,72 87,80 95,83 87,86 84,94 81,86 73,83 81,80"
            fill="#FFD066"
          />
        </svg>
      );

    case "tennis":
      return (
        <svg
          viewBox="0 0 360 210"
          className={className}
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {/* Terracotta apron */}
          <rect width="360" height="210" fill="#C95B42" />
          {/* Cobalt court */}
          <polygon
            points="44,0 316,0 348,196 12,196"
            fill="#0A55A6"
            stroke="#FFFFFF"
            strokeWidth="3.5"
          />
          <line x1="180" y1="0" x2="180" y2="196" stroke="#FFFFFF" strokeWidth="2.5" />
          <line x1="28" y1="104" x2="332" y2="104" stroke="#FFFFFF" strokeWidth="3" />
          {/* Tennis Racket */}
          <g transform="translate(136 96) rotate(-18)">
            <ellipse
              cx="0"
              cy="-14"
              rx="42"
              ry="52"
              fill="#0095D9"
              fillOpacity="0.35"
              stroke="#D9232E"
              strokeWidth="8"
            />
            {[-26, -13, 0, 13, 26].map((x) => (
              <line
                key={`v${x}`}
                x1={x}
                y1="-60"
                x2={x}
                y2="34"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            ))}
            {[-46, -30, -14, 2, 18].map((y) => (
              <line
                key={`h${y}`}
                x1="-38"
                y1={y}
                x2="38"
                y2={y}
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            ))}
            <path d="M-12 36 L0 64 L12 36" fill="none" stroke="#1E293B" strokeWidth="6" />
            <rect x="-8" y="62" width="16" height="44" rx="4" fill="#1E293B" />
          </g>
          {/* Tennis Ball */}
          <circle
            cx="236"
            cy="126"
            r="38"
            fill="#C7E628"
            stroke="#2D4A0A"
            strokeWidth="3.5"
          />
          <path
            d="M210 98 C226 116, 226 136, 210 154"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.5"
          />
          <path
            d="M262 98 C246 116, 246 136, 262 154"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.5"
          />
          <path
            d="M206 42 Q242 36 264 62"
            fill="none"
            stroke="#FFD066"
            strokeWidth="3"
            strokeDasharray="8 6"
          />
          <polygon
            points="286,36 289,44 297,47 289,50 286,58 283,50 275,47 283,44"
            fill="#FFD066"
          />
        </svg>
      );
  }
}

export function QrCodeSvg({ value }: { value: string }) {
  // Deterministic 21x21 QR-like visual matrix seeded by booking ID
  const size = 21;
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const isFinder = (r: number, c: number) => {
    const inTopLeft = r < 7 && c < 7;
    const inTopRight = r < 7 && c >= size - 7;
    const inBottomLeft = r >= size - 7 && c < 7;
    return inTopLeft || inTopRight || inBottomLeft;
  };

  const finderCell = (r: number, c: number) => {
    const lr = r >= size - 7 ? r - (size - 7) : r;
    const lc = c >= size - 7 ? c - (size - 7) : c;
    if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
    if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
    return false;
  };

  const cells: React.ReactNode[] = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      let dark = false;
      if (isFinder(r, c)) {
        dark = finderCell(r, c);
      } else if (
        (r === 7 && (c < 8 || c >= size - 8)) ||
        (c === 7 && (r < 8 || r >= size - 8))
      ) {
        dark = false;
      } else {
        const bit = ((hash ^ (r * 73856093) ^ (c * 19349663)) >>> 0) % 5;
        dark = bit < 2 || ((r + c) % 4 === 0 && bit === 2);
      }
      if (dark) {
        cells.push(
          <rect
            key={`${r}-${c}`}
            x={c + 1}
            y={r + 1}
            width="1"
            height="1"
            fill="#0F172A"
          />
        );
      }
    }
  }

  return (
    <div className="inline-flex p-3 rounded-2xl border-2 border-[#0F172A] bg-white">
      <svg
        viewBox={`0 0 ${size + 2} ${size + 2}`}
        className="w-36 h-36"
        aria-label={`QR code for ${value}`}
      >
        <rect width={size + 2} height={size + 2} fill="#FFFFFF" />
        {cells}
      </svg>
    </div>
  );
}
