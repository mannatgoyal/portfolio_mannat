"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import {
  CRAFTS_BRIDGE_NOTES,
  EXPERIMENT_STAMPS,
  MARVEL_REFERENCES,
  MUSIC_TASTE_NOTES,
  PINBOARD_STICKERS,
  SHOWS_AND_YT_REFERENCES,
  SPOTIFY_EMBED_PLAYLISTS,
} from "@/data/cabinetData";
import { resolveAssetUrl } from "@/lib/assets";
import {
  CubbyObjectArt,
  WashiTape,
  WindowTitleBar,
} from "@/components/StudioDoodles";

export type CubbyId =
  | "spotify"
  | "shows"
  | "stamps"
  | "marvel"
  | "paddock";

interface CubbyMeta {
  id: CubbyId;
  number: string;
  title: string;
  subtitle: string;
  tag: string;
  paper: string;
  accent: string;
  art: "spotify" | "crafts" | "stamps" | "pinboard" | "paddock";
}

const CUBBIES: CubbyMeta[] = [
  {
    id: "spotify",
    number: "01",
    title: "Spotify Cassette Deck",
    subtitle: "Embedded playlists + Harry Styles.",
    tag: "Audio",
    paper: "#FFFDF5",
    accent: "#C8F27A",
    art: "spotify",
  },
  {
    id: "shows",
    number: "02",
    title: "Shows, Books & YouTube",
    subtitle: "Project Hail Mary, HP, B99, Barbie & @gaziai.",
    tag: "Watch/Read",
    paper: "#FFEFE8",
    accent: "#FAD4C0",
    art: "crafts",
  },
  {
    id: "marvel",
    number: "03",
    title: "Marvel & Sticker Corkboard",
    subtitle: "Spidey, Sentry, Cyclops + drag stickers.",
    tag: "Stickers",
    paper: "#E9F8EE",
    accent: "#BCE3D7",
    art: "pinboard",
  },
  {
    id: "stamps",
    number: "04",
    title: "Trying New Stuff Book",
    subtitle: "6 inked stamps & side experiments.",
    tag: "Passport",
    paper: "#EFF4FF",
    accent: "#DCE8FF",
    art: "stamps",
  },
  {
    id: "paddock",
    number: "05",
    title: "Pit 04 Pass & Crafts Link",
    subtitle: "TUFF 18 crew shots + Pinterest board.",
    tag: "Pit + Craft",
    paper: "#FDF8DA",
    accent: "#FDE047",
    art: "paddock",
  },
];

interface CuriosityCabinetProps {
  externalOpenCubby?: CubbyId | null;
  onExternalCubbyHandled?: () => void;
}

