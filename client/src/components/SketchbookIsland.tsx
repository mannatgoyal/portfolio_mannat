import React, { useState } from "react";
import { useLocation } from "wouter";
import { ArrowRight, BookOpen, Compass, Cpu, FlaskConical, Hammer, User } from "lucide-react";
import { playClickSound, playHoverSound } from "@/lib/audio";

interface IslandLandmark {
  id: string;
  name: string;
  tag: string;
  storyHook: string;
  x: number;
  y: number;
  href: string;
  pillBg: string;
  icon: React.ReactNode;
  svgGroup: React.ReactNode;
}

const LANDMARKS: IslandLandmark[] = [
  {
    id: "lookout",
    name: "Cliffside Lookout",
    tag: "ABOUT & TIMELINE",
    storyHook: "Behind the sketchbook cover: TIET Computer Engineering '27, Team Fateh, skills & poetry.",
    x: 19,
    y: 42,
    href: "/about",
    pillBg: "bg-[#ffdfd6]",
    icon: <User className="w-3.5 h-3.5 text-[#16161a]" aria-hidden="true" />,
    svgGroup: (
      <g>
        <path d="M 5 45 Q 18 36 28 42 T 40 45 Z" fill="#ebd9cc" stroke="#16161a" strokeWidth="2" />
        <path d="M 8 45 L 8 54 L 36 54 L 36 44 Z" fill="#ebd9cc" stroke="#16161a" strokeWidth="2" />
        <path d="M 14 42 L 17 12 L 27 12 L 30 42 Z" fill="#ffffff" stroke="#16161a" strokeWidth="2" />
        <path d="M 16 30 L 17 20 H 27 L 28 30 Z" fill="#ffdfd6" stroke="#16161a" strokeWidth="2" />
        <rect x="13" y="10" width="18" height="3" fill="#16161a" rx="1" />
        <rect x="16" y="4" width="12" height="6" fill="#fff3b0" stroke="#16161a" strokeWidth="2" />
        <path d="M 15 4 Q 22 -3 29 4 Z" fill="#94b0a0" stroke="#16161a" strokeWidth="2" />
      </g>
    ),
  },
  {
    id: "gallery",
    name: "The Grand Gallery",
    tag: "ALL 16 CASE STUDIES",
    storyHook: "Walk the full index of 16 verified projects, leakage audits, and sealed gated ventures.",
    x: 50,
    y: 25,
    href: "/work",
    pillBg: "bg-[#cde8f6]",
    icon: <BookOpen className="w-3.5 h-3.5 text-[#16161a]" aria-hidden="true" />,
    svgGroup: (
      <g>
        <path d="M 4 22 L 24 10 L 44 22 Z" fill="#ebd9cc" stroke="#16161a" strokeWidth="2" />
        <rect x="6" y="22" width="36" height="24" fill="#ffffff" stroke="#16161a" strokeWidth="2" />
        <rect x="10" y="24" width="4" height="22" fill="#cde8f6" stroke="#16161a" strokeWidth="2" />
        <rect x="22" y="24" width="4" height="22" fill="#cde8f6" stroke="#16161a" strokeWidth="2" />
        <rect x="34" y="24" width="4" height="22" fill="#cde8f6" stroke="#16161a" strokeWidth="2" />
        <path d="M 17 34 A 5 5 0 0 1 27 34 V 46 H 17 Z" fill="#fff3b0" stroke="#16161a" strokeWidth="2" />
        <path d="M 8 10 C 8 -8 40 -8 40 10 Z" fill="rgba(205,232,246,0.45)" stroke="#16161a" strokeWidth="1.8" strokeDasharray="3 2" />
        <rect x="2" y="46" width="44" height="4" fill="#fff3b0" stroke="#16161a" strokeWidth="2" />
      </g>
    ),
  },
  {
    id: "garage",
    name: "Team Fateh Shed",
    tag: "EV GARAGE & DAQ",
    storyHook: "Pit 04 laptops, TUFF 17–19 racecars, and Team Manager coordination (private DAQ kept gated).",
    x: 80,
    y: 44,
    href: "/work/formula-student-ev",
    pillBg: "bg-[#d8f878]",
    icon: <Hammer className="w-3.5 h-3.5 text-[#16161a]" aria-hidden="true" />,
    svgGroup: (
      <g>
        <rect x="6" y="16" width="34" height="30" rx="3" fill="#fff3b0" stroke="#16161a" strokeWidth="2" />
        <path d="M 2 16 L 22 4 L 42 16 Z" fill="#c2410c" stroke="#16161a" strokeWidth="2" />
        <rect x="12" y="28" width="22" height="18" fill="#ffffff" stroke="#16161a" strokeWidth="2" />
        <line x1="12" y1="34" x2="34" y2="34" stroke="#16161a" strokeWidth="1.2" />
        <line x1="12" y1="40" x2="34" y2="40" stroke="#16161a" strokeWidth="1.2" />
        <line x1="34" y1="4" x2="34" y2="12" stroke="#16161a" strokeWidth="2" />
        <circle cx="34" cy="0" r="3.5" fill="#ffffff" stroke="#16161a" strokeWidth="1" className="smoke-puff" />
      </g>
    ),
  },
  {
    id: "voltquant",
    name: "Cryo-Watch Tower",
    tag: "VOLTQUANT & FPGA",
    storyHook: "Battery cliff prognostics (4 unmerged tracks) + Tang Nano 20K AES-128-CMAC verifier.",
    x: 34,
    y: 69,
    href: "/work/voltquant",
    pillBg: "bg-[#dfd3ff]",
    icon: <Cpu className="w-3.5 h-3.5 text-[#16161a]" aria-hidden="true" />,
    svgGroup: (
      <g>
        <rect x="10" y="10" width="24" height="40" fill="#ffffff" stroke="#16161a" strokeWidth="2" />
        <path d="M 8 10 H 36 M 12 10 V 5 H 16 V 10 M 20 10 V 5 H 24 V 10 M 28 10 V 5 H 32 V 10" stroke="#16161a" strokeWidth="2" fill="none" />
        <path d="M 16 18 A 4 4 0 0 1 28 18 V 26 H 16 Z" fill="#dfd3ff" stroke="#16161a" strokeWidth="2" />
        <path d="M 16 34 A 4 4 0 0 1 28 34 V 42 H 16 Z" fill="#d8f878" stroke="#16161a" strokeWidth="2" />
      </g>
    ),
  },
  {
    id: "tidepool",
    name: "Audit Tidepool",
    tag: "RESEARCH & MCP",
    storyHook: "Inspect the Autonomous MCP Lab, AIbiomed SMOTE leakage audit & EvoQuant negative controls.",
    x: 64,
    y: 72,
    href: "/research",
    pillBg: "bg-[#fff3b0]",
    icon: <FlaskConical className="w-3.5 h-3.5 text-[#16161a]" aria-hidden="true" />,
    svgGroup: (
      <g>
        <path d="M 5 25 C 10 15 35 15 42 22 C 48 30 38 42 25 44 C 12 45 2 34 5 25 Z" fill="#cde8f6" stroke="#16161a" strokeWidth="2" />
        <circle cx="13" cy="23" r="3" fill="#d8f878" stroke="#16161a" strokeWidth="1" />
        <circle cx="34" cy="34" r="3.5" fill="#ffdfd6" stroke="#16161a" strokeWidth="1" />
      </g>
    ),
  },
];

