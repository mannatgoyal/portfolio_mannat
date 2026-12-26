"use client";

import React, { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CommandPalette } from "@/components/CommandPalette";

export function PortfolioShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const [paletteOpen, setPaletteOpen] = useState(false);

  const isSandbox = pathname === "/sandbox" || pathname.startsWith("/sandbox/");

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
        return;
      }

      if (
        event.key === "/" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !isSandbox
      ) {
        const target = event.target as HTMLElement | null;
        const tagName = target?.tagName;
        if (
          tagName === "INPUT" ||
          tagName === "TEXTAREA" ||
          tagName === "SELECT" ||
          target?.isContentEditable
        ) {
          return;
        }
        event.preventDefault();
        setPaletteOpen(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSandbox]);

  if (isSandbox) {
    return (
      <MotionConfig reducedMotion="user">
        <main id="main-content" className="min-h-screen">
          {children}
        </main>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#F7F2E8] text-[#18181B]">
        <SiteHeader onOpenPalette={() => setPaletteOpen(true)} />

        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>

        <SiteFooter />

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