export function CuriosityCabinet({
  externalOpenCubby,
  onExternalCubbyHandled,
}: CuriosityCabinetProps) {
  const [openCubby, setOpenCubby] = useState<CubbyId | null>("spotify");

  const pinboardRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (externalOpenCubby) {
      setOpenCubby(externalOpenCubby);
      onExternalCubbyHandled?.();
    }
  }, [externalOpenCubby, onExternalCubbyHandled]);

  useEffect(() => {
    if (!openCubby) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenCubby(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openCubby]);

  const activeMeta = CUBBIES.find((c) => c.id === openCubby) ?? null;

  return (
    <div className="biscord-window overflow-hidden">
      <WindowTitleBar
        title="curiosity-cabinet.app — my desk drawers"
        rightLabel="pick a cubby!"
        bg="#FAD4C0"
      />

      <div className="p-4 sm:p-6 bg-[#FDF7DC]">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b-[2px] border-dashed border-[#3D2820]/20">
          <p className="font-hand text-lg sm:text-xl text-[#3D2820]">
            Songs on repeat, shows I rewatch way too often, superheroes, side-project stamps &amp; pit pass:
          </p>
          {openCubby && (
            <button
              type="button"
              onClick={() => setOpenCubby(null)}
              className="biscord-pill inline-flex items-center gap-1.5 bg-[#FFFDF5] px-3.5 py-1 font-hand text-sm text-[#3D2820] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Close Drawer</span>
            </button>
          )}
        </div>

        {/* 5 Tactile Hand-Drawn Cubbies */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {CUBBIES.map((cubby) => {
            const isOpen = openCubby === cubby.id;
            return (
              <motion.button
                key={cubby.id}
                type="button"
                whileHover={{ y: -3, rotate: isOpen ? 0 : -0.8 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => setOpenCubby(isOpen ? null : cubby.id)}
                aria-expanded={isOpen}
                style={{ backgroundColor: isOpen ? "#3D2820" : cubby.paper }}
                className={`group text-left biscord-wobble p-3.5 transition-all cursor-pointer flex flex-col justify-between min-h-[154px] ${
                  isOpen
                    ? "text-[#FDF7DC] ring-2 ring-[#FF6B4A]"
                    : "text-[#3D2820]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <span
                    className={`font-hand text-xs px-2 py-0.5 rounded-full border-[1.75px] border-[#3D2820] ${
                      isOpen
                        ? "bg-[#C8F27A] text-[#3D2820]"
                        : "bg-[#FFFDF5] text-[#3D2820]"
                    }`}
                  >
                    #{cubby.tag.toLowerCase()}
                  </span>
                </div>

                <div className="my-2 transition-transform duration-200 group-hover:scale-105">
                  <CubbyObjectArt kind={cubby.art} />
                </div>

                <div>
                  <div className="font-hand text-lg font-bold leading-tight">
                    {cubby.title}
                  </div>
                  <p
                    className={`mt-0.5 text-xs leading-snug ${
                      isOpen ? "text-[#FBE6D4]" : "text-[#664F43]"
                    }`}
                  >
                    {cubby.subtitle}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Expanded Sketchbook Tray */}
        <AnimatePresence mode="wait">
          {openCubby && activeMeta && (
            <motion.div
              key={openCubby}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-5 biscord-wobble bg-[#FFFDF8] p-5 sm:p-6"
              role="region"
              aria-label={`${activeMeta.title} drawer details`}
            >
              {/* Header + Clear Close Button */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 mb-5 border-b-[2px] border-dashed border-[#3D2820]/20">
                <div className="flex items-center gap-2.5">
                  <span
                    className="inline-flex items-center px-3 py-0.5 rounded-full border-[2px] border-[#3D2820] font-hand text-sm font-bold text-[#3D2820]"
                    style={{ backgroundColor: activeMeta.accent }}
                  >
                    Drawer {activeMeta.number}
                  </span>
                  <h4 className="font-hand text-2xl font-bold text-[#3D2820]">
                    {activeMeta.title}
                  </h4>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setOpenCubby(null)}
                  className="biscord-pill inline-flex items-center gap-1.5 bg-[#FDF7DC] px-3.5 py-1 font-hand text-sm text-[#3D2820] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Close</span>
                </button>
              </div>

              {/* 1. Spotify Cassette Deck */}
              {openCubby === "spotify" && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-hand text-base text-[#664F43] mr-1">
                        Artists I rotate non-stop:
                      </span>
                      {MUSIC_TASTE_NOTES.map((artist) => (
                        <span
                          key={artist}
                          className="px-2.5 py-0.5 rounded-full bg-[#FDF7DC] border border-[#3D2820]/30 font-hand text-sm text-[#3D2820]"
                        >
                          {artist}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C8F27A] border-[2px] border-[#3D2820] font-hand text-sm text-[#3D2820]">
                      on repeat: Ready, Steady, Go! — Harry Styles
                    </span>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    {SPOTIFY_EMBED_PLAYLISTS.map((pl) => (
                      <div
                        key={pl.id}
                        className="biscord-wobble bg-[#3D2820] p-3.5 text-[#FDF7DC] space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <div className="font-hand text-sm text-[#C8F27A]">
                              {pl.vibeTag}
                            </div>
                            <h5 className="font-display text-sm sm:text-base font-bold text-[#FFFDF9]">
                              {pl.title}
                            </h5>
                          </div>
                          <a
                            href={pl.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-[#FDF7DC]/35 font-hand text-xs text-[#FDF7DC] hover:border-[#C8F27A] hover:text-[#C8F27A]"
                          >
                            <span>Open Spotify</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        </div>

                        <div className="rounded-lg overflow-hidden bg-[#2C1E18]">
                          <iframe
                            title={pl.title}
                            src={pl.embedUrl}
                            width="100%"
                            height="352"
                            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                            loading="lazy"
                            className="w-full block border-0"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 2. Shows, Books, Cinema & YouTube References */}
              {openCubby === "shows" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {SHOWS_AND_YT_REFERENCES.map((group, idx) => (
                    <div
                      key={group.id}
                      className={`biscord-wobble bg-[#FDF7DC] p-4 space-y-3 ${
                        idx % 2 === 0 ? "-rotate-[0.4deg]" : "rotate-[0.4deg]"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="w-3 h-3 rounded-full border-[1.75px] border-[#3D2820]"
                          style={{ backgroundColor: group.accent }}
                          aria-hidden="true"
                        />
                        <h5 className="font-hand text-xl font-bold text-[#3D2820]">
                          {group.category}
                        </h5>
                      </div>
                      <p className="font-hand text-sm text-[#664F43]">
                        {group.vibeNote}
                      </p>
                      <ul className="space-y-2">
                        {group.entries.map((entry) => (
                          <li
                            key={entry.title}
                            className="rounded-lg bg-[#FFFDF9] border-[1.75px] border-[#3D2820]/25 p-2.5"
                          >
                            <div className="font-hand text-base font-bold text-[#3D2820]">
                              {entry.href ? (
                                <a
                                  href={entry.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 underline decoration-[#FF6B4A] hover:text-[#2D5BFF]"
                                >
                                  <span>{entry.title}</span>
                                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                                </a>
                              ) : (
                                entry.title
                              )}
                            </div>
                            <p className="text-xs text-[#664F43] leading-relaxed mt-0.5">
                              {entry.note}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {/* 3. Marvel & Uploaded Draggable Image Stickers */}
              {openCubby === "marvel" && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {MARVEL_REFERENCES.map((item, idx) => (
                      <div
                        key={item.hero}
                        style={{ backgroundColor: item.tint }}
                        className={`biscord-wobble p-3.5 flex items-center gap-3 ${
                          idx % 2 === 0 ? "-rotate-[0.5deg]" : "rotate-[0.5deg]"
                        }`}
                      >
                        <img
                          src={resolveAssetUrl(item.thumb)}
                          alt={item.hero}
                          className="w-16 h-16 rounded-lg object-cover border-[2px] border-[#3D2820] shrink-0 bg-[#FFFDF9]"
                        />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-hand text-lg font-bold text-[#3D2820] leading-tight">
                              {item.hero}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-[#FFFDF9] border-[1.5px] border-[#3D2820] font-hand text-[11px] text-[#3D2820]">
                              {item.badge}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#3D2820]/90 leading-snug">
                            {item.note}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Constrained Draggable Real Die-Cut Image Stickers */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-hand text-lg text-[#3D2820]">
                        Interactive sticker corkboard — grab &amp; drag these around!
                      </span>
                      <span className="font-mono-tabular text-[11px] text-[#664F43]">
                        All stickers stay inside the frame
                      </span>
                    </div>
                    <div
                      ref={pinboardRef}
                      data-testid="pinboard-drag-zone"
                      className="relative w-full h-80 sm:h-96 biscord-wobble bg-[#EAD8B6] pub-grid-bg overflow-hidden p-3 select-none"
                    >
                      {PINBOARD_STICKERS.map((sticker) => (
                        <motion.div
                          key={sticker.id}
                          drag
                          dragConstraints={pinboardRef}
                          dragElastic={0.05}
                          dragMomentum={false}
                          whileDrag={{ scale: 1.12, zIndex: 30 }}
                          whileHover={{ scale: 1.06, zIndex: 20 }}
                          initial={{ rotate: sticker.rotate }}
                          style={{
                            left: sticker.left,
                            top: sticker.top,
                          }}
                          className={`absolute cursor-grab active:cursor-grabbing p-1 bg-[#FFFDF9] border-[2.5px] border-[#3D2820] shadow-[3px_4px_0_rgba(61,40,32,0.45)] touch-none ${
                            sticker.rounded ? "rounded-full" : "rounded-xl"
                          }`}
                        >
                          <img
                            src={resolveAssetUrl(sticker.src)}
                            alt={sticker.label}
                            draggable={false}
                            className={`w-16 h-16 sm:w-24 sm:h-24 object-contain pointer-events-none select-none ${
                              sticker.rounded ? "rounded-full object-cover" : "rounded-lg"
                            }`}
                          />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* 4. Trying New Stuff Stamp Book */}
              {openCubby === "stamps" && (
                <div className="space-y-4">
                  <p className="text-sm text-[#664F43] max-w-[65ch]">
                    Little stamps for the random experiments and hardware detours I&apos;ve built on the side.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {EXPERIMENT_STAMPS.map((stamp, idx) => (
                      <Link
                        key={stamp.id}
                        href={stamp.href ?? "/work"}
                        className={`group block biscord-wobble bg-[#FDF7DC] p-4 hover:bg-[#BCE3D7]/55 transition-colors ${
                          idx % 2 === 0 ? "-rotate-[0.6deg]" : "rotate-[0.6deg]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="inline-block px-2.5 py-0.5 rounded-full border-[1.75px] border-[#3D2820] font-hand text-xs text-[#3D2820]"
                            style={{ backgroundColor: stamp.tint }}
                          >
                            {stamp.toolOrDomain}
                          </span>
                          <span className="font-mono-tabular text-[11px] font-semibold text-[#664F43]">
                            {stamp.dateCode}
                          </span>
                        </div>
                        <h5 className="mt-2 font-hand text-xl font-bold text-[#3D2820] group-hover:text-[#2D5BFF]">
                          {stamp.label}
                        </h5>
                        <p className="mt-1 text-xs text-[#664F43] leading-relaxed">
                          {stamp.note}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* 5. Pit 04 Paddock Pass + Real Photos + Pinterest Crafts Link */}
              {openCubby === "paddock" && (
                <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-6 items-center">
                  <div className="biscord-wobble bg-[#3D2820] text-[#FDF7DC] p-4 -rotate-1">
                    <div className="w-12 h-2 mx-auto mb-3 rounded-full bg-[#FDF7DC]/30" aria-hidden="true" />
                    <div className="rounded-lg bg-[#FDF7DC] text-[#3D2820] p-4 border-[2px] border-[#3D2820] space-y-2">
                      <div className="flex items-center justify-between font-hand text-sm font-bold text-[#FF6B4A]">
                        <span>TEAM FATEH · TIET</span>
                        <span>PIT 04</span>
                      </div>
                      <div className="font-display text-xl font-extrabold">
                        TUFF 18 // EV
                      </div>
                      <div className="text-xs text-[#664F43]">
                        Mannat Goyal · Team Manager &amp; Electronics / DAQ
                      </div>
                      <div className="pt-2 border-t border-dashed border-[#3D2820]/30 grid grid-cols-2 gap-1.5 font-mono-tabular text-[10px] font-bold">
                        <span>SUPRA EV: P3</span>
                        <span>COST: P1</span>
                        <span>EDR: P2</span>
                        <span>BPP: P2</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="relative biscord-wobble bg-[#FDF7DC] p-1.5 -rotate-1">
                        <WashiTape color="rgba(255, 107, 74, 0.42)" rotate="2deg" className="mx-auto -mt-4 mb-1 w-14" />
                        <img
                          src={resolveAssetUrl("assets/team-fateh/daq_sensor_wiring.jpg")}
                          alt="DAQ sensor wiring bench work on Team Fateh racecar"
                          className="w-full h-28 object-cover rounded"
                        />
                        <p className="mt-1 text-center font-hand text-xs text-[#3D2820]">
                          sensor loom wiring
                        </p>
                      </div>
                      <div className="relative biscord-wobble bg-[#FDF7DC] p-1.5 rotate-1">
                        <WashiTape color="rgba(188, 227, 215, 0.85)" rotate="-2deg" className="mx-auto -mt-4 mb-1 w-14" />
                        <img
                          src={resolveAssetUrl("assets/team-fateh/team_1.jpg")}
                          alt="Team Fateh crew at Formula Student competition"
                          className="w-full h-28 object-cover rounded"
                        />
                        <p className="mt-1 text-center font-hand text-xs text-[#3D2820]">
                          team crew in paddock
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          document
                            .getElementById("act-03")
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="biscord-pill bg-[#C8F27A] px-4 py-1.5 font-hand text-base text-[#3D2820] cursor-pointer"
                      >
                        Back to Act 03 ↑
                      </button>
                      <Link
                        href="/work/formula-student-ev"
                        className="biscord-pill bg-[#2D5BFF] text-[#FFFDF9] px-4 py-1.5 font-hand text-base"
                      >
                        Full Team Fateh Case Study →
                      </Link>
                      <a
                        href={CRAFTS_BRIDGE_NOTES.pinterestUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="biscord-pill inline-flex items-center gap-1.5 bg-[#FAD4C0] px-4 py-1.5 font-hand text-base text-[#3D2820]"
                      >
                        <span>Pinterest Craft Pins</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
