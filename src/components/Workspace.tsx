"use client";

import { Product } from "@/lib/catalog";

interface Props {
  desk?: Product;
  chair?: Product;
  monitors: Product[];
  laptop?: Product;
  lamp?: Product;
  plant?: Product;
  extras: Product[];
}

// A hand-stylised, slightly isometric workspace built entirely from SVG.
// Everything is line-art on warm paper to echo the original sketch but
// rendered with depth, soft shadows and a touch of colour.

export default function Workspace({
  desk,
  chair,
  monitors,
  laptop,
  lamp,
  plant,
  extras,
}: Props) {
  const hasSpeaker = extras.some((e) => e.id === "speaker");
  const hasCoffee = extras.some((e) => e.id === "coffee");
  const hasKeyboard = extras.some((e) => e.id === "kb");
  const hasMouse = extras.some((e) => e.id === "mouse");
  const hasWebcam = extras.some((e) => e.id === "webcam");

  const monCount = Math.min(monitors.length, 3);
  // desk top Y depends on desk style
  const deskTopY = desk?.variant === "electric" ? 300 : 312;

  return (
    <svg
      viewBox="0 0 720 520"
      className="w-full h-full select-none"
      style={{ maxHeight: "70vh" }}
    >
      <defs>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#efe7d8" />
          <stop offset="100%" stopColor="#e3d7c0" />
        </linearGradient>
        <radialGradient id="vignette" cx="50%" cy="42%" r="70%">
          <stop offset="0%" stopColor="#fffdf7" />
          <stop offset="100%" stopColor="#f3ead8" />
        </radialGradient>
        <linearGradient id="wood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#caa06a" />
          <stop offset="100%" stopColor="#a9794a" />
        </linearGradient>
        <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d8dade" />
          <stop offset="100%" stopColor="#a7abb2" />
        </linearGradient>
        <linearGradient id="screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1c2b3a" />
          <stop offset="55%" stopColor="#28527a" />
          <stop offset="100%" stopColor="#3b7fb0" />
        </linearGradient>
        <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#5b4a30" floodOpacity="0.18" />
        </filter>
        <filter id="glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="7" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* backdrop */}
      <rect x="0" y="0" width="720" height="520" fill="url(#vignette)" />
      <ellipse cx="360" cy="430" rx="340" ry="78" fill="url(#floor)" />
      <ellipse cx="360" cy="430" rx="340" ry="78" fill="none" stroke="#cdbb97" strokeWidth="1.5" />

      {/* ambient lamp glow */}
      {lamp && (
        <ellipse
          cx="247"
          cy={deskTopY - 4}
          rx="150"
          ry="60"
          fill={lamp.variant === "gradient" ? "#ff8fc7" : "#ffe7a8"}
          opacity="0.28"
          filter="url(#glow)"
        />
      )}

      {/* ---------- PLANT (tall, behind desk) ---------- */}
      {plant?.variant === "tall" && (
        <g filter="url(#soft)" transform="translate(596 250)">
          <path d="M14 150 h26 l-5 -70 h-16 z" fill="#c98a52" stroke="#7c5430" strokeWidth="2" />
          <g stroke="#3f7a44" strokeWidth="6" fill="#5aa45f" strokeLinecap="round">
            <path d="M27 82 C 4 40 6 8 22 -16 C 30 14 34 48 27 82 Z" />
            <path d="M27 82 C 52 44 56 14 44 -8 C 32 18 26 50 27 82 Z" />
            <path d="M27 82 C 24 36 32 6 27 -28 C 18 6 16 44 27 82 Z" />
          </g>
        </g>
      )}

      {/* ---------- DESK ---------- */}
      {desk ? (
        <g filter="url(#soft)">
          {/* top */}
          <polygon
            points="150,312 570,312 600,338 120,338"
            fill={desk.variant === "wood" ? "url(#wood)" : "#e9ecef"}
            stroke="#6b5a3c"
            strokeWidth="2.5"
          />
          <polygon
            points="150,312 570,312 575,318 145,318"
            fill="#ffffff"
            opacity="0.25"
          />
          {/* legs */}
          {desk.variant === "electric" ? (
            <>
              <rect x="178" y="338" width="16" height="92" fill="url(#metal)" stroke="#5b6068" strokeWidth="2" />
              <rect x="526" y="338" width="16" height="92" fill="url(#metal)" stroke="#5b6068" strokeWidth="2" />
              <rect x="170" y="426" width="34" height="9" rx="3" fill="#8b9099" />
              <rect x="516" y="426" width="34" height="9" rx="3" fill="#8b9099" />
            </>
          ) : (
            <>
              <rect x="172" y="338" width="13" height="94" fill="#8a5f37" stroke="#5b3f24" strokeWidth="2" />
              <rect x="535" y="338" width="13" height="94" fill="#8a5f37" stroke="#5b3f24" strokeWidth="2" />
              <rect x="170" y="338" width="380" height="10" fill="#8a5f37" opacity="0.55" />
            </>
          )}
        </g>
      ) : (
        <g opacity="0.55">
          <polygon
            points="150,312 570,312 600,338 120,338"
            fill="none"
            stroke="#9a8a68"
            strokeWidth="2.5"
            strokeDasharray="7 7"
          />
          <text x="360" y="332" textAnchor="middle" fontSize="15" fill="#9a8a68" fontWeight="600">
            pick a desk to start
          </text>
        </g>
      )}

      {/* ---------- MONITORS ---------- */}
      {desk &&
        Array.from({ length: monCount }).map((_, i) => {
          const m = monitors[i];
          const positions =
            monCount === 1
              ? [360]
              : monCount === 2
              ? [288, 432]
              : [248, 360, 472];
          const cx = positions[i];
          const curved = m.variant === "curved";
          const w = curved ? 168 : m.id === "mon-34-curved" ? 168 : 116;
          const screenY = deskTopY - 132;
          const angle = monCount === 3 ? (i === 0 ? 8 : i === 2 ? -8 : 0) : 0;
          return (
            <g key={i} filter="url(#soft)" transform={`rotate(${angle} ${cx} ${deskTopY})`}>
              {/* stand */}
              <rect x={cx - 5} y={deskTopY - 30} width="10" height="30" fill="url(#metal)" />
              <ellipse cx={cx} cy={deskTopY - 2} rx="28" ry="7" fill="#9aa0a8" />
              {/* bezel */}
              {curved ? (
                <path
                  d={`M ${cx - w / 2} ${screenY + 8}
                      Q ${cx} ${screenY - 8} ${cx + w / 2} ${screenY + 8}
                      L ${cx + w / 2} ${screenY + 84}
                      Q ${cx} ${screenY + 100} ${cx - w / 2} ${screenY + 84} Z`}
                  fill="#15181c"
                  stroke="#0c0e10"
                  strokeWidth="2.5"
                />
              ) : (
                <rect
                  x={cx - w / 2}
                  y={screenY}
                  width={w}
                  height="86"
                  rx="6"
                  fill="#15181c"
                  stroke="#0c0e10"
                  strokeWidth="2.5"
                />
              )}
              {/* glass */}
              {curved ? (
                <path
                  d={`M ${cx - w / 2 + 7} ${screenY + 14}
                      Q ${cx} ${screenY + 0} ${cx + w / 2 - 7} ${screenY + 14}
                      L ${cx + w / 2 - 7} ${screenY + 76}
                      Q ${cx} ${screenY + 92} ${cx - w / 2 + 7} ${screenY + 76} Z`}
                  fill="url(#screen)"
                />
              ) : (
                <rect
                  x={cx - w / 2 + 6}
                  y={screenY + 6}
                  width={w - 12}
                  height="74"
                  rx="3"
                  fill="url(#screen)"
                />
              )}
              {/* glare */}
              <rect
                x={cx - w / 2 + 10}
                y={screenY + 10}
                width={w / 3}
                height="64"
                fill="#ffffff"
                opacity="0.08"
                transform={`skewX(-12)`}
              />
            </g>
          );
        })}

      {/* webcam on center monitor */}
      {desk && hasWebcam && monCount > 0 && (
        <g transform={`translate(${monCount === 2 ? 288 : 360} ${deskTopY - 138})`}>
          <rect x="-12" y="-7" width="24" height="9" rx="4" fill="#1c1f22" />
          <circle cx="0" cy="-2.5" r="3" fill="#3b7fb0" />
        </g>
      )}

      {/* ---------- LAPTOP / MAC MINI ---------- */}
      {desk && laptop && laptop.variant === "laptop" && (
        <g filter="url(#soft)" transform={`translate(470 ${deskTopY - 6})`}>
          <polygon points="0,0 78,0 92,-12 14,-12" fill="#cfd3d8" stroke="#7d818a" strokeWidth="2" />
          <polygon points="14,-12 92,-12 80,-58 22,-58" fill="#1c1f22" stroke="#0c0e10" strokeWidth="2" />
          <polygon points="26,-18 78,-18 70,-52 32,-52" fill="url(#screen)" />
        </g>
      )}
      {desk && laptop && laptop.variant === "mini" && (
        <g filter="url(#soft)" transform={`translate(486 ${deskTopY - 22})`}>
          <rect x="0" y="0" width="56" height="22" rx="5" fill="#d6dade" stroke="#8b9099" strokeWidth="2" />
          <circle cx="46" cy="11" r="2.5" fill="#7d818a" />
        </g>
      )}

      {/* ---------- KEYBOARD + MOUSE ---------- */}
      {desk && (hasKeyboard || monCount > 0) && (
        <g filter="url(#soft)">
          <polygon
            points="300,300 440,300 452,312 288,312"
            fill={hasKeyboard ? "#2b2f35" : "#e6e9ed"}
            stroke="#7d818a"
            strokeWidth="2"
          />
          {hasKeyboard &&
            Array.from({ length: 28 }).map((_, k) => (
              <rect
                key={k}
                x={300 + (k % 14) * 9.6 + Math.floor(k / 14) * 6}
                y={302 + Math.floor(k / 14) * 4}
                width="7"
                height="3.4"
                rx="1"
                fill="#4a4f57"
              />
            ))}
        </g>
      )}
      {desk && hasMouse && (
        <ellipse cx="470" cy="306" rx="9" ry="13" fill="#2b2f35" stroke="#7d818a" strokeWidth="1.5" />
      )}

      {/* ---------- LAMP ---------- */}
      {desk && lamp && (
        <g filter="url(#soft)" transform={`translate(196 ${deskTopY})`}>
          <ellipse cx="0" cy="0" rx="22" ry="6" fill="#9aa0a8" />
          <line x1="0" y1="0" x2="-4" y2="-70" stroke="#5b6068" strokeWidth="5" strokeLinecap="round" />
          <line x1="-4" y1="-70" x2="34" y2="-96" stroke="#5b6068" strokeWidth="5" strokeLinecap="round" />
          {lamp.variant === "gradient" ? (
            <>
              <rect x="26" y="-128" width="9" height="46" rx="4" fill="#ff8fc7" filter="url(#glow)" />
            </>
          ) : (
            <>
              <path d="M34 -96 l24 -10 -6 26 -24 8 Z" fill="#3a3f47" stroke="#23262b" strokeWidth="2" />
              <ellipse cx="44" cy="-86" rx="9" ry="5" fill="#ffe7a8" filter="url(#glow)" />
            </>
          )}
        </g>
      )}

      {/* ---------- DESK PLANT ---------- */}
      {desk && plant?.variant === "leafy" && (
        <g filter="url(#soft)" transform={`translate(150 ${deskTopY - 4})`}>
          <path d="M0 0 h26 l-3 -22 h-20 z" fill="#d98c63" stroke="#8a5535" strokeWidth="2" />
          <g stroke="#3f7a44" strokeWidth="4" fill="#5aa45f" strokeLinecap="round">
            <path d="M13 -22 C 0 -44 2 -60 12 -72 C 18 -54 20 -36 13 -22 Z" />
            <path d="M13 -22 C 26 -46 30 -60 22 -74 C 14 -56 10 -38 13 -22 Z" />
            <path d="M13 -22 C 10 -40 14 -58 13 -78 C 6 -56 4 -38 13 -22 Z" />
          </g>
        </g>
      )}

      {/* ---------- COFFEE ---------- */}
      {desk && hasCoffee && (
        <g filter="url(#soft)" transform={`translate(556 ${deskTopY - 2})`}>
          <rect x="0" y="-30" width="26" height="30" rx="4" fill="#3a3f47" stroke="#23262b" strokeWidth="2" />
          <rect x="6" y="-10" width="14" height="9" rx="2" fill="#d6dade" />
          <path d="M9 -38 q4 -8 8 0" stroke="#cdbb97" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.8" />
        </g>
      )}

      {/* ---------- SPEAKER ---------- */}
      {desk && hasSpeaker && (
        <g filter="url(#soft)" transform={`translate(120 ${deskTopY - 2})`}>
          <rect x="-26" y="-44" width="26" height="44" rx="3" fill="#3a2f28" stroke="#1c1712" strokeWidth="2" />
          <rect x="-22" y="-40" width="18" height="20" rx="2" fill="#6b5a45" />
          <circle cx="-13" cy="-13" r="6" fill="#1c1712" />
        </g>
      )}

      {/* ---------- CHAIR ---------- */}
      {chair && (
        <g filter="url(#soft)" transform="translate(360 0)">
          {/* base */}
          <ellipse cx="0" cy="470" rx="58" ry="13" fill="#7d818a" opacity="0.5" />
          <g stroke="#5b6068" strokeWidth="6" strokeLinecap="round">
            <line x1="0" y1="452" x2="-46" y2="472" />
            <line x1="0" y1="452" x2="46" y2="472" />
            <line x1="0" y1="452" x2="0" y2="478" />
          </g>
          <circle cx="-46" cy="474" r="6" fill="#3a3f47" />
          <circle cx="46" cy="474" r="6" fill="#3a3f47" />
          <circle cx="0" cy="480" r="6" fill="#3a3f47" />
          {/* gas cylinder */}
          <rect x="-6" y="408" width="12" height="46" fill="url(#metal)" />
          {/* seat */}
          <ellipse cx="0" cy="404" rx="54" ry="20" fill={chair.variant === "ergo" ? "#2b3340" : "#3a3f47"} stroke="#1c2128" strokeWidth="2.5" />
          {/* backrest */}
          {chair.variant === "ergo" ? (
            <g>
              <path
                d="M-42 392 Q -52 320 -34 286 Q 0 270 34 286 Q 52 320 42 392 Z"
                fill="#324054"
                stroke="#1c2128"
                strokeWidth="2.5"
              />
              {/* mesh lines */}
              {Array.from({ length: 6 }).map((_, r) => (
                <path
                  key={r}
                  d={`M-40 ${300 + r * 14} Q 0 ${292 + r * 14} 40 ${300 + r * 14}`}
                  stroke="#5b7290"
                  strokeWidth="1.5"
                  fill="none"
                  opacity="0.6"
                />
              ))}
              {/* headrest */}
              <ellipse cx="0" cy="274" rx="26" ry="15" fill="#324054" stroke="#1c2128" strokeWidth="2.5" />
              {/* armrests */}
              <path d="M-54 396 q-12 6 -12 26" stroke="#23262b" strokeWidth="6" fill="none" strokeLinecap="round" />
              <path d="M54 396 q12 6 12 26" stroke="#23262b" strokeWidth="6" fill="none" strokeLinecap="round" />
            </g>
          ) : (
            <g>
              <rect x="-36" y="300" width="72" height="100" rx="20" fill="#4a4f57" stroke="#23262b" strokeWidth="2.5" />
              <line x1="-20" y1="320" x2="-20" y2="380" stroke="#2b2f35" strokeWidth="2" />
              <line x1="20" y1="320" x2="20" y2="380" stroke="#2b2f35" strokeWidth="2" />
            </g>
          )}
        </g>
      )}

      {!chair && (
        <g opacity="0.5" transform="translate(360 0)">
          <ellipse cx="0" cy="404" rx="54" ry="20" fill="none" stroke="#9a8a68" strokeWidth="2.5" strokeDasharray="7 7" />
          <path d="M-42 392 Q -52 320 -34 286 Q 0 270 34 286 Q 52 320 42 392 Z" fill="none" stroke="#9a8a68" strokeWidth="2.5" strokeDasharray="7 7" />
        </g>
      )}
    </svg>
  );
}
