"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Menu, Search, Volume2, VolumeX, X } from "lucide-react";
import { PixelMark } from "@/components/PixelIcons";
import { getSoundEnabled, playClickSound, setSoundEnabled } from "@/lib/audio";

interface SiteHeaderProps {
  onOpenPalette: () => void;
}

const NAV_ITEMS = [
  { href: "/work", label: "Work" },
  { href: "/research", label: "Research" },
  { href: "/leadership", label: "Formula Student" },
  { href: "/writing", label: "Writing" },
  { href: "/about", label: "About" },
];

export function SiteHeader({ onOpenPalette }: SiteHeaderProps) {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setSoundOn(getSoundEnabled());
  }, []);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundEnabled(next);
    setSoundOn(next);
    if (next) playClickSound();
  };

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 h-14 bg-[#F7F2E8]/95 backdrop-blur-md border-b-[3px] border-[#18181B]">
        <div className="site-container h-full flex items-center justify-between gap-3">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[#18181B] hover:opacity-85 shrink-0"
          >
            <PixelMark className="w-5 h-5" />
            <span className="font-display font-extrabold text-sm sm:text-base tracking-tight">
              Mannat Goyal
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href === "/work" && pathname.startsWith("/work/"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-2.5 py-1 rounded-md text-sm transition-colors ${
                    isActive
                      ? "bg-[#C8F27A] text-[#18181B] font-bold border-2 border-[#18181B]"
                      : "text-[#3F3F46] hover:text-[#18181B] hover:bg-white/70 font-medium"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundOn}
              aria-label={soundOn ? "Mute subtle UI sounds" : "Enable subtle UI sounds"}
              title={soundOn ? "Sound On" : "Enable UI sounds"}
              className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border-2 border-[#18181B] text-xs font-mono-tabular cursor-pointer transition-colors ${
                soundOn
                  ? "bg-[#18181B] text-[#F7F2E8]"
                  : "bg-white text-[#18181B] hover:bg-[#C8F27A]"
              }`}
            >
              {soundOn ? (
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span className="hidden lg:inline">{soundOn ? "Sound" : "Muted"}</span>
            </button>

            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open search and command palette"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border-2 border-[#18181B] bg-white hover:bg-[#F7F2E8] text-xs font-mono-tabular text-[#18181B] transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden lg:inline-block text-[11px] font-bold text-[#2D5BFF]">
                ⌘K
              </kbd>
            </button>

            <Link
              href="/resume"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border-2 border-[#18181B] bg-[#FF6B4A] hover:bg-[#18181B] hover:text-[#F7F2E8] px-3.5 py-1.5 text-xs font-bold text-[#18181B] transition-colors"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Resume</span>
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border-2 border-[#18181B] bg-white text-[#18181B] cursor-pointer"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 md:hidden flex"
        >
          <div
            className="fixed inset-0 bg-[#18181B]/50 backdrop-blur-xs"
            onClick={() => {
              setMobileOpen(false);
              menuButtonRef.current?.focus();
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 w-72 max-w-[85vw] h-full bg-[#F7F2E8] border-r-[3px] border-[#18181B] p-5 flex flex-col justify-between shadow-xl">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b-2 border-[#18181B] pb-3">
                <div className="flex items-center gap-2">
                  <PixelMark className="w-5 h-5" />
                  <span className="font-display font-extrabold text-sm text-[#18181B]">
                    Menu
                  </span>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    menuButtonRef.current?.focus();
                  }}
                  aria-label="Close navigation menu"
                  className="w-8 h-8 rounded-md border-2 border-[#18181B] bg-white flex items-center justify-center text-[#18181B] cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile links" className="flex flex-col gap-1.5">
                {[
                  { href: "/", label: "Home (4-Act Story)" },
                  ...NAV_ITEMS,
                  { href: "/resume", label: "Resume" },
                  { href: "/sandbox", label: "3D Sandbox" },
                ].map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`px-3 py-2.5 rounded-md text-sm font-semibold border-2 transition-colors ${
                        isActive
                          ? "bg-[#C8F27A] border-[#18181B] text-[#18181B]"
                          : "border-transparent text-[#3F3F46] hover:bg-white hover:border-[#18181B] hover:text-[#18181B]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="pt-4 border-t-2 border-[#18181B] space-y-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPalette();
                }}
                className="w-full sketch-btn text-xs justify-start"
              >
                <Search className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Search projects</span>
              </button>
              <p className="font-mono-tabular text-[11px] text-[#52525B]">
                Thapar Institute &apos;27 · Team Fateh
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
