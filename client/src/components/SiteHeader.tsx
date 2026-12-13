import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { FileText, Menu, Search, Volume2, VolumeX, X } from "lucide-react";
import { PixelMark } from "@/components/PixelIcons";
import { getSoundEnabled, playClickSound, setSoundEnabled } from "@/lib/audio";

interface SiteHeaderProps {
  onOpenPalette: () => void;
}

const NAV_ITEMS = [
  { href: "/work", label: "Work" },
  { href: "/research", label: "Research" },
  { href: "/leadership", label: "Team Fateh" },
  { href: "/writing", label: "Writing" },
  { href: "/about", label: "About" },
];

export function SiteHeader({ onOpenPalette }: SiteHeaderProps) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(() => getSoundEnabled());
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundEnabled(next);
    setSoundOn(next);
    if (next) playClickSound();
  };

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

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

      <header className="sticky top-0 z-40 h-14 bg-[#f6f3ec]/92 backdrop-blur-md border-b border-black/10">
        <div className="site-container h-full flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[#18181b] hover:opacity-85 shrink-0"
          >
            <PixelMark className="w-5 h-5" />
            <span className="font-display font-bold text-sm sm:text-base tracking-tight">
              Mannat Goyal
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                location === item.href ||
                (item.href === "/work" && location.startsWith("/work/"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-2.5 py-1 text-sm transition-colors ${
                    isActive
                      ? "text-[#18181b] font-semibold underline decoration-[#c2410c] decoration-2 underline-offset-4"
                      : "text-[#52525b] hover:text-[#18181b]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundOn}
              aria-label={soundOn ? "Mute subtle UI sounds" : "Enable subtle UI sounds"}
              title={soundOn ? "Sound On" : "Enable UI sounds"}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs sm:text-sm font-mono-tabular cursor-pointer transition-colors ${
                soundOn ? "bg-[#18181b] text-[#f6f3ec] border-[#18181b]" : "bg-transparent border-black/15 text-[#52525b] hover:text-[#18181b]"
              }`}
            >
              {soundOn ? <Volume2 className="w-3.5 h-3.5" aria-hidden="true" /> : <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />}
              <span className="hidden lg:inline">{soundOn ? "Sound" : "Muted"}</span>
            </button>

            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open search and command palette"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-black/15 bg-white/70 hover:border-[#18181b] text-xs sm:text-sm font-mono-tabular text-[#52525b] hover:text-[#18181b] transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden lg:inline-block text-[11px] font-semibold text-[#18181b]">
                ⌘K
              </kbd>
            </button>

            <Link
              href="/resume"
              className="hidden sm:inline-flex pub-btn pub-btn-primary py-1.5 px-4 text-xs sm:text-sm"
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
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-black/15 bg-white text-[#18181b] hover:border-[#18181b] cursor-pointer"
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
            className="fixed inset-0 bg-[#18181b]/45 backdrop-blur-xs"
            onClick={() => {
              setMobileOpen(false);
              menuButtonRef.current?.focus();
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 w-72 max-w-[85vw] h-full bg-[#f6f3ec] border-r border-[#18181b] p-5 flex flex-col justify-between shadow-xl">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-black/10 pb-3">
                <div className="flex items-center gap-2">
                  <PixelMark className="w-5 h-5" />
                  <span className="font-display font-bold text-sm text-[#18181b]">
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
                  className="w-8 h-8 rounded-md border border-black/15 bg-white flex items-center justify-center text-[#18181b] cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile links" className="flex flex-col gap-1.5">
                {[
                  { href: "/", label: "Home" },
                  ...NAV_ITEMS,
                  { href: "/resume", label: "Resume" },
                  { href: "/sandbox", label: "3D Sandbox" },
                ].map((item) => {
                  const isActive = location === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`px-3 py-2.5 rounded-md text-sm font-medium border transition-colors ${
                        isActive
                          ? "bg-white border-[#18181b] text-[#18181b] font-semibold"
                          : "border-transparent text-[#52525b] hover:bg-white hover:border-black/15 hover:text-[#18181b]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="pt-4 border-t border-black/10 space-y-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPalette();
                }}
                className="w-full pub-btn text-xs justify-start"
              >
                <Search className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Search projects</span>
              </button>
              <p className="font-mono-tabular text-[11px] text-[#52525b]">
                Thapar Institute &apos;27 · Team Fateh
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
