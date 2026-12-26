"use client";

import React from "react";

/** Translucent jagged masking tape strip for pinning photos & cards */
export function WashiTape({
  color = "rgba(255, 107, 74, 0.38)",
  rotate = "-3deg",
  className = "",
}: {
  color?: string;
  rotate?: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      style={{
        backgroundColor: color,
        transform: `rotate(${rotate})`,
        clipPath:
          "polygon(3% 0%, 97% 2%, 100% 25%, 96% 52%, 100% 80%, 96% 100%, 4% 98%, 0% 75%, 3% 45%, 0% 18%)",
      }}
      className={`pointer-events-none block h-4 w-20 backdrop-blur-[1px] border-y border-[#18181B]/15 ${className}`}
    />
  );
}

/** Imperfect hand-drawn pen squiggle underline */
export function HandSquiggle({
  color = "#FF6B4A",
  className = "w-full h-3",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 14"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 10.5C32 4.5 64 11.5 96 6.2C126 1.5 152 9.8 177 5.2"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Organic hand-drawn curved margin arrow */
export function MarginArrow({
  color = "#1C1917",
  className = "w-9 h-9",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 42 42"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8 7C21 9 30 18 28 33"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="3 3"
      />
      <path
        d="M22 27.5L28.2 34L33.5 27"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Retro OS hand-drawn window chrome traffic dots + hand-inked rule */
export function WindowTitleBar({
  title,
  rightLabel,
  bg = "#FFF6BF",
}: {
  title: string;
  rightLabel?: string;
  bg?: string;
}) {
  return (
    <div
      style={{ backgroundColor: bg }}
      className="flex items-center justify-between gap-3 px-3.5 py-2 border-b-[2.5px] border-[#1C1917] rounded-t-[13px]"
    >
      <div className="flex items-center gap-2 min-w-0">
        <span className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-3 h-3 rounded-full bg-[#FF6B4A] border-[1.75px] border-[#1C1917]" />
          <span className="w-3 h-3 rounded-full bg-[#FDE047] border-[1.75px] border-[#1C1917]" />
          <span className="w-3 h-3 rounded-full bg-[#86EFAC] border-[1.75px] border-[#1C1917]" />
        </span>
        <span className="font-hand text-base sm:text-lg text-[#1C1917] truncate leading-none">
          {title}
        </span>
      </div>
      {rightLabel && (
        <span className="font-hand text-sm sm:text-base text-[#52525B] shrink-0 leading-none">
          {rightLabel}
        </span>
      )}
    </div>
  );
}

/** Illustrated Biscord-style desktop folder icon */
export function DesktopFolderIcon({
  label,
  tint = "#8FD3E8",
  badge,
}: {
  label: string;
  tint?: string;
  badge?: string;
}) {
  return (
    <div className="group flex flex-col items-center gap-1 text-center w-20 select-none">
      <div className="relative transition-transform duration-150 group-hover:-translate-y-1 group-hover:-rotate-2">
        <svg viewBox="0 0 64 52" className="w-14 h-12" aria-hidden="true">
          <path
            d="M4 12C4 9 6 7 9 7H22L27 13H54C57 13 59 15 59 18V43C59 46 57 48 54 48H9C6 48 4 46 4 43V12Z"
            fill={tint}
            stroke="#1C1917"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M5 20H58"
            stroke="#1C1917"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        {badge && (
          <span className="absolute -top-1 -right-1 px-1.5 py-0.5 rounded-full bg-[#FF6B4A] border-[1.75px] border-[#1C1917] font-hand text-[11px] leading-none text-white">
            {badge}
          </span>
        )}
      </div>
      <span className="px-1.5 py-0.5 rounded bg-[#FDF8DA]/85 border border-[#1C1917]/40 font-hand text-sm leading-tight text-[#1C1917] group-hover:bg-[#C8F27A]">
        {label}
      </span>
    </div>
  );
}

/** Cozy Biscord-inspired comic desk scene: glasses/headphones/mug/sketchbook/mini car */
export function CozyEngineerSketchDoodle({ className = "w-full h-36" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Desk surface */}
      <path d="M10 104C88 100 190 105 270 102" stroke="#1C1917" strokeWidth="2.5" strokeLinecap="round" />

      {/* Open Sketchbook */}
      <path
        d="M22 66L78 58L128 65L124 98L74 92L18 99Z"
        fill="#FFFDF8"
        stroke="#1C1917"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M76 59L73 92" stroke="#1C1917" strokeWidth="1.8" />
      <path d="M32 74L64 70M30 82L61 78" stroke="#2D5BFF" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="99" cy="77" r="7" fill="#FF6B4A" opacity="0.85" stroke="#1C1917" strokeWidth="1.5" />

      {/* Cute Coffee Mug with Steam */}
      <path
        d="M148 70C148 67 176 67 176 70V96C176 100 148 100 148 96Z"
        fill="#BCE3D7"
        stroke="#1C1917"
        strokeWidth="2.2"
      />
      <path
        d="M176 75C184 75 185 89 176 89"
        stroke="#1C1917"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M156 59C154 53 160 49 158 43M166 58C164 52 170 48 168 42" stroke="#FF6B4A" strokeWidth="1.8" strokeLinecap="round" />

      {/* Tiny Toy Racecar on Desk */}
      <g transform="translate(198, 72)">
        <path
          d="M6 20L15 11H44L56 17L62 20V25H4Z"
          fill="#FF6B4A"
          stroke="#1C1917"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <rect x="44" y="6" width="12" height="5" rx="1" fill="#1C1917" />
        <circle cx="17" cy="26" r="6" fill="#27272A" stroke="#1C1917" strokeWidth="2" />
        <circle cx="49" cy="26" r="6" fill="#27272A" stroke="#1C1917" strokeWidth="2" />
        <circle cx="17" cy="26" r="2" fill="#FDF8DA" />
        <circle cx="49" cy="26" r="2" fill="#FDF8DA" />
      </g>

      {/* Stars & Sparkles */}
      <path d="M44 26L47 32L53 33L48.5 37L49.5 43L44 40L38.5 43L39.5 37L35 33L41 32Z" fill="#C8F27A" stroke="#1C1917" strokeWidth="1.5" />
      <path d="M235 28L237 33L242 34L238 37L239 42L235 39.5L231 42L232 37L228 34L233 33Z" fill="#FDE047" stroke="#1C1917" strokeWidth="1.5" />
    </svg>
  );
}

/** Hand-drawn paper craft scissors + notebook nib + wire illustration for Act 03 */
export function CraftToolsIllustration({ className = "w-28 h-16" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 150 76"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="8"
        y="12"
        width="44"
        height="52"
        rx="5"
        transform="rotate(-6 8 12)"
        fill="#FFFDF9"
        stroke="#1C1917"
        strokeWidth="2"
      />
      <circle cx="24" cy="28" r="5" fill="#FF6B4A" opacity="0.85" />
      <circle cx="38" cy="36" r="4" fill="#C8F27A" stroke="#1C1917" strokeWidth="1.4" />
      <path d="M18 48H42" stroke="#1C1917" strokeWidth="1.6" strokeLinecap="round" />

      <g transform="rotate(14 82 32)">
        <rect x="64" y="18" width="54" height="10" rx="2" fill="#C8F27A" stroke="#1C1917" strokeWidth="1.8" />
        <polygon points="118,18 130,23 118,28" fill="#F5DFC2" stroke="#1C1917" strokeWidth="1.8" />
        <polygon points="126,21.5 130,23 126,24.5" fill="#1C1917" />
        <rect x="57" y="18" width="7" height="10" rx="1" fill="#FF6B4A" stroke="#1C1917" strokeWidth="1.8" />
      </g>

      <path
        d="M95 56C106 49 116 61 129 52"
        stroke="#2D5BFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="4 3"
      />
      <path
        d="M136 16L138.2 21L143.5 21.5L139.4 25L140.6 30.2L136 27.4L131.4 30.2L132.6 25L128.5 21.5L133.8 21L136 16Z"
        fill="#FF6B4A"
        stroke="#1C1917"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/** Tactile physical object illustrations for the 5 wooden shelf cubbies */
export function CubbyObjectArt({ kind }: { kind: "spotify" | "crafts" | "stamps" | "pinboard" | "paddock" }) {
  if (kind === "spotify") {
    return (
      <svg viewBox="0 0 110 64" className="w-24 h-14 mx-auto" aria-hidden="true">
        <rect x="9" y="8" width="92" height="50" rx="6" fill="#232329" stroke="#1C1917" strokeWidth="2.2" />
        <rect x="17" y="14" width="76" height="22" rx="3" fill="#FF6B4A" />
        <rect x="29" y="19" width="52" height="12" rx="6" fill="#FDF8DA" stroke="#1C1917" strokeWidth="1.5" />
        <circle cx="40" cy="25" r="4" fill="#1C1917" />
        <circle cx="70" cy="25" r="4" fill="#1C1917" />
        <path d="M26 58L32 46H78L84 58" fill="#3F3F46" stroke="#1C1917" strokeWidth="1.5" />
      </svg>
    );
  }
  if (kind === "crafts") {
    return (
      <svg viewBox="0 0 110 64" className="w-24 h-14 mx-auto" aria-hidden="true">
        <rect x="18" y="10" width="56" height="44" rx="4" transform="rotate(-4 18 10)" fill="#FFFDF9" stroke="#1C1917" strokeWidth="2" />
        <rect x="34" y="14" width="56" height="42" rx="4" transform="rotate(5 34 14)" fill="#FBF4E4" stroke="#1C1917" strokeWidth="2" />
        <rect x="44" y="6" width="24" height="8" rx="1" fill="#C8F27A" opacity="0.9" stroke="#1C1917" strokeWidth="1.2" />
        <circle cx="56" cy="34" r="9" fill="#FF6B4A" opacity="0.85" />
        <path d="M68 42C74 34 80 42 84 32" stroke="#2D5BFF" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </svg>
    );
  }
  if (kind === "stamps") {
    return (
      <svg viewBox="0 0 110 64" className="w-24 h-14 mx-auto" aria-hidden="true">
        <rect x="24" y="8" width="62" height="48" rx="5" fill="#2D5BFF" stroke="#1C1917" strokeWidth="2.2" />
        <circle cx="55" cy="29" r="11" fill="none" stroke="#C8F27A" strokeWidth="2" strokeDasharray="3 2" />
        <text x="55" y="33" textAnchor="middle" fill="#FFFDF9" fontSize="9" fontFamily="monospace" fontWeight="bold">
          EXP
        </text>
        <path d="M36 47H74" stroke="#FDF8DA" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "pinboard") {
    return (
      <svg viewBox="0 0 110 64" className="w-24 h-14 mx-auto" aria-hidden="true">
        <rect x="12" y="10" width="86" height="46" rx="5" fill="#BCE3D7" stroke="#1C1917" strokeWidth="2.2" />
        <rect x="20" y="18" width="28" height="18" rx="2" transform="rotate(-5 20 18)" fill="#FFFDF9" stroke="#1C1917" strokeWidth="1.4" />
        <circle cx="34" cy="18" r="3" fill="#FF6B4A" stroke="#1C1917" strokeWidth="1" />
        <rect x="56" y="21" width="32" height="22" rx="9" transform="rotate(4 56 21)" fill="#C8F27A" stroke="#1C1917" strokeWidth="1.4" />
        <circle cx="72" cy="22" r="3" fill="#2D5BFF" stroke="#1C1917" strokeWidth="1" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 110 64" className="w-24 h-14 mx-auto" aria-hidden="true">
      <path d="M44 6C44 12 66 12 66 6" stroke="#FF6B4A" strokeWidth="3" fill="none" />
      <rect x="30" y="13" width="50" height="45" rx="4" fill="#FFFDF9" stroke="#1C1917" strokeWidth="2.2" />
      <rect x="30" y="13" width="50" height="12" rx="2" fill="#1C1917" />
      <text x="55" y="22" textAnchor="middle" fill="#C8F27A" fontSize="7.5" fontFamily="monospace" fontWeight="bold">
        PIT 04
      </text>
      <text x="55" y="42" textAnchor="middle" fill="#1C1917" fontSize="11" fontFamily="sans-serif" fontWeight="bold">
        TUFF18
      </text>
    </svg>
  );
}