export function SketchbookIsland() {
  const [, setLocation] = useLocation();
  const [active, setActive] = useState<IslandLandmark>(LANDMARKS[2]);

  const navigate = (spot: IslandLandmark) => {
    playClickSound();
    setLocation(spot.href);
  };

  return (
    <div className="relative rounded-2xl border-2 border-[#16161a] shadow-[6px_6px_0px_#16161a] overflow-hidden bg-gradient-to-b from-[#cde8f6] via-[#fef9e7] to-[#e7f3d4] select-none">
      {/* Top Map Chrome Strip */}
      <div className="px-4 py-2.5 bg-[#fff3b0] border-b-2 border-[#16161a] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono-tabular text-[11px] font-bold text-[#16161a]">
          <Compass className="w-4 h-4 text-[#c2410c]" aria-hidden="true" />
          <span>MANNAT&apos;S WORLD MAP // TAP ANY BUILDING TO ENTER</span>
        </div>
        <button
          type="button"
          onClick={() => {
            playClickSound();
            setLocation("/sandbox");
          }}
          className="px-2.5 py-0.5 rounded-full bg-[#16161a] text-[#d8f878] font-mono-tabular text-[10px] font-bold cursor-pointer hover:bg-[#c2410c] hover:text-white transition-colors"
        >
          3D Jetty Boat -&gt; /sandbox
        </button>
      </div>

      {/* Main Illustrated Island Diorama */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] min-h-[260px]">
        {/* Drifting SVG Clouds */}
        <svg
          viewBox="0 0 800 450"
          className="w-full h-full float-island"
          aria-hidden="true"
        >
          <g className="cloud-drift-1" opacity="0.85">
            <path d="M 55 58 Q 70 40 92 48 Q 112 34 132 52 Q 150 48 158 64 H 52 Z" fill="#ffffff" stroke="#16161a" strokeWidth="1.6" />
          </g>
          <g className="cloud-drift-2" opacity="0.85">
            <path d="M 600 66 Q 620 46 645 56 Q 668 42 692 60 Q 710 56 716 72 H 596 Z" fill="#ffffff" stroke="#16161a" strokeWidth="1.6" />
          </g>

          {/* Ocean ripple rings */}
          <ellipse cx="400" cy="300" rx="350" ry="118" fill="none" stroke="#0f766e" strokeWidth="1.5" strokeDasharray="14 10" opacity="0.25" />
          <ellipse cx="405" cy="306" rx="372" ry="132" fill="none" stroke="#16161a" strokeWidth="1.2" strokeDasharray="6 12" opacity="0.16" />

          {/* Sandy shore + Lush pastel grass island */}
          <path
            d="M 115 280 C 175 155 625 155 685 280 C 735 352 590 420 400 420 C 210 420 75 352 115 280 Z"
            fill="#ebd9cc"
            stroke="#16161a"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M 148 270 C 200 178 600 178 652 270 C 692 332 570 390 400 390 C 230 390 118 332 148 270 Z"
            fill="#c9e4c5"
            stroke="#16161a"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Winding cobblestone paths */}
          <path
            d="M 190 280 Q 280 245 400 258 T 625 278 M 400 258 Q 325 328 282 368 M 412 258 Q 485 312 522 368"
            fill="none"
            stroke="#fffdf7"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray="3 7"
          />
          <path
            d="M 190 280 Q 280 245 400 258 T 625 278 M 400 258 Q 325 328 282 368 M 412 258 Q 485 312 522 368"
            fill="none"
            stroke="#16161a"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="3 7"
          />

          {/* Decorative trees */}
          <line x1="315" y1="200" x2="315" y2="218" stroke="#16161a" strokeWidth="2.5" />
          <path d="M 300 202 C 295 180 335 180 330 202 Z" fill="#81b29a" stroke="#16161a" strokeWidth="2" />
          <line x1="595" y1="220" x2="595" y2="236" stroke="#16161a" strokeWidth="2.5" />
          <path d="M 580 222 C 575 202 615 202 610 222 Z" fill="#81b29a" stroke="#16161a" strokeWidth="2" />

          {/* Jetty & Sailboat */}
          <g transform="translate(86, 305)">
            <rect x="0" y="0" width="32" height="6" fill="#ebd9cc" stroke="#16161a" strokeWidth="1.6" />
            <g className="float-boat" transform="translate(-15, 10)">
              <path d="M 2 8 L 18 8 L 22 14 L -2 14 Z" fill="#ffffff" stroke="#16161a" strokeWidth="1.5" />
              <line x1="10" y1="8" x2="10" y2="0" stroke="#16161a" strokeWidth="1.5" />
              <path d="M 10 0 L 17 5 H 10 Z" fill="#ffdfd6" stroke="#16161a" strokeWidth="1.4" />
            </g>
          </g>
        </svg>

        {/* Interactive Landmark Buttons Overlaying Island Positions */}
        {LANDMARKS.map((spot) => {
          const isCurrent = active.id === spot.id;
          return (
            <button
              key={spot.id}
              type="button"
              onMouseEnter={() => {
                playHoverSound();
                setActive(spot);
              }}
              onFocus={() => setActive(spot)}
              onClick={() => navigate(spot)}
              aria-label={`${spot.name}: ${spot.storyHook}`}
              style={{ left: `${spot.x}%`, top: `${spot.y}%`, transform: "translate(-50%, -50%)" }}
              className="absolute z-20 flex flex-col items-center group cursor-pointer focus-visible:outline-none"
            >
              <svg
                width="54"
                height="58"
                viewBox="0 0 50 56"
                aria-hidden="true"
                className={`overflow-visible transition-transform duration-150 ${
                  isCurrent ? "-translate-y-1.5 scale-110" : "group-hover:-translate-y-1.5 group-hover:scale-105"
                }`}
              >
                {spot.svgGroup}
              </svg>
              <span
                className={`hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-[#16161a] shadow-[2px_2px_0px_#16161a] font-mono-tabular text-[10px] font-bold whitespace-nowrap ${
                  isCurrent ? spot.pillBg : "bg-white/95"
                }`}
              >
                {spot.icon}
                <span>{spot.name}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Interactive Story Readout + Mobile-Safe Landmark Strip */}
      <div className="bg-white border-t-2 border-[#16161a] p-3.5 sm:p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5 min-w-0">
            <div className="flex items-center gap-2">
              <span className={`px-2 py-0.5 rounded border border-[#16161a] font-mono-tabular text-[10px] font-bold ${active.pillBg}`}>
                {active.tag}
              </span>
              <span className="font-display font-bold text-sm sm:text-base text-[#16161a]">
                {active.name}
              </span>
            </div>
            <p className="text-xs text-[#4a4a52]">{active.storyHook}</p>
          </div>
          <button
            type="button"
            onClick={() => navigate(active)}
            className="pub-btn pub-btn-primary py-1.5 px-3 text-xs shrink-0"
          >
            <span>Enter {active.name}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Accessible Landmark Pills for Touch / Small Screens */}
        <div className="flex flex-wrap gap-1.5 pt-1 sm:hidden">
          {LANDMARKS.map((spot) => (
            <button
              key={spot.id}
              type="button"
              onClick={() => navigate(spot)}
              className={`px-2.5 py-1 rounded-full border border-[#16161a] font-mono-tabular text-[10px] font-bold ${spot.pillBg}`}
            >
              {spot.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
